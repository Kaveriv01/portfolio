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
      className="bg-[#11111C] light:bg-[#0F0F1A] text-[#F4F4F8] py-4 border-y border-[#8B5CF6]/25 overflow-hidden marquee-wrapper"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex items-center shrink-0">
            {technologies.map((tech) => (
              <div
                key={`${dupIndex}-${tech}`}
                className="flex items-center gap-6 px-4 sm:px-6 whitespace-nowrap"
              >
                <span className="font-mono text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#C4B5FD] hover:text-white transition-colors">
                  {tech}
                </span>
                <span className="text-[#2563EB] text-xs" aria-hidden="true">
                  //
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
