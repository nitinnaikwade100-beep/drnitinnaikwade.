import { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, Instagram, Facebook, MessageCircle, Video, CalendarDays, Clock } from 'lucide-react';

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const TIME_SLOTS = ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'];

const formatDateInput = (d: Date) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const parseDateInput = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
};

export default function Footer() {
  const today = new Date();
  const maxDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 14);

  const [consultType, setConsultType] = useState<'Video Consultation' | 'In-Person Mumbai'>('Video Consultation');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleDateChange = (value: string) => {
    setDate(value);
    setError('');
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone / WhatsApp number.');
      return;
    }
    if (!date) {
      setError('Please pick a date for your consultation.');
      return;
    }
    if (!slot) {
      setError('Please pick a time slot.');
      return;
    }

    setError('');
    const readableDate = parseDateInput(date).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const lines = [
      'Hello Dr. Nitin Naikwade,',
      '',
      'I would like to book an appointment.',
      '',
      `*Consultation Type:* ${consultType}`,
      `*Date:* ${readableDate}`,
      `*Time:* ${slot} IST`,
      `*Name:* ${name.trim()}`,
      `*Phone:* ${phone.trim()}`,
    ];
    if (message.trim()) {
      lines.push(`*Message:* ${message.trim()}`);
    }

    window.open(`https://wa.me/919823012307?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
    setSubmitted(true);
  };

  const inputClass =
    'w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-all backdrop-blur-md text-base sm:text-sm min-h-[44px]';
  const labelClass = 'block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider';

  return (
    <footer id="contact" className="relative overflow-hidden scroll-mt-24">
      {/* Vibrant background for glossiform effect */}
      <div className="absolute inset-0 bg-slate-950">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-sky-500/30 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/30 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      </div>

      {/* Glossiform Glass Container */}
      <div className="relative z-10 bg-white/5 backdrop-blur-[80px] border-t border-white/20 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] pt-12 pb-24 sm:py-16">
        {/* Glossy highlight */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-10 sm:mb-12">
            
            {/* Left: Contact Form */}
            <div className="lg:col-span-5 bg-white/5 backdrop-blur-xl p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif mb-2">Book an Appointment</h3>
              <p className="text-slate-300 mb-5 sm:mb-6 text-xs sm:text-sm">
                Video consultations are by prior appointment only, daily 7–10 PM, from anywhere in
                India — or book an in-person visit in Mumbai. Pick a date and time slot in advance;
                your booking is confirmed on WhatsApp.
              </p>
              <form className="space-y-4 relative z-10" onSubmit={handleBookingSubmit} noValidate>
                {/* Consultation type toggle */}
                <div>
                  <span className={labelClass}>Consultation Type</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setConsultType('Video Consultation')}
                      aria-pressed={consultType === 'Video Consultation'}
                      className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl border text-sm font-semibold transition-all min-h-[48px] ${
                        consultType === 'Video Consultation'
                          ? 'bg-sky-600 border-sky-400 text-white shadow-lg shadow-sky-600/30'
                          : 'bg-black/20 border-white/10 text-slate-300 hover:border-sky-400/60 hover:text-white'
                      }`}
                    >
                      <Video className="w-4 h-4 flex-shrink-0" />
                      Video Consultation
                    </button>
                    <button
                      type="button"
                      onClick={() => setConsultType('In-Person Mumbai')}
                      aria-pressed={consultType === 'In-Person Mumbai'}
                      className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl border text-sm font-semibold transition-all min-h-[48px] ${
                        consultType === 'In-Person Mumbai'
                          ? 'bg-sky-600 border-sky-400 text-white shadow-lg shadow-sky-600/30'
                          : 'bg-black/20 border-white/10 text-slate-300 hover:border-sky-400/60 hover:text-white'
                      }`}
                    >
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      In-Person Mumbai
                    </button>
                  </div>
                </div>

                {/* Date picker */}
                <div>
                  <label htmlFor="booking-date" className={labelClass}>
                    <CalendarDays className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
                    Pick a Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    min={formatDateInput(today)}
                    max={formatDateInput(maxDate)}
                    onChange={(e) => handleDateChange(e.target.value)}
                    className={`${inputClass} [color-scheme:dark]`}
                    required
                  />
                </div>

                {/* Time slot chips */}
                <div>
                  <span className={labelClass}>
                    <Clock className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
                    Pick a Time Slot (IST)
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => {
                          setSlot(time);
                          setError('');
                        }}
                        aria-pressed={slot === time}
                        className={`px-2 py-2.5 rounded-xl border text-sm font-semibold transition-all min-h-[44px] ${
                          slot === time
                            ? 'bg-sky-600 border-sky-400 text-white shadow-lg shadow-sky-600/30'
                            : 'bg-black/20 border-white/10 text-slate-200 hover:border-sky-400/60 hover:text-white'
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
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-phone" className={labelClass}>Phone / WhatsApp *</label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-message" className={labelClass}>How can we help you?</label>
                  <textarea
                    id="booking-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your condition or question (optional)"
                    rows={2}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {error && (
                  <p className="text-red-200 text-xs sm:text-sm font-medium bg-red-500/10 border border-red-400/30 rounded-xl px-3 py-2.5">
                    {error}
                  </p>
                )}

                <button type="submit" className="w-full flex items-center justify-center px-6 py-3.5 sm:px-8 sm:py-4 text-base sm:text-lg font-bold rounded-xl text-white bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/40 shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transform hover:-translate-y-1 active:scale-98 transition-all duration-300 min-h-[48px]">
                  Book on WhatsApp
                  <Send className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <p className="text-center text-xs text-slate-400">
                  {submitted
                    ? 'Opening WhatsApp — just press send there to complete your booking.'
                    : 'By prior appointment only. Booking confirmed on WhatsApp.'}
                </p>
              </form>
            </div>

            {/* Right: Info & Links */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-12">
              
              {/* Brand Info & Socials */}
              <div>
                <h3 className="text-2xl font-bold text-white font-serif mb-4 drop-shadow-md">Dr. Nitin Naikwade</h3>
                <p className="text-sky-300 font-medium text-sm uppercase tracking-wider mb-6 drop-shadow-sm">
                  Hybrid (Brain, Spine & Endovascular) Neurosurgeon
                </p>
                <p className="text-slate-300 leading-relaxed mb-8">
                  Providing world-class, patient-centric neurological care through a unique blend of traditional microsurgery and advanced endovascular techniques.
                </p>
                
                {/* Social Links */}
                <div className="flex flex-wrap gap-4">
                  <a href="https://www.linkedin.com/in/dr-nitin-naikwade-a6503798" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 shadow-lg" aria-label="LinkedIn">
                    <Linkedin className="w-5 h-5" strokeWidth={1.5} />
                  </a>
                  <a href="https://instagram.com/dr.nitin_hybridneurosurgeon" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 shadow-lg" aria-label="Instagram">
                    <Instagram className="w-5 h-5" strokeWidth={1.5} />
                  </a>
                  <a href="https://facebook.com/nitin.naikwade" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 shadow-lg" aria-label="Facebook">
                    <Facebook className="w-5 h-5" strokeWidth={1.5} />
                  </a>
                  <a href="https://wa.me/919823012307" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 shadow-lg" aria-label="WhatsApp">
                    <MessageCircle className="w-5 h-5" strokeWidth={1.5} />
                  </a>
                  <a href="https://x.com/NaikwadeNitin" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 shadow-lg" aria-label="X (Twitter)">
                    <XIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-12">
                {/* Contact Info */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-6 uppercase tracking-wider drop-shadow-md">Contact Details</h4>
                  <ul className="space-y-6">
                    <li className="flex items-start group">
                      <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-sky-500/50 transition-colors">
                        <Phone className="w-5 h-5 text-sky-300" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-1">Emergency / Appointments</p>
                        <a href="tel:+919823012307" className="inline-block text-white hover:text-sky-300 transition-all text-xl font-bold tracking-wide">
                          +91 9823012307
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start group">
                      <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-sky-500/50 transition-colors">
                        <Mail className="w-5 h-5 text-sky-300" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-1">Email</p>
                        <a href="mailto:nitinnaikwade100@gmail.com" className="inline-block text-white hover:text-sky-300 transition-all text-base font-semibold break-all">
                          nitinnaikwade100@gmail.com
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start group">
                      <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-sky-500/50 transition-colors">
                        <MapPin className="w-5 h-5 text-sky-300" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-1">Location</p>
                        <p className="text-white text-base font-medium">
                          Mumbai, Maharashtra, India
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                {/* Quick Links */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-6 uppercase tracking-wider drop-shadow-md">Quick Links</h4>
                  <ul className="grid grid-cols-2 gap-4">
                    {[
                      { name: 'Home', href: '#home' },
                      { name: 'About', href: '#about' },
                      { name: 'Second Opinion', href: '#second-opinion' },
                      { name: 'Services', href: '#services' },
                      { name: 'Reels', href: '#reels' },
                      { name: 'Expertise', href: '#expertise' },
                      { name: 'Gallery', href: '#gallery' },
                      { name: 'Blogs', href: '#blogs' },
                      { name: 'Testimonials', href: '#testimonials' },
                    ].map((link) => (
                      <li key={link.name}>
                        <a href={link.href} className="text-slate-300 hover:text-white transition-colors flex items-center group">
                          <span className="w-2 h-2 rounded-full bg-white/20 border border-white/30 group-hover:bg-sky-400 group-hover:border-sky-300 mr-3 transition-all" />
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimer & Copyright */}
          <div className="border-t border-white/10 pt-8 mt-8 relative">
            <p className="text-xs text-slate-400 leading-relaxed max-w-4xl mx-auto text-center mb-4">
              Disclaimer: The information provided on this website is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. In case of a medical emergency, please visit the nearest hospital immediately.
            </p>
            <p className="text-sm text-slate-300 text-center font-medium">
              &copy; 2026 Dr. Nitin Naikwade. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
