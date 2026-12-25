import { Breadcrumbs, CtaBand, EmergencyBanner, SectionHeading } from '../components/layout';
import { DoctorCards } from '../components/doctors';

export default function Doctors() {
  return (
    <>
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Our Doctors', path: '/doctors' }]} />
          <SectionHeading
            eyebrow="Our Doctors"
            title="A Husband-Wife Neurosurgical Team"
            intro="Two neurosurgeons, complementary expertise, one practice. Dr. Nitin Naikwade is a hybrid neurosurgeon and neuroendovascular specialist; Dr. Ashvini Mahamuni (Naikwade) specialises in epilepsy, cerebrovascular, pediatric and microvascular neurosurgery. Together they cover the full spectrum of brain, spine and cerebrovascular care — so your case is discussed with both surgical and endovascular perspectives before any decision."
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
