import { Link } from 'react-router';
import { CalendarCheck, Clock, Instagram, Mail, MapPin, MessageCircle, Navigation, Phone, Video } from 'lucide-react';
import { clinic, doctor, doctors } from '../data/site';
import { Breadcrumbs, CtaBand, EmergencyBanner, SectionHeading } from '../components/layout';

export default function Contact() {
  return (
    <>
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Contact', path: '/contact' }]} />
          <SectionHeading
            eyebrow="360 Brain & Spine · Contact"
            title="Contact 360 Brain & Spine"
            intro="360 Brain & Spine — comprehensive neurosurgical & neurovascular centre in Mumbai. In-person consultation by prior appointment, and video consultation across India daily 7–10 PM."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            <a href={doctor.phoneHref} className="border border-line rounded-3xl p-7 hover:border-teal-brand transition-colors bg-white">
              <Phone className="w-8 h-8 text-teal-brand" aria-hidden />
              <h2 className="mt-4 text-xl font-semibold">Call</h2>
              <p className="mt-2 font-semibold text-navy-900 text-lg">{doctor.phoneDisplay}</p>
              <p className="text-muted">For appointments and enquiries</p>
            </a>
            <a
              href={`${doctor.whatsapp}?text=${encodeURIComponent('Hello 360 Brain & Spine, I would like to enquire about a consultation.')}`}
              target="_blank"
              rel="noreferrer"
              className="border border-line rounded-3xl p-7 hover:border-teal-brand transition-colors bg-white"
            >
              <MessageCircle className="w-8 h-8 text-teal-brand" aria-hidden />
              <h2 className="mt-4 text-xl font-semibold">WhatsApp</h2>
              <p className="mt-2 font-semibold text-navy-900 text-lg">{doctor.phoneDisplay}</p>
              <p className="text-muted">Booking confirmation & report sharing</p>
            </a>
            <a href={`mailto:${doctor.email}`} className="border border-line rounded-3xl p-7 hover:border-teal-brand transition-colors bg-white">
              <Mail className="w-8 h-8 text-teal-brand" aria-hidden />
              <h2 className="mt-4 text-xl font-semibold">Email</h2>
              <p className="mt-2 font-semibold text-navy-900 break-all">{doctor.email}</p>
              <p className="text-muted">Reports and second-opinion enquiries</p>
            </a>
            <div className="border border-line rounded-3xl p-7 bg-white">
              <MapPin className="w-8 h-8 text-teal-brand" aria-hidden />
              <h2 className="mt-4 text-xl font-semibold">In-Person OPD — {clinic.hospital}, Sion</h2>
              <address className="mt-2 text-muted not-italic">
                {clinic.addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>
              <div className="mt-3 space-y-1.5 text-muted">
                {doctors.map((d) => (
                  <p key={d.id} className="flex items-start gap-2">
                    <Clock className="w-4 h-4 mt-1 shrink-0 text-teal-brand" aria-hidden />
                    <span><strong className="text-navy-900">{d.shortName}:</strong> {d.opd}</span>
                  </p>
                ))}
                <p>{clinic.sundayNote}. Prior appointment recommended.</p>
              </div>
              <a href={clinic.mapsLink} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 font-semibold text-teal-dark hover:underline underline-offset-4 py-2.5 min-h-[48px]">
                <Navigation className="w-5 h-5" aria-hidden /> Get directions on Google Maps
              </a>
              <Link to="/book-appointment" className="mt-2 inline-flex items-center gap-2 font-semibold text-teal-dark hover:underline underline-offset-4 py-2.5 min-h-[48px]">
                <CalendarCheck className="w-5 h-5" aria-hidden /> Book an appointment
              </Link>
            </div>
            <div className="border border-line rounded-3xl p-7 bg-white">
              <Video className="w-8 h-8 text-teal-brand" aria-hidden />
              <h2 className="mt-4 text-xl font-semibold">Video Consultation — Pan-India</h2>
              <p className="mt-2 text-muted">
                Daily 7–10 PM IST, 30-minute slots, by prior appointment. Second opinions on scans and reports from
                anywhere in India.
              </p>
              <Link to="/video-consultation" className="mt-2 inline-flex items-center gap-2 font-semibold text-teal-dark hover:underline underline-offset-4 py-2.5 min-h-[48px]">
                How video consultation works
              </Link>
            </div>
            <a href={doctor.instagram} target="_blank" rel="noreferrer" className="border border-line rounded-3xl p-7 hover:border-teal-brand transition-colors bg-white">
              <Instagram className="w-8 h-8 text-teal-brand" aria-hidden />
              <h2 className="mt-4 text-xl font-semibold">Instagram</h2>
              <p className="mt-2 font-semibold text-navy-900 break-all">{doctor.instagramHandle}</p>
              <p className="text-muted">Patient-education reels every week</p>
            </a>
          </div>
          <div className="mt-10 max-w-4xl">
            <EmergencyBanner />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
