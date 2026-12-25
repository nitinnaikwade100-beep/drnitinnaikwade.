import { Breadcrumbs, CtaBand, EmergencyBanner, SectionHeading } from '../components/layout';
import { DoctorCards } from '../components/doctors';

export default function Doctors() {
  return (
    <>
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Our Doctors', path: '/doctors' }]} />
          <SectionHeading
            eyebrow="360 Brain & Spine · Our Doctors"
            title="Two Experts. One Team."
            intro="360 Brain & Spine is the joint practice of husband-and-wife neurosurgeons Dr. Nitin Naikwade and Dr. Ashvini Mahamuni (Naikwade) — a comprehensive neurosurgical & neurovascular centre in Mumbai. Two independent specialists with complementary expertise, one team: hybrid neuroendovascular care, epilepsy surgery, cerebrovascular, paediatric and microvascular neurosurgery, so your case is discussed with both surgical and endovascular perspectives before any decision."
          />
          <DoctorCards />
          <div className="mt-10 max-w-5xl">
            <EmergencyBanner compact />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
