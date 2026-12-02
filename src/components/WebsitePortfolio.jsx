// src/components/WebsitePortfolio.jsx
import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';
import websites from '../data/websites';

export default function WebsitePortfolio() {
  return (
    <section id="websites" className="py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <p className="text-[#F05A16] font-mono uppercase text-xs tracking-widest mb-2">Selected live websites</p>
          <h2 className="font-display text-3xl font-bold mb-2">Websites I've Worked On</h2>
          <p className="text-sm text-[#5E4E45] dark:text-[#C2B5AC] mb-8">Explore selected live websites and web experiences.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {websites.map((site, i) => (
              <motion.a
                key={site.id}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="rounded-2xl p-4 bg-white dark:bg-[#281912] border border-[#21140E]/10 dark:border-white/10 group hover:border-[#F05A16] transition-all block"
              >
                <div className="h-24 rounded-xl bg-[#21140E] mb-3 flex items-center justify-center overflow-hidden relative">
                  <span className="text-3xl font-black text-[#F5F0E8]/15 group-hover:text-[#F05A16]/40 transition-colors select-none">
                    {site.name.charAt(0)}
                  </span>
                  <div className="absolute inset-0 flex items-end p-2.5">
                    <span className="text-xs text-[#C2B5AC] font-mono truncate">{new URL(site.url).hostname}</span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-semibold text-sm group-hover:text-[#F05A16] transition-colors mb-1">{site.name}</h3>
                    <p className="text-[#5E4E45] dark:text-[#C2B5AC] text-xs leading-relaxed">{site.description}</p>
                  </div>
                  <FiExternalLink size={14} className="text-[#5E4E45] group-hover:text-[#F05A16] transition-colors shrink-0 mt-0.5" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
