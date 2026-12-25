import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="py-20">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-sm font-semibold tracking-[0.14em] uppercase text-teal-brand">404</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold">Page Not Found</h1>
        <p className="mt-4 text-lg text-muted">
          The page you are looking for may have moved. Explore conditions, videos, or book a consultation instead.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="inline-flex items-center justify-center bg-teal-brand hover:bg-teal-dark text-white font-semibold px-7 py-4 rounded-full min-h-[56px]">
            Go to Homepage
          </Link>
          <Link to="/conditions" className="inline-flex items-center justify-center border border-navy-900 text-navy-900 font-semibold px-7 py-4 rounded-full min-h-[56px] hover:bg-navy-50">
            Conditions Treated
          </Link>
        </div>
      </div>
    </section>
  );
}
