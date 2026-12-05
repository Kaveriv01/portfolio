// src/components/TechMarquee.jsx
import { FiCode, FiDatabase, FiServer, FiShoppingBag, FiCpu, FiLayers } from 'react-icons/fi';

const technologies = [
  { name: 'React.js', icon: FiCode },
  { name: 'Next.js', icon: FiLayers },
  { name: 'JavaScript', icon: FiCode },
  { name: 'Node.js', icon: FiServer },
  { name: 'Express.js', icon: FiServer },
  { name: 'MongoDB', icon: FiDatabase },
  { name: 'MySQL', icon: FiDatabase },
  { name: 'PostgreSQL', icon: FiDatabase },
  { name: 'WordPress', icon: FiShoppingBag },
  { name: 'Shopify', icon: FiShoppingBag },
  { name: 'REST APIs', icon: FiLayers },
  { name: 'AI Development', icon: FiCpu },
];

export default function TechMarquee() {
  return (
    <section
      aria-label="Core technologies marquee"
      className="bg-white dark:bg-[#0B1626] text-[#0F2744] dark:text-white py-5 border-y border-[#0F2744]/8 dark:border-white/10 overflow-hidden marquee-wrapper"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex items-center shrink-0">
            {technologies.map(({ name, icon: Icon }) => (
              <div
                key={`${dupIndex}-${name}`}
                className="flex items-center gap-2.5 px-6 sm:px-8 whitespace-nowrap text-[#55657B] dark:text-[#A9B8CC] hover:text-[#2563EB] dark:hover:text-[#FACC15] transition-colors"
              >
                <Icon size={16} className="text-[#2563EB] dark:text-[#FACC15]" />
                <span className="font-display text-sm sm:text-base font-semibold tracking-tight">
                  {name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
