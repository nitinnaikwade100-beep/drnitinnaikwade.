import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
  Stethoscope,
  Video,
} from 'lucide-react';
import {
  consultationFee,
  doctor,
  doctors,
  formatFee,
  type ConsultationType,
  type DoctorId,
} from '../data/site';

const TIME_SLOTS = ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'];
const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID?.trim();
const PAYMENTS_ENABLED = Boolean(RAZORPAY_KEY_ID);

type ConsultLabel = 'Video Consultation' | 'In-Person Mumbai';
type PaymentState = 'idle' | 'creating' | 'checkout' | 'verifying' | 'success';

interface VerifiedPayment {
  bookingReference: string;
  paymentId: string;
  amount: number;
}

interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayFailureResponse {
  error?: {
    description?: string;
    reason?: string;
  };
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; contact: string };
  notes: Record<string, string>;
  theme: { color: string };
  modal: { ondismiss: () => void };
  handler: (response: RazorpaySuccessResponse) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
      on: (event: 'payment.failed', handler: (response: RazorpayFailureResponse) => void) => void;
    };
  }
}

const formatDateInput = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const parseDateInput = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
};

const labelClass = 'block text-sm font-semibold text-navy-900 mb-2';
const inputClass =
  'w-full rounded-xl border border-line bg-white px-4 py-3.5 min-h-[52px] text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-brand focus:border-teal-brand disabled:bg-slate-50 disabled:text-slate-500';

let checkoutScriptPromise: Promise<void> | null = null;

function loadRazorpayCheckout() {
  if (window.Razorpay) return Promise.resolve();
  if (checkoutScriptPromise) return checkoutScriptPromise;

  checkoutScriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      checkoutScriptPromise = null;
      reject(new Error('Razorpay Checkout could not be loaded. Please check your connection and try again.'));
    };
    document.body.appendChild(script);
  });
  return checkoutScriptPromise;
}

async function postJson<T>(url: string, body: Record<string, unknown>): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong. Please try again or book on WhatsApp.');
  }
  return data;
}

