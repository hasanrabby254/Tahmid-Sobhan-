import { motion } from 'motion/react';
import { Trophy, Award } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      title: 'Champion',
      event: '21st GOLD Bangladesh Freshers Debate Tournament',
      icon: <Trophy size={40} className="text-gold-accent" />,
    },
    {
      title: 'Best Performer Executive',
      event: 'Hult Prize at University of Rajshahi 2025-26',
      icon: <Award size={40} className="text-gold-accent" />,
    }
  ];

  return (
    <section id="achievements" className="py-24 bg-white dark:bg-[#030014] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-text-dark mb-4">
            Key <span className="text-gold-accent">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gold-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group bg-white dark:bg-white/[0.02] p-10 rounded-2xl border border-bg-lavender dark:border-white/5 shadow-[0_4px_20px_-4px_rgba(237,233,254,1)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:shadow-lg dark:hover:bg-white/[0.04] transition-all flex flex-col items-center text-center transform hover:-translate-y-2"
            >
              <div className="mb-6 p-5 bg-bg-lavender dark:bg-purple-900/30 rounded-full group-hover:bg-purple-200 dark:group-hover:bg-purple-800/40 transition-colors">
                {item.icon}
              </div>
              <h3 className="font-poppins text-2xl font-bold text-text-dark mb-3">
                {item.title}
              </h3>
              <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">
                {item.event}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
