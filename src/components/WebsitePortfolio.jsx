// src/components/WebsitePortfolio.jsx
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import websites from '../data/websites';

export default function WebsitePortfolio() {
  return (
    <section id="websites" className="py-24 bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-purple-400 uppercase text-sm tracking-widest mb-2">Selected live websites</p>
          <h2 className="section-heading gradient-text">Websites I've Worked On</h2>
          <p className="section-subheading">Explore selected live websites and web experiences I have contributed to.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {websites.map((site, i) => (
              <motion.a
                key={site.id}
                href={site.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="glass rounded-2xl p-5 group hover:border-cyan-500/40 transition-all block"
              >
                {/* Domain preview bar */}
                <div className="h-28 rounded-xl bg-gradient-to-br from-purple-900/20 to-cyan-900/20 mb-4 flex items-center justify-center overflow-hidden relative">
                  <span className="text-3xl font-black text-white/10 group-hover:text-white/20 transition-colors select-none">
                    {site.name.charAt(0)}
                  </span>
                  <div className="absolute inset-0 flex items-end p-2">
                    <span className="text-xs text-gray-600 font-mono truncate">{new URL(site.url).hostname}</span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-white font-semibold text-sm group-hover:text-cyan-400 transition-colors mb-1">{site.name}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{site.description}</p>
                  </div>
                  <ExternalLink size={14} className="text-gray-600 group-hover:text-cyan-400 transition-colors shrink-0 mt-0.5" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
