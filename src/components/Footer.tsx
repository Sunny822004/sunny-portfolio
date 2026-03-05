import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Github, Linkedin, Instagram, Mail, Phone, 
  MapPin, Heart
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const socialLinks = [
  { icon: Github, href: 'https://github.com/Sunny822004', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/sunny-bhatkar-3aaa4a259', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com/sunny_bhatkar_08', label: 'Instagram' },
  { icon: Mail, href: 'mailto:sunnybhatkar@gmail.com', label: 'Email' },
];

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Education', path: '/education' },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills', path: '/skills' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-bold text-white mb-2">Sunny Bhatkar</h3>
            <p className="text-slate-400 text-sm mb-3">
              Information Technology Student passionate about creating innovative solutions.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-semibold mb-2 text-sm text-white">Quick Links</h4>
            <ul className="space-y-1">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold mb-2 text-sm text-white">Contact</h4>
            <ul className="space-y-1">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {personalInfo.phone}
                </a>
              </li>
              <li className="text-slate-400 text-sm flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Amravati, Maharashtra
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 pt-4 border-t border-slate-800"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-slate-500 text-center sm:text-left">
              &copy; {currentYear} Sunny Bhatkar. All rights reserved.
            </p>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-500 fill-current" /> using React
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
