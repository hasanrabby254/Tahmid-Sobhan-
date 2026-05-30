import { motion } from 'motion/react';
import { ArrowRight, Download, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden transition-colors duration-500"
      style={{
        background: 'linear-gradient(135deg, #1a0533 0%, #6B21A8 45%, #9333EA 75%, #C084FC 100%)'
      }}
    >
      {/* Background abstract shapes */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10 animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center relative z-10 pb-20 md:pb-32">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="order-2 md:order-1 text-center md:text-left"
        >
          <div className="inline-flex items-center px-5 py-2 mb-6 rounded-full border border-white/30 bg-white/15 backdrop-blur-md text-white text-sm font-semibold tracking-wide shadow-sm">
            Aspiring Marketing Professional
          </div>
          <h1 className="font-poppins text-5xl md:text-7xl font-bold text-white leading-tight mb-4">
            TAHMID <br />
            <span className="text-gold-accent">SOBHAN</span>
          </h1>
          <h2 className="text-xl md:text-2xl text-slate-200 font-medium mb-6">
            Event Management & Leadership Enthusiast
          </h2>
          <p className="text-slate-300 max-w-lg mx-auto md:mx-0 mb-8 leading-relaxed">
            Undergraduate Marketing student at University of Rajshahi with hands-on experience in leadership, logistics, event execution, and social impact initiatives.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mt-8">
            <a
              href="#contact"
              className="flex items-center space-x-2 bg-gold-accent hover:bg-gold-dark text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 transform w-full sm:w-auto justify-center shadow-md"
            >
              <span>Get In Touch</span>
              <ArrowRight size={18} />
            </a>
            <a
              href="https://i.postimg.cc/CKgRfr1T/Chat-GPT-Image-May-29-2026-11-47-09-PM.png"
              target="_blank"
              rel="noopener noreferrer"
              download="Tahmid_Sobhan_CV.png"
              className="flex items-center space-x-2 bg-white dark:bg-white/5 border border-purple-md dark:border-white/10 hover:bg-purple-50 dark:hover:bg-white/10 text-purple-md dark:text-purple-300 font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 w-full sm:w-auto justify-center shadow-sm dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] backdrop-blur-sm"
            >
              <Download size={18} />
              <span>Download CV</span>
            </a>
            <a
              href="http://www.linkedin.com/in/tahmid-sobhan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 bg-white dark:bg-white/5 border border-purple-md dark:border-white/10 hover:bg-purple-50 dark:hover:bg-white/10 text-purple-md dark:text-purple-300 rounded-lg transition-all w-full sm:w-auto flex justify-center shadow-sm dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] backdrop-blur-sm"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 md:order-2 flex justify-center md:justify-end mt-12 md:mt-0"
        >
          <div className="relative w-[340px] sm:w-[400px] md:w-[450px] aspect-[4/5] md:aspect-[3/4] xl:w-[480px]">
            
            {/* Glow Background */}
            <div 
              className="absolute inset-0 rounded-[30px] -m-8 sm:-m-12 blur-2xl opacity-80 mix-blend-screen"
              style={{ background: 'radial-gradient(ellipse at center, rgba(192, 132, 252, 0.25) 0%, rgba(107, 33, 168, 0.6) 60%, transparent 100%)' }}
            ></div>

            {/* Image Wrapper */}
            <div className="relative w-full h-full overflow-hidden rounded-[30px] shadow-2xl">
              <img
                src="https://i.postimg.cc/d0N7CXvM/edited-photo-Picsart-Ai-Image-Enhancer.png"
                alt="Tahmid Sobhan"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-full h-[60px] md:h-[120px]">
          <path d="M985.66,92.83C906.67,72,823.78,31,743.09,14.13c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" className="fill-white dark:fill-[#030014] transition-colors duration-300"></path>
        </svg>
      </div>
    </section>
  );
}
