import { Link } from 'react-router';
import { MessageCircle, Phone } from 'lucide-react';
import { clinic, doctor, doctors } from '../data/site';
import { Breadcrumbs, EmergencyBanner, SectionHeading } from '../components/layout';
import BookingForm from '../components/BookingForm';

export default function BookAppointment() {
  return (
    <section className="py-10 sm:py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Book Appointment', path: '/book-appointment' }]} />
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeading
              eyebrow="360 Brain & Spine · Book an Appointment"
              title="Book an OPD or Video Consultation"
              intro="Choose in-person OPD at Life Care Hospital, Sion, or video consultation from anywhere in India. All appointments are by prior appointment."
            />
            <ol className="space-y-5 mb-8">
              {[
                { title: 'Pick type, date & slot', desc: '30-minute slots from 7:00 to 9:30 PM, every day.' },
                { title: 'Pay online or use WhatsApp', desc: 'When online payment is shown, pay securely through Razorpay and then send your booking reference on WhatsApp. You can also book on WhatsApp without paying online.' },
                { title: 'Share your reports', desc: 'Send MRI/CT reports and images on WhatsApp before your consultation so the discussion is specific to your case.' },
              ].map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-teal-light text-teal-dark font-bold shrink-0">{i + 1}</span>
                  <span>
                    <span className="block font-semibold text-navy-900">{step.title}</span>
                    <span className="text-muted">{step.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="border border-line rounded-2xl p-5 bg-white mb-8">
              <p className="font-semibold text-navy-900">In-Person OPD — {clinic.hospital}, Sion</p>
              <address className="mt-1 text-muted not-italic">{clinic.addressOneLine}</address>
              <p className="mt-2 text-muted">Dr. Ashvini Mahamuni: {doctors[1].opd}</p>
              <p className="text-muted">Dr. Nitin Naikwade: {doctors[0].opd}</p>
              <p className="text-muted">{clinic.sundayNote}. {clinic.videoNote}.</p>
              <a href={clinic.mapsLink} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center font-semibold text-teal-dark hover:underline underline-offset-4 py-2.5 min-h-[48px]">
                Get directions on Google Maps
              </a>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <a href={doctor.phoneHref} className="inline-flex items-center justify-center gap-2 border border-navy-900 text-navy-900 font-semibold px-6 py-3.5 rounded-full min-h-[56px] hover:bg-navy-50">
                <Phone className="w-5 h-5" aria-hidden /> {doctor.phoneDisplay}
              </a>
              <Link to="/video-consultation" className="inline-flex items-center justify-center gap-2 text-teal-dark font-semibold px-6 py-3.5 min-h-[56px] hover:underline underline-offset-4">
                How video consultation works
              </Link>
            </div>
            <EmergencyBanner compact />
          </div>
          <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-1">Request Your Slot</h2>
            <p className="text-muted mb-6 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-teal-brand" aria-hidden />
              Fees shown before you confirm
            </p>
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
