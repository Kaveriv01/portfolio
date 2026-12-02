// src/components/TechMarquee.jsx
const technologies = [
  'React.js',
  'Next.js',
  'JavaScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'MySQL',
  'PostgreSQL',
  'WordPress',
  'Shopify',
  'REST APIs',
  'AI Development',
];

export default function TechMarquee() {
  return (
    <section
      aria-label="Core technologies marquee"
      className="bg-[#21140E] text-[#F5F0E8] py-4 sm:py-5 border-y border-[#F5F0E8]/10 overflow-hidden marquee-wrapper"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex items-center shrink-0">
            {technologies.map((tech) => (
              <div
                key={`${dupIndex}-${tech}`}
                className="flex items-center gap-6 px-4 sm:px-6 whitespace-nowrap"
              >
                <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#F5F0E8]/90 hover:text-[#F05A16] transition-colors">
                  {tech}
                </span>
                <span className="text-[#F05A16] text-xs" aria-hidden="true">
                  ✦
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
