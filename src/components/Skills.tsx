import { motion } from 'motion/react';
import { Target, Globe, Languages, Briefcase, BarChart2, Truck, MessageSquare, FileSpreadsheet, FileText, Palette, Video } from 'lucide-react';

export default function Skills() {
  const categories = [
    {
      title: 'Hard Skills',
      icon: <Target size={20} className="text-purple-600" />,
      skills: [
        { name: 'Event Management', itemIcon: <Briefcase size={16} className="text-gray-500" /> },
        { name: 'Brand Management', itemIcon: <BarChart2 size={16} className="text-gray-500" /> },
        { name: 'Logistics & Operations', itemIcon: <Truck size={16} className="text-gray-500" /> },
        { name: 'Communication & Coordination', itemIcon: <MessageSquare size={16} className="text-gray-500" /> }
      ]
    },
    {
      title: 'Tools',
      icon: <Globe size={20} className="text-purple-600" />,
      skills: [
        { name: 'Microsoft Excel', itemIcon: <FileSpreadsheet size={16} className="text-gray-500" /> },
        { name: 'Microsoft Word', itemIcon: <FileText size={16} className="text-gray-500" /> },
        { name: 'Canva', itemIcon: <Palette size={16} className="text-gray-500" /> },
        { name: 'Videography', itemIcon: <Video size={16} className="text-gray-500" /> }
      ]
    },
    {
      title: 'Languages',
      icon: <Languages size={20} className="text-purple-600" />,
      skills: [
        { name: 'English', level: 'Fluent' },
        { name: 'Bangla', level: 'Native' },
        { name: 'Hindi', level: 'Conversational' }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-[#F5F3FF] dark:bg-[#030014] transition-colors duration-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-text-dark mb-4">
            Professional <span className="text-purple-deep">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gold-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white dark:bg-white/[0.02] rounded-[24px] p-6 lg:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] border border-transparent dark:border-white/5 transition-all duration-500 group"
            >
              <div className="flex items-center space-x-4 mb-8">
                <motion.div 
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  className="w-12 h-12 bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center rounded-2xl shrink-0"
                >
                  {category.icon}
                </motion.div>
                <h3 className="font-poppins text-[18px] font-semibold text-gray-800 dark:text-gray-200">{category.title}</h3>
              </div>
              
              <div className="flex flex-col space-y-3">
                {category.skills.map((skill, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) + (i * 0.1), ease: "easeOut" }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center justify-between px-5 py-3.5 bg-gray-50/80 dark:bg-white/[0.03] hover:bg-purple-50 dark:hover:bg-white/[0.06] text-gray-700 dark:text-gray-300 text-[14px] font-medium rounded-2xl transition-colors smooth-shadow cursor-default border border-transparent dark:border-white/5"
                  >
                    <div className="flex items-center space-x-3">
                      {skill.itemIcon && skill.itemIcon}
                      <span className="text-gray-700 dark:text-gray-300">{skill.name}</span>
                    </div>
                    {skill.rating && (
                      <div className="flex space-x-1.5">
                        {[...Array(5)].map((_, rIndex) => (
                          <div 
                            key={rIndex} 
                            className={`w-2 h-2 rounded-full ${rIndex < skill.rating ? 'bg-purple-500' : 'bg-purple-100'}`}
                          />
                        ))}
                      </div>
                    )}
                    {skill.level && (
                      <span className="text-purple-deep dark:text-purple-400 font-medium">
                        {skill.level}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
