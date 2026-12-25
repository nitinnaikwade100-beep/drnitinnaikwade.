/**
 * Server-side consultation fee table in INR.
 * Keep in sync with consultationFees in src/data/site.ts.
 * The browser never supplies the amount: functions derive it from
 * doctorId + consultationType using this table only.
 */
export const CONSULTATION_FEES = {
  nitin: { video: 1500, 'in-person': 2500 },
  ashvini: { video: 1000, 'in-person': 2000 },
};

export const DOCTOR_NAMES = {
  nitin: 'Dr. Nitin Naikwade',
  ashvini: 'Dr. Ashvini Mahamuni (Naikwade)',
};

export const TIME_SLOTS = ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'];

export function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

export function getRazorpayConfig() {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!keyId || !keySecret) return null;
  return { keyId, keySecret };
}

export function feeFor(doctorId, consultationType) {
  return CONSULTATION_FEES[doctorId]?.[consultationType] ?? null;
}

export function razorpayAuthHeader({ keyId, keySecret }) {
  return `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`;
}

export async function readJsonBody(request) {
  try {
    const body = await request.json();
    return body && typeof body === 'object' ? body : null;
  } catch {
    return null;
  }
}

export function istDateString(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

export function isValidBookingDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) return false;

  const today = istDateString();
  const max = new Date(`${today}T00:00:00Z`);
  max.setUTCDate(max.getUTCDate() + 14);
  return value >= today && value <= max.toISOString().slice(0, 10);
}