export default function BookingForm({
  defaultType = 'Video Consultation',
}: {
  defaultType?: ConsultLabel;
}) {
  const today = new Date();
  const maxDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 14);

  const [searchParams] = useSearchParams();
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorId>('nitin');
  const [consultType, setConsultType] = useState<ConsultLabel>(defaultType);
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [concern, setConcern] = useState('');
  const [error, setError] = useState('');
  const [paymentState, setPaymentState] = useState<PaymentState>('idle');
  const [verifiedPayment, setVerifiedPayment] = useState<VerifiedPayment | null>(null);

  useEffect(() => {
    const param = searchParams.get('doctor');
    if (param === 'ashvini' || param === 'nitin') setSelectedDoctor(param);
  }, [searchParams]);

  const chosenDoctor = doctors.find((d) => d.id === selectedDoctor) ?? doctors[0];
  const consultationType: ConsultationType = consultType === 'Video Consultation' ? 'video' : 'in-person';
  const fee = consultationFee(selectedDoctor, consultationType);
  const busy = paymentState === 'creating' || paymentState === 'checkout' || paymentState === 'verifying';

  const readableDate = useMemo(
    () =>
      date
        ? parseDateInput(date).toLocaleDateString('en-IN', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })
        : '',
    [date],
  );

  const validate = () => {
    if (!name.trim()) return 'Please enter your name.';
    if (phone.replace(/\D/g, '').length < 7) return 'Please enter a valid phone / WhatsApp number.';
    if (!date) return 'Please pick a date for your consultation.';
    if (!slot) return 'Please pick a time slot.';
    return '';
  };

  const bookingLines = (payment?: VerifiedPayment) => {
    const lines = [
      payment
        ? `Hello ${chosenDoctor.name}, I have paid online for an appointment. Please confirm my slot.`
        : `Hello ${chosenDoctor.name}, I would like to book an appointment.`,
      '',
      `*Doctor:* ${chosenDoctor.name}`,
      `*Consultation type:* ${consultType}`,
      `*Date:* ${readableDate}`,
      `*Time:* ${slot} IST`,
      `*Consultation fee:* ${formatFee(fee)}`,
      `*Name:* ${name.trim()}`,
      `*Phone:* ${phone.trim()}`,
    ];
    if (payment) {
      lines.push(`*Booking reference:* ${payment.bookingReference}`);
      lines.push(`*Razorpay payment ID:* ${payment.paymentId}`);
      lines.push(`*Amount paid:* ${formatFee(payment.amount)}`);
    }
    if (concern.trim()) lines.push(`*Concern:* ${concern.trim()}`);
    return lines;
  };

  const openWhatsApp = (payment?: VerifiedPayment) => {
    window.open(`${doctor.whatsapp}?text=${encodeURIComponent(bookingLines(payment).join('\n'))}`, '_blank');
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) return setError(validationError);
    setError('');
    openWhatsApp();
  };

  const handlePayment = async () => {
    const validationError = validate();
    if (validationError) return setError(validationError);
    if (!RAZORPAY_KEY_ID) {
      setError('Online payment is not available yet. Please book on WhatsApp.');
      return;
    }

    setError('');
    setPaymentState('creating');

    try {
      const order = await postJson<{
        orderId: string;
        amount: number;
        currency: string;
        fee: number;
      }>('/api/create-order', {
        doctorId: selectedDoctor,
        consultationType,
        date,
        slot,
        name: name.trim(),
        phone: phone.trim(),
      });

      await loadRazorpayCheckout();
      if (!window.Razorpay) throw new Error('Razorpay Checkout could not be loaded. Please try again.');

      setPaymentState('checkout');
      const checkout = new window.Razorpay({
        key: RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: '360 Brain & Spine',
        description: `${consultType} with ${chosenDoctor.name}`,
        order_id: order.orderId,
        prefill: { name: name.trim(), contact: phone.trim() },
        notes: {
          doctor: chosenDoctor.name,
          consultation_type: consultType,
          date,
          slot,
        },
        theme: { color: '#0f766e' },
        modal: {
          ondismiss: () => {
            setPaymentState('idle');
            setError('Payment was not completed. No booking has been confirmed. You can try again or book on WhatsApp.');
          },
        },
        handler: (response) => {
          void (async () => {
            setPaymentState('verifying');
            try {
              const verified = await postJson<VerifiedPayment>('/api/verify-payment', {
                doctorId: selectedDoctor,
                consultationType,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              });
              setVerifiedPayment(verified);
              setPaymentState('success');
              setError('');
            } catch (err) {
              setPaymentState('idle');
              setError(
                err instanceof Error
                  ? `${err.message} If money was debited, please send payment ID ${response.razorpay_payment_id} on WhatsApp so we can check it.`
                  : `We could not verify the payment. Please send payment ID ${response.razorpay_payment_id} on WhatsApp so we can check it.`,
              );
            }
          })();
        },
      });

      checkout.on('payment.failed', (response) => {
        setPaymentState('idle');
        setError(
          response.error?.description ||
            'Payment failed. No booking has been confirmed. Please try again or book on WhatsApp.',
        );
      });
      checkout.open();
    } catch (err) {
      setPaymentState('idle');
      setError(err instanceof Error ? err.message : 'Online payment could not be started. Please book on WhatsApp.');
    }
  };

  if (paymentState === 'success' && verifiedPayment) {
    return (
      <div className="rounded-3xl border border-teal-brand/30 bg-teal-light/60 p-6 sm:p-7" role="status">
        <CheckCircle2 className="w-12 h-12 text-teal-brand" aria-hidden />
        <h3 className="mt-4 text-2xl font-semibold text-navy-950">Payment received</h3>
        <p className="mt-2 text-ink">
          Your payment has been verified. Please send the booking details on WhatsApp so the clinic can confirm your
          slot and share joining or visit instructions.
        </p>
        <dl className="mt-5 space-y-2 rounded-2xl bg-white border border-line p-5">
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-muted">Booking reference</dt>
            <dd className="font-bold text-navy-950">{verifiedPayment.bookingReference}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-muted">Doctor</dt>
            <dd className="font-semibold text-navy-950">{chosenDoctor.name}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-muted">Consultation</dt>
            <dd className="font-semibold text-navy-950">{consultType}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-muted">Requested slot</dt>
            <dd className="font-semibold text-navy-950">
              {readableDate}, {slot} IST
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-muted">Amount paid</dt>
            <dd className="font-semibold text-navy-950">{formatFee(verifiedPayment.amount)}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-muted">Payment ID</dt>
            <dd className="font-mono text-sm font-semibold text-navy-950 break-all">{verifiedPayment.paymentId}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => openWhatsApp(verifiedPayment)}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#1faa55] hover:bg-[#178a45] text-white font-semibold text-lg px-7 py-4 rounded-full min-h-[60px] transition-colors"
        >
          <MessageCircle className="w-5 h-5" aria-hidden /> Send Booking Details on WhatsApp
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleWhatsAppSubmit} noValidate className="space-y-5">
      <div>
        <span className={labelClass}>
          <Stethoscope className="w-4 h-4 inline mr-1.5 -mt-0.5 text-teal-brand" aria-hidden />
          Choose Your Doctor
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {doctors.map((d) => (
            <button
              key={d.id}
              type="button"
              disabled={busy}
              aria-pressed={selectedDoctor === d.id}
              onClick={() => setSelectedDoctor(d.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left min-h-[56px] transition-colors disabled:opacity-60 ${
                selectedDoctor === d.id
                  ? 'bg-navy-900 border-navy-900 text-white'
                  : 'bg-white border-line text-ink hover:border-teal-brand'
              }`}
            >
              <img
                src={d.photo}
                alt=""
                width={44}
                height={44}
                loading="lazy"
                className="w-11 h-11 rounded-full object-cover object-top shrink-0"
              />
              <span>
                <span className="block font-semibold leading-snug">{d.name}</span>
                <span className={`block text-sm ${selectedDoctor === d.id ? 'text-navy-100' : 'text-muted'}`}>
                  {d.id === 'nitin' ? 'Hybrid Neurosurgeon' : 'Cerebrovascular · Epilepsy · Pediatric'}
                </span>
                <span className={`block text-sm font-semibold ${selectedDoctor === d.id ? 'text-teal-200' : 'text-teal-dark'}`}>
                  Video {formatFee(d.fees.video)} · In-person {formatFee(d.fees['in-person'])}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className={labelClass}>Consultation Type</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {(
            [
              { value: 'Video Consultation', type: 'video', Icon: Video, hint: 'From anywhere in India' },
              { value: 'In-Person Mumbai', type: 'in-person', Icon: MapPin, hint: 'By prior appointment' },
            ] as const
          ).map(({ value, type, Icon, hint }) => (
            <button
              key={value}
              type="button"
              disabled={busy}
              aria-pressed={consultType === value}
              onClick={() => setConsultType(value)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left min-h-[56px] transition-colors disabled:opacity-60 ${
                consultType === value
                  ? 'bg-navy-900 border-navy-900 text-white'
                  : 'bg-white border-line text-ink hover:border-teal-brand'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" aria-hidden />
              <span>
                <span className="block font-semibold">
                  {value} · {formatFee(chosenDoctor.fees[type])}
                </span>
                <span className={`block text-sm ${consultType === value ? 'text-navy-100' : 'text-muted'}`}>{hint}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="booking-date" className={labelClass}>
          <CalendarDays className="w-4 h-4 inline mr-1.5 -mt-0.5 text-teal-brand" aria-hidden />
          Pick a Date
        </label>
        <input
          id="booking-date"
          type="date"
          disabled={busy}
          value={date}
          min={formatDateInput(today)}
          max={formatDateInput(maxDate)}
          onChange={(e) => {
            setDate(e.target.value);
            setError('');
          }}
          className={inputClass}
          required
        />
      </div>

      <div>
        <span className={labelClass}>
          <Clock className="w-4 h-4 inline mr-1.5 -mt-0.5 text-teal-brand" aria-hidden />
          Pick a Time Slot (IST, daily 7–10 PM)
        </span>
        <div className="grid grid-cols-3 gap-2">
          {TIME_SLOTS.map((time) => (
            <button
              key={time}
              type="button"
              disabled={busy}
              aria-pressed={slot === time}
              onClick={() => {
                setSlot(time);
                setError('');
              }}
              className={`px-2 py-3 rounded-xl border font-semibold min-h-[52px] transition-colors disabled:opacity-60 ${
                slot === time
                  ? 'bg-teal-brand border-teal-brand text-white'
                  : 'bg-white border-line text-ink hover:border-teal-brand'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-name" className={labelClass}>Your Name *</label>
          <input
            id="booking-name"
            type="text"
            disabled={busy}
            autoComplete="name"
            autoCapitalize="words"
            enterKeyHint="next"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className={inputClass}
            required
          />
        </div>
        <div>
          <label htmlFor="booking-phone" className={labelClass}>Phone / WhatsApp *</label>
          <input
            id="booking-phone"
            type="tel"
            disabled={busy}
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="done"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile number"
            className={inputClass}
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="booking-concern" className={labelClass}>Your Medical Concern (optional)</label>
        <textarea
          id="booking-concern"
          disabled={busy}
          value={concern}
          onChange={(e) => setConcern(e.target.value)}
          placeholder="Briefly describe your condition, symptoms or the reports you have"
          rows={3}
          className={inputClass}
        />
      </div>

      <div className="rounded-2xl border border-line bg-surface p-5" aria-live="polite">
        <h3 className="font-semibold text-navy-950">Booking Summary</h3>
        <dl className="mt-3 space-y-2 text-[15px]">
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-muted">Doctor</dt>
            <dd className="font-semibold text-navy-950">{chosenDoctor.name}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-muted">Consultation</dt>
            <dd className="font-semibold text-navy-950">{consultType}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="text-muted">Requested slot</dt>
            <dd className="font-semibold text-navy-950">
              {readableDate && slot ? `${readableDate}, ${slot} IST` : 'Select date and time'}
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-3 text-base">
            <dt className="font-semibold text-navy-950">Consultation fee</dt>
            <dd className="font-bold text-teal-dark">{formatFee(fee)}</dd>
          </div>
        </dl>
      </div>

      {error && (
        <p role="alert" className="text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 font-medium">
          {error}
        </p>
      )}

      {PAYMENTS_ENABLED ? (
        <>
          <button
            type="button"
            disabled={busy}
            onClick={() => void handlePayment()}
            className="w-full inline-flex items-center justify-center gap-2 bg-teal-brand hover:bg-teal-dark disabled:opacity-60 text-white font-semibold text-lg px-7 py-4 rounded-full min-h-[60px] transition-colors"
          >
            <CreditCard className="w-5 h-5" aria-hidden />
            {paymentState === 'creating'
              ? 'Preparing secure payment…'
              : paymentState === 'checkout'
                ? 'Complete payment in Razorpay…'
                : paymentState === 'verifying'
                  ? 'Verifying payment…'
                  : `Pay ${formatFee(fee)} & Confirm`}
          </button>
          <button
            type="submit"
            disabled={busy}
            className="w-full inline-flex items-center justify-center gap-2 border border-[#1faa55] text-[#137a3d] hover:bg-green-50 disabled:opacity-60 font-semibold px-7 py-3.5 rounded-full min-h-[56px] transition-colors"
          >
            <MessageCircle className="w-5 h-5" aria-hidden /> Book on WhatsApp without paying online
          </button>
          <p className="flex items-start justify-center gap-2 text-center text-muted text-[15px]">
            <ShieldCheck className="w-5 h-5 shrink-0 text-teal-brand" aria-hidden />
            Secure payment by Razorpay using UPI, cards or netbanking. After payment, send your booking reference on
            WhatsApp so the clinic can confirm the slot.
          </p>
        </>
      ) : (
        <>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#1faa55] hover:bg-[#178a45] text-white font-semibold text-lg px-7 py-4 rounded-full min-h-[60px] transition-colors"
          >
            Book on WhatsApp <Send className="w-5 h-5" aria-hidden />
          </button>
          <p className="text-center text-muted text-[15px]">
            By prior appointment only. Your booking is confirmed on WhatsApp.
          </p>
        </>
      )}

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-[15px] text-amber-950">
        <p className="font-semibold">Cancellation & rescheduling</p>
        <p className="mt-1">
          You may request one free reschedule up to 4 hours before your appointment by messaging us on WhatsApp. If
          the doctor has to cancel, you may choose a new slot or a full refund of the consultation fee paid online.
          Refunds are returned to the original payment method through Razorpay within 5–7 business days.{' '}
          <Link to="/refund-cancellation-policy" className="font-semibold underline underline-offset-4">
            Read the full Refund &amp; Cancellation Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
