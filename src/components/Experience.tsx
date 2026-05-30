import { motion } from 'motion/react';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Executive Member (Event Management)',
      company: 'Hult Prize at University of Rajshahi',
      date: 'Sep 2025 – June 2026',
      points: [
        'Organized and executed large-scale campus events and competition rounds.',
        'Coordinated logistics and vendor relations for seamless event flow.',
        'Received the Best Performer Executive award for outstanding contribution.',
      ]
    },
    {
      role: 'Junior Member',
      company: 'Rajshahi University Business Club',
      date: 'Dec 2025 – Present',
      points: [
        'Organized the "UNRAVEL HEXA" regional case competition.',
        'Managed participant engagement and on-ground coordination.',
        'Assisted in planning marketing campaigns for club initiatives.',
      ]
    },
    {
      role: 'Volunteer',
      company: 'UNYSAB “Eid for Streets” Initiative',
      date: 'Feb 2026 – Present',
      points: [
        'Participated in organizing community outreach programs.',
        'Helped distribute resources and manage volunteer teams on-site.',
      ]
    },
    {
      role: 'Cadet Sergeant & Platoon In-Charge',
      company: 'Bangladesh National Cadet Corps (BNCC)',
      date: 'June 2022 – June 2023',
      points: [
        'Led a platoon of cadets, ensuring discipline and operational readiness.',
        'Organized training schedules and weekly drills.',
      ]
    },
    {
      role: 'Vice-President of Logistics',
      company: 'BNMPC Business Club',
      date: 'May 2023 – June 2024',
      points: [
        'Supervised end-to-end logistical planning for club events and fairs.',
        'Managed inventory, budgeting, and resource allocation.',
      ]
    }
  ];

  return (
    <section id="experience" className="relative py-32 bg-gradient-to-br from-purple-md to-purple-dark dark:from-[#0B0A11] dark:to-[#050408] transition-colors duration-300 z-10">
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-full h-[40px] md:h-[80px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,121.32,201.2,110.8Z" className="fill-bg-light transition-colors duration-300"></path>
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-white mb-4">
            Experience & <span className="text-gold-accent">Leadership</span>
          </h2>
          <div className="w-20 h-1 bg-gold-accent mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="relative border-l-[3px] border-purple-deep ml-3 md:ml-6 space-y-12"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.2, 
                ease: [0.22, 1, 0.36, 1] 
              }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-gold-accent border-4 border-purple-dark shadow-sm group-hover:scale-125 transition-transform duration-300"></div>
              
              <div className="bg-bg-lavender dark:bg-white/[0.03] p-6 md:p-8 rounded-xl border border-purple-200 dark:border-white/5 shadow-sm dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] backdrop-blur-sm hover:-translate-y-1 hover:shadow-lg dark:hover:bg-white/[0.05] transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
                  <div>
                    <h3 className="font-poppins text-xl font-bold text-purple-deep dark:text-purple-300">{exp.role}</h3>
                    <div className="flex items-center space-x-2 mt-1 mb-3">
                      <Briefcase size={16} className="text-purple-md dark:text-purple-400" />
                      <p className="font-medium text-purple-dark dark:text-purple-200">{exp.company}</p>
                    </div>
                  </div>
                  <span className="inline-block bg-white dark:bg-white/10 text-purple-deep dark:text-purple-200 text-sm font-medium px-3 py-1.5 rounded-lg whitespace-nowrap self-start">
                    {exp.date}
                  </span>
                </div>
                <ul className="space-y-2 mt-4 text-purple-deep dark:text-gray-300">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-gold-accent mr-3 mt-2 min-w-[6px] max-w-[6px] h-1.5 rounded-full bg-gold-accent inline-block"></span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-full h-[40px] md:h-[80px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,121.32,201.2,110.8Z" className="fill-white dark:fill-[#0B0A11] transition-colors duration-300"></path>
        </svg>
      </div>
    </section>
  );
}
