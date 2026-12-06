import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Lang, ServiceItem, UI_COPY } from '../data/portfolioData';
import { ServiceBlueprintIcon } from './BlueprintGraphics';

interface ServicesSectionProps {
  lang: Lang;
  services: ServiceItem[];
  onSelectService: (serviceId: string) => void;
}

export function ServicesSection({ lang, services, onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 lg:py-24 bg-[#F8F9FA] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12"
        >
          <p className="text-xs sm:text-sm font-medium text-[#2563EB] mb-2">
            {UI_COPY.servicesSection.kicker[lang]}
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 mb-4"
            style={{ textWrap: 'balance' }}
          >
            {UI_COPY.servicesSection.title[lang]}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {UI_COPY.servicesSection.subtitle[lang]}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <span className="font-mono-tabular text-sm font-semibold text-[#2563EB]">
                      {service.index}
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-950 mt-1">
                      {service.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      {service.subtitle[lang]}
                    </p>
                  </div>
                  <div className="w-28 shrink-0 hidden sm:block transition-transform duration-300 group-hover:scale-105">
                    <ServiceBlueprintIcon type={service.blueprintType} />
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-6">
                  {service.description[lang]}
                </p>

                <div className="border-t border-slate-100 pt-4 mb-6 space-y-2">
                  {service.deliverables[lang].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -6 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: 0.15 + i * 0.06 }}
                      className="flex items-center gap-2.5 text-sm text-slate-700"
                    >
                      <span className="font-mono-tabular text-xs text-slate-400">0{i + 1}</span>
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <span className="text-xs font-mono-tabular text-slate-500">
                  {service.turnaround[lang]}
                </span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelectService(service.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
                >
                  <span>
                    {lang === 'bn' ? 'এই সেবা নির্বাচন করুন' : 'Estimate This Service'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
