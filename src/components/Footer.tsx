import { Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-purple-deep to-purple-dark dark:from-[#050408] dark:to-[#030014] pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-8 items-center mb-12">
          
          <div className="text-center md:text-left">
            <a href="#" className="font-poppins font-bold text-2xl tracking-tight text-white block mb-2">
              TAHMID<span className="text-gold-accent">SOBHAN</span>
            </a>
            <p className="text-purple-200">Marketing & Event Management</p>
          </div>

          <div className="flex justify-center space-x-6">
            <a href="#about" className="text-purple-200 hover:text-gold-accent transition-colors font-medium">About</a>
            <a href="#experience" className="text-purple-200 hover:text-gold-accent transition-colors font-medium">Experience</a>
            <a href="#contact" className="text-purple-200 hover:text-gold-accent transition-colors font-medium">Contact</a>
          </div>

          <div className="flex justify-center md:justify-end space-x-4">
            <a 
              href="mailto:tahmidsami31135@gmail.com" 
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-purple-200 hover:bg-gold-accent hover:text-white transition-all"
            >
              <Mail size={18} />
            </a>
            <a 
              href="http://www.linkedin.com/in/tahmid-sobhan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-purple-200 hover:bg-gold-accent hover:text-white transition-all"
            >
              <Linkedin size={18} />
            </a>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-purple-200">
          <p>© {currentYear} Tahmid Sobhan. All rights reserved.</p>
          <p className="flex items-center space-x-1 mt-2 md:mt-0">
            <span>Designed by</span>
            <span className="font-medium text-white">MD. Hasan Rabby</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
