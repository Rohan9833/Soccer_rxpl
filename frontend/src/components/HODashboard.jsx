import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ICONS } from '../lib/icons';
import { HO_CAPABILITIES } from '../data/content';

const HO_IMAGES = [
  { src: '/HO/Sales Soccer Dashboard Laptop 1 copy.png', alt: 'Sales Soccer Head Office dashboard' },
  { src: '/HO/Sales Soccer Past Matches Laptop 3 copy.png', alt: 'Sales Soccer Head Office past matches view' },
  { src: '/HO/Sales Soccer Teams Laptop 2 copy.png', alt: 'Sales Soccer Head Office teams view' },
];

function HOImageShowcase() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const showImage = (next, dir = 1) => {
    setDirection(dir);
    setActive((next + HO_IMAGES.length) % HO_IMAGES.length);
  };

  useEffect(() => {
    if (isHovered) return undefined;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActive((current) => (current + 1) % HO_IMAGES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [active, isHovered]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
      onTouchCancel={() => setIsHovered(false)}
    >
      <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-[50%] bg-[radial-gradient(closest-side,rgba(139,61,255,0.45),transparent)] blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl touch-pan-y">
        <div className="relative aspect-[16/10] w-full">
          <AnimatePresence initial={false} mode="sync" custom={direction}>
            <motion.img
              key={HO_IMAGES[active].src}
              src={HO_IMAGES[active].src}
              alt={HO_IMAGES[active].alt}
              custom={direction}
              initial={{ x: direction > 0 ? '100%' : '-100%' }}
              animate={{ x: '0%' }}
              exit={{ x: direction > 0 ? '-100%' : '100%' }}
              transition={{ duration: 0.38, ease: [0.22, 0.61, 0.36, 1] }}
              draggable={false}
              className="absolute inset-0 h-full w-full select-none object-contain"
            />
          </AnimatePresence>
        </div>
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.08}
          onDragEnd={(_, info) => {
            if (info.offset.x < -45) showImage(active + 1, 1);
            else if (info.offset.x > 45) showImage(active - 1, -1);
          }}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          style={{ touchAction: 'pan-y' }}
        />
      </div>
      <div className="mt-4 flex items-center justify-center gap-2">
        {HO_IMAGES.map((image, index) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Show Head Office screen ${index + 1}`}
            aria-current={active === index ? 'true' : undefined}
            onClick={() => showImage(index, index === active ? 1 : index > active ? 1 : -1)}
            className={`h-2.5 rounded-full transition-all duration-200 ${active === index ? 'w-7 bg-pink-electric' : 'w-2.5 bg-white/30 hover:bg-white/60'}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function HODashboard() {
  return (
    <section id="command-centre" className="section">
      <div aria-hidden="true" className="floodlight -right-32 top-32 bg-magenta" />
      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="min-w-0">
            <p className="eyebrow">Command Centre: Head Office Portal</p>
            <h2 className="headline mt-4 text-[clamp(2.6rem,6vw,4.6rem)] lg:whitespace-nowrap">
              Complete Visibility. <span className="text-gradient pr-2">Centralised Control.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/70 lg:whitespace-nowrap">
              A separate Head Office portal gives pharma brand managers and authorised HO users a clear view of every <br className='hidden lg:block' />
              brand drive, along with the controls to run it.
            </p>
            <ul className="mt-8 grid w-full min-w-0 grid-cols-2 gap-2 lg:flex lg:flex-col lg:space-y-3 lg:gap-0">
              {HO_CAPABILITIES.map((c, i) => {
                const Icon = ICONS[c.icon];
                return (
                  <motion.li
                    key={c.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className={`flex min-w-0 items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2.5 lg:gap-4 lg:rounded-2xl lg:p-4 ${i === HO_CAPABILITIES.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-pink-electric ring-1 ring-white/10 lg:h-11 lg:w-11 lg:rounded-xl">
                      <Icon size={16} className="lg:hidden" />
                      <Icon size={20} className="hidden lg:block" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-xs font-bold uppercase leading-tight tracking-wide sm:text-sm lg:text-xl">{c.title}</span>
                      <span className="block text-[10px] leading-snug text-white/65 sm:text-xs lg:text-base">{c.text}</span>
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
          >
            <HOImageShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
