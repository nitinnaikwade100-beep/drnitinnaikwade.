import { randomBytes } from 'node:crypto';
import {
  DOCTOR_NAMES,
  TIME_SLOTS,
  feeFor,
  getRazorpayConfig,
  isValidBookingDate,
  jsonResponse,
  razorpayAuthHeader,
  readJsonBody,
} from '../lib/payments.mjs';

export default async function handler(request) {
  if (request.method !== 'POST') {
    return jsonResponse(405, { error: 'Method not allowed.' });
  }

  const config = getRazorpayConfig();
  if (!config) {
    return jsonResponse(503, {
      error: 'Online payment is not configured yet. Please book on WhatsApp.',
    });
  }

  const body = await readJsonBody(request);
  if (!body) return jsonResponse(400, { error: 'Invalid booking request.' });

  const doctorId = typeof body.doctorId === 'string' ? body.doctorId : '';
  const consultationType = typeof body.consultationType === 'string' ? body.consultationType : '';
  const date = typeof body.date === 'string' ? body.date : '';
  const slot = typeof body.slot === 'string' ? body.slot : '';
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';

  const fee = feeFor(doctorId, consultationType);
  if (!fee) return jsonResponse(400, { error: 'Please choose a valid doctor and consultation type.' });
  if (!isValidBookingDate(date)) return jsonResponse(400, { error: 'Please choose a valid date within the next 14 days.' });
  if (!TIME_SLOTS.includes(slot)) return jsonResponse(400, { error: 'Please choose a valid time slot.' });
  if (!name || name.length > 120) return jsonResponse(400, { error: 'Please enter your name.' });
  if (phone.replace(/\D/g, '').length < 7 || phone.length > 25) {
    return jsonResponse(400, { error: 'Please enter a valid phone / WhatsApp number.' });
  }

  const amount = fee * 100; // Razorpay expects paise.
  const receipt = `360-${Date.now().toString(36)}-${randomBytes(4).toString('hex')}`.slice(0, 40);

  let razorpayResponse;
  try {
    razorpayResponse = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: razorpayAuthHeader(config),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount,
        currency: 'INR',
        receipt,
        notes: {
          doctor_id: doctorId,
          doctor: DOCTOR_NAMES[doctorId],
          consultation_type: consultationType,
          date,
          slot,
          patient_name: name,
          patient_phone: phone,
        },
      }),
    });
  } catch {
    return jsonResponse(502, { error: 'Could not reach Razorpay. Please try again or book on WhatsApp.' });
  }

  const order = await razorpayResponse.json().catch(() => null);
  if (!razorpayResponse.ok || !order?.id) {
    return jsonResponse(502, { error: 'Razorpay could not create the payment order. Please try again or book on WhatsApp.' });
  }

  return jsonResponse(200, {
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    fee,
  });
}
