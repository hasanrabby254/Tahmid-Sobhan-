import { motion } from 'motion/react';
import { Target, Lightbulb, Users } from 'lucide-react';

export default function About() {
  const focuses = [
    {
      icon: <Target className="text-gold-accent" size={32} />,
      title: 'Marketing Strategy',
      desc: 'Developing data-driven approaches to brand positioning and consumer engagement.',
    },
    {
      icon: <Users className="text-gold-accent" size={32} />,
      title: 'Event Management',
      desc: 'Leading end-to-end execution of large-scale events, competitions, and logistics.',
    },
    {
      icon: <Lightbulb className="text-gold-accent" size={32} />,
      title: 'Leadership',
      desc: 'Guiding teams, managing operations, and fostering collaborative excellence.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-[#030014] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-text-dark mb-4">
            About <span className="text-purple-deep">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gold-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              As an undergraduate Marketing student at the University of Rajshahi, I am deeply passionate about bridging the gap between strategic brand management and real-world execution. 
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              My journey has been defined by active leadership roles and hands-on event management. From organizing regional case competitions to leading youth initiatives, I thrive in fast-paced environments that demand careful coordination, logistical planning, and seamless teamwork.
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              I am constantly seeking opportunities to leverage my academic knowledge and practical skills to create impactful marketing experiences and drive organizational success.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid gap-6"
          >
            {focuses.map((focus, index) => (
              <div 
                key={index} 
                className="flex items-start space-x-4 p-6 bg-white dark:bg-white/[0.02] rounded-xl border border-bg-lavender dark:border-white/5 shadow-[0_4px_20px_-4px_#EDE9FE] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:-translate-y-1 hover:shadow-lg dark:hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="p-3 bg-bg-lavender rounded-lg">
                  {focus.icon}
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-xl text-text-dark mb-2">{focus.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{focus.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
