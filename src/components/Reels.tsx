import { motion } from 'motion/react';
import { Instagram, Play } from 'lucide-react';

/**
 * Instagram reels shown on the website.
 *
 * To add a reel, copy the code from its Instagram URL:
 *   https://www.instagram.com/reel/ABC123xyz/  ->  code: 'ABC123xyz'
 * and add an entry below, e.g. { code: 'ABC123xyz', title: 'Stroke: The Golden Hour' }.
 * Real embeds then replace the placeholder cards automatically.
 */
const REELS: { code: string; title: string }[] = [
  { code: 'DgdJkE6BBJA', title: 'Stenting in Stroke — How a Half-Inch Stent Stops a Stroke' },
  { code: 'DgfgUe6oIOK', title: 'Brain Aneurysm Closed Without Opening the Skull' },
  { code: 'DhQ27i7Ra6S', title: 'Age 42: The Headache That Hid a Brain Tumor' },
];

const INSTAGRAM_PROFILE = 'https://instagram.com/dr.nitin_hybridneurosurgeon';

const PLACEHOLDERS = [
  {
    title: 'Stroke: The Golden Hour',
    subtitle: 'Why every minute counts',
    gradient: 'from-sky-600 via-sky-800 to-slate-900',
  },
  {
    title: 'Brain Aneurysm Explained',
    subtitle: 'Coiling, clipping & when to treat',
    gradient: 'from-indigo-700 via-blue-900 to-slate-900',
  },
  {
    title: 'Spine Surgery Myths',
    subtitle: 'Facts vs fears, answered simply',
    gradient: 'from-sky-800 via-slate-800 to-slate-950',
  },
];

export default function Reels() {
  return (
    <section
      id="reels"
      className="py-12 sm:py-20 lg:py-24 bg-gradient-to-b from-white via-sky-50/40 to-slate-50 relative overflow-hidden scroll-mt-24"
    >
      {/* Subtle Background Glows */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Badge & Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-900 text-[11px] sm:text-xs font-semibold tracking-wider uppercase mb-4 border border-sky-200/80 shadow-sm"
          >
            <Instagram className="w-4 h-4 text-sky-700" />
            Patient Education on Instagram
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-2xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 tracking-tight mb-3 sm:mb-4"
          >
            Watch: Brain &amp; Spine, <span className="text-sky-700 italic">Explained.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed"
          >
            Short videos from Dr. Nitin Naikwade explaining stroke, brain aneurysms and spine
            conditions in simple language — so you and your family can decide with clarity.
          </motion.p>
        </div>

        {/* Reel Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {REELS.length > 0
            ? REELS.map((reel, index) => (
                <motion.figure
                  key={reel.code}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="w-full max-w-sm mx-auto"
                >
                  <div className="aspect-[9/16] rounded-3xl overflow-hidden bg-white shadow-lg border border-sky-100">
                    <iframe
                      src={`https://www.instagram.com/reel/${reel.code}/embed`}
                      title={reel.title}
                      loading="lazy"
                      scrolling="no"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                  <figcaption className="mt-3 text-center text-sm sm:text-base font-semibold text-slate-800 font-serif">
                    {reel.title}
                  </figcaption>
                </motion.figure>
              ))
            : PLACEHOLDERS.map((item, index) => (
                <motion.a
                  key={item.title}
                  href={INSTAGRAM_PROFILE}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`group relative block w-full max-w-sm mx-auto aspect-[9/16] rounded-3xl overflow-hidden bg-gradient-to-b ${item.gradient} shadow-lg border border-sky-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300`}
                  aria-label={`Watch ${item.title} on Instagram`}
                >
                  {/* Decorative glows */}
                  <div className="absolute -top-16 -right-16 w-48 h-48 bg-sky-400/30 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -bottom-20 -left-16 w-56 h-56 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

                  {/* Top label */}
                  <div className="absolute top-0 left-0 right-0 p-5 flex items-center gap-2 text-white/90">
                    <Instagram className="w-4 h-4" />
                    <span className="text-xs font-semibold tracking-wider">@dr.nitin_hybridneurosurgeon</span>
                  </div>

                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-white/25 transition-all duration-300">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 text-white fill-white ml-1" />
                    </span>
                  </div>

                  {/* Bottom label */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-slate-950/70 to-transparent">
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-sky-200 mt-1">{item.subtitle}</p>
                    <span className="inline-flex items-center gap-1.5 mt-3 text-[11px] font-semibold tracking-wider uppercase text-white/80">
                      <Play className="w-3 h-3 fill-white/80" />
                      Watch on Instagram
                    </span>
                  </div>
                </motion.a>
              ))}
        </div>

        {/* Follow CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-10 sm:mt-12"
        >
          <a
            href={INSTAGRAM_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-sky-600/25 hover:shadow-xl transition-all duration-300 min-h-[48px] active:scale-98"
          >
            <Instagram className="w-5 h-5" />
            Follow on Instagram
          </a>
          <p className="text-xs sm:text-sm text-slate-500 mt-3">
            New patient-education reels every week from Dr. Nitin Naikwade.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
