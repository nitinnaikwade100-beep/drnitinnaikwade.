import { Link } from 'react-router';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { doctors, formatFee, type DoctorProfile } from '../data/site';
import { Reveal, Tilt } from './effects';

export function DoctorCard({ doctor }: { doctor: DoctorProfile }) {
  return (
    <article className="card-lift flex h-full flex-col overflow-hidden bg-white border border-line rounded-3xl hover:border-teal-brand">
      <Link to={doctor.path} className="block overflow-hidden bg-navy-950" aria-label={`View profile of ${doctor.name}`}>
        <img
          src={doctor.photo}
          srcSet={`${doctor.photoSmall} 640w, ${doctor.photo} 1086w`}
          sizes="(max-width: 767px) 92vw, 512px"
          alt={doctor.photoAlt}
          width={900}
          height={1125}
          loading="lazy"
          className="card-img aspect-[4/5] w-full object-cover object-top"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-2xl font-semibold leading-snug">
          <Link to={doctor.path} className="block py-1.5 -my-1.5 hover:text-teal-dark">{doctor.name}</Link>
        </h3>
        <p className="mt-1.5 text-teal-dark font-medium">{doctor.title}</p>
        <p className="mt-2 text-muted text-[15px]">{doctor.qualifications}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Specialties of ${doctor.name}`}>
          {doctor.specialties.map((s) => (
            <li key={s} className="text-sm font-medium bg-teal-light text-teal-dark rounded-full px-3 py-1.5">
              {s}
            </li>
          ))}
        </ul>
        <p className="mt-5 rounded-2xl bg-surface border border-line px-4 py-3 font-semibold text-navy-900">
          Video {formatFee(doctor.fees.video)} · In-person {formatFee(doctor.fees['in-person'])}
        </p>
        <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-3">
          <Link
            to={doctor.path}
            className="inline-flex flex-1 items-center justify-center gap-2 border border-navy-900 text-navy-900 font-semibold px-5 py-3 rounded-full min-h-[52px] hover:bg-navy-50 transition-colors"
          >
            View Profile <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
          <Link
            to={`/book-appointment?doctor=${doctor.id}`}
            className="inline-flex flex-1 items-center justify-center gap-2 bg-teal-brand hover:bg-teal-dark text-white font-semibold px-5 py-3 rounded-full min-h-[52px] transition-colors"
          >
            <CalendarCheck className="w-5 h-5" aria-hidden /> Book Consultation
          </Link>
        </div>
      </div>
    </article>
  );
}

export function DoctorCards() {
  return (
    <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
      {doctors.map((d, i) => (
        <Reveal key={d.id} delay={i * 90} variant={i === 0 ? 'left' : 'right'} className="h-full">
          <Tilt className="h-full">
            <DoctorCard doctor={d} />
          </Tilt>
        </Reveal>
      ))}
    </div>
  );
}
