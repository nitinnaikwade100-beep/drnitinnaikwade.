import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { CalendarDays, Clock, MapPin, Send, Stethoscope, Video } from 'lucide-react';
import { doctor, doctors, type DoctorId } from '../data/site';

const TIME_SLOTS = ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'];

const formatDateInput = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const parseDateInput = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
};

const labelClass = 'block text-sm font-semibold text-navy-900 mb-2';
const inputClass =
  'w-full rounded-xl border border-line bg-white px-4 py-3.5 min-h-[52px] text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-brand focus:border-teal-brand';

export default function BookingForm({
  defaultType = 'Video Consultation',
}: {
  defaultType?: 'Video Consultation' | 'In-Person Mumbai';
}) {
  const today = new Date();
  const maxDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 14);

  const [searchParams] = useSearchParams();
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorId>('nitin');
  const [consultType, setConsultType] = useState<'Video Consultation' | 'In-Person Mumbai'>(defaultType);
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [concern, setConcern] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const param = searchParams.get('doctor');
    if (param === 'ashvini' || param === 'nitin') setSelectedDoctor(param);
  }, [searchParams]);

  const chosenDoctor = doctors.find((d) => d.id === selectedDoctor) ?? doctors[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name.');
    if (phone.replace(/\D/g, '').length < 7) return setError('Please enter a valid phone / WhatsApp number.');
    if (!date) return setError('Please pick a date for your consultation.');
    if (!slot) return setError('Please pick a time slot.');
    setError('');

    const readableDate = parseDateInput(date).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    const lines = [
      `Hello ${chosenDoctor.name}, I would like to book an appointment.`,
      '',
      `*Doctor:* ${chosenDoctor.name}`,
      `*Consultation type:* ${consultType}`,
      `*Date:* ${readableDate}`,
      `*Time:* ${slot} IST`,
      `*Name:* ${name.trim()}`,
      `*Phone:* ${phone.trim()}`,
    ];
    if (concern.trim()) lines.push(`*Concern:* ${concern.trim()}`);
    window.open(`${doctor.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
              aria-pressed={selectedDoctor === d.id}
              onClick={() => setSelectedDoctor(d.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left min-h-[56px] transition-colors ${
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
              { value: 'Video Consultation', Icon: Video, hint: 'From anywhere in India' },
              { value: 'In-Person Mumbai', Icon: MapPin, hint: 'By prior appointment' },
            ] as const
          ).map(({ value, Icon, hint }) => (
            <button
              key={value}
              type="button"
              aria-pressed={consultType === value}
              onClick={() => setConsultType(value)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left min-h-[56px] transition-colors ${
                consultType === value
                  ? 'bg-navy-900 border-navy-900 text-white'
                  : 'bg-white border-line text-ink hover:border-teal-brand'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" aria-hidden />
              <span>
                <span className="block font-semibold">{value}</span>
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
              aria-pressed={slot === time}
              onClick={() => {
                setSlot(time);
                setError('');
              }}
              className={`px-2 py-3 rounded-xl border font-semibold min-h-[52px] transition-colors ${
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
          value={concern}
          onChange={(e) => setConcern(e.target.value)}
          placeholder="Briefly describe your condition, symptoms or the reports you have"
          rows={3}
          className={inputClass}
        />
      </div>

      {error && (
        <p role="alert" className="text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 font-medium">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 bg-[#1faa55] hover:bg-[#178a45] text-white font-semibold text-lg px-7 py-4 rounded-full min-h-[60px] transition-colors"
      >
        Book on WhatsApp <Send className="w-5 h-5" aria-hidden />
      </button>
      <p className="text-center text-muted text-[15px]">
        By prior appointment only. Your booking is confirmed on WhatsApp — no advance payment is taken on this website.
      </p>
    </form>
  );
}
