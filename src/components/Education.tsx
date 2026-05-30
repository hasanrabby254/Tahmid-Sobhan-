import { motion } from 'motion/react';
import { GraduationCap, Calendar } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'BBA in Marketing',
      institution: 'University of Rajshahi',
      date: 'Aug 2025 – Present',
      desc: 'Focusing on strategic brand management, consumer behavior, and integrated marketing communications.',
    },
    {
      degree: 'HSC (Business Studies)',
      institution: 'Birshreshtha Noor Mohammad Public College',
      date: 'Feb 2022 – Nov 2023',
      desc: 'Developed strong foundational knowledge in business principles, accounting, and management concepts.',
    },
  ];

  return (
    <section id="education" className="py-24 bg-bg-light transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-text-dark mb-4">
            Education <span className="text-purple-deep">Background</span>
          </h2>
          <div className="w-20 h-1 bg-gold-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-8">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white dark:bg-white/[0.02] p-8 rounded-2xl border border-bg-lavender dark:border-white/5 shadow-sm dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:-translate-y-1 hover:shadow-lg dark:hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gold-accent transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300"></div>
              
              <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-bg-lavender dark:bg-purple-900/30 text-purple-deep dark:text-purple-300 rounded-xl mt-1">
                    <GraduationCap size={28} />
                  </div>
                  <div>
                    <h3 className="font-poppins text-2xl font-bold text-text-dark">{item.degree}</h3>
                    <p className="text-lg font-medium text-slate-600 dark:text-slate-400">{item.institution}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 mt-4 md:mt-2 text-purple-deep dark:text-purple-300 font-medium bg-bg-lavender dark:bg-purple-900/30 px-4 py-2 rounded-lg self-start">
                  <Calendar size={16} />
                  <span>{item.date}</span>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-400 md:ml-16 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
