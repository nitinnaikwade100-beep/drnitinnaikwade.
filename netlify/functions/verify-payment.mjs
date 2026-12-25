import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import {
  feeFor,
  getRazorpayConfig,
  istDateString,
  jsonResponse,
  razorpayAuthHeader,
  readJsonBody,
} from '../lib/payments.mjs';

function signaturesMatch(expected, received) {
  if (!/^[a-f0-9]{64}$/i.test(received)) return false;
  const expectedBuffer = Buffer.from(expected, 'hex');
  const receivedBuffer = Buffer.from(received, 'hex');
  return expectedBuffer.length === receivedBuffer.length && timingSafeEqual(expectedBuffer, receivedBuffer);
}

export default async function handler(request) {
  if (request.method !== 'POST') {
    return jsonResponse(405, { error: 'Method not allowed.' });
  }

  const config = getRazorpayConfig();
  if (!config) {
    return jsonResponse(503, { error: 'Online payment verification is not configured yet.' });
  }

  const body = await readJsonBody(request);
  if (!body) return jsonResponse(400, { error: 'Invalid payment verification request.' });

  const doctorId = typeof body.doctorId === 'string' ? body.doctorId : '';
  const consultationType = typeof body.consultationType === 'string' ? body.consultationType : '';
  const orderId = typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id : '';
  const paymentId = typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id : '';
  const signature = typeof body.razorpay_signature === 'string' ? body.razorpay_signature : '';

  const fee = feeFor(doctorId, consultationType);
  if (!fee) return jsonResponse(400, { error: 'Invalid doctor or consultation type.' });
  if (!/^order_[A-Za-z0-9]+$/.test(orderId) || !/^pay_[A-Za-z0-9]+$/.test(paymentId)) {
    return jsonResponse(400, { error: 'Invalid Razorpay payment details.' });
  }

  const expectedSignature = createHmac('sha256', config.keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  if (!signaturesMatch(expectedSignature, signature)) {
    return jsonResponse(400, { error: 'Payment signature verification failed.' });
  }

  // Confirm the captured payment with Razorpay as a second check. This also
  // ensures the paid amount still matches the server-side fee table.
  let paymentResponse;
  try {
    paymentResponse = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
      headers: { Authorization: razorpayAuthHeader(config) },
    });
  } catch {
    return jsonResponse(502, { error: 'Payment was signed correctly, but Razorpay could not be reached to confirm it.' });
  }

  const payment = await paymentResponse.json().catch(() => null);
  if (!paymentResponse.ok || !payment) {
    return jsonResponse(502, { error: 'Payment could not be confirmed with Razorpay.' });
  }
  if (payment.order_id !== orderId || payment.currency !== 'INR' || payment.amount !== fee * 100) {
    return jsonResponse(400, { error: 'Paid amount does not match the selected consultation fee.' });
  }
  if (!['authorized', 'captured'].includes(payment.status)) {
    return jsonResponse(400, { error: `Payment is not complete (status: ${payment.status || 'unknown'}).` });
  }

  const suffix = createHash('sha256').update(paymentId).digest('hex').slice(0, 6).toUpperCase();
  const bookingReference = `360-${istDateString().replaceAll('-', '')}-${suffix}`;

  return jsonResponse(200, {
    bookingReference,
    paymentId,
    amount: fee,
  });
}
