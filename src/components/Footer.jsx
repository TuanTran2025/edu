import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleLinkClick = (linkName) => {
    toast({
      title: t('toast.not_implemented')
    });
  };

  const footerSections = [
    {
      title: t('footer.courses'),
      links: ['Abalone', 'Clam', 'Crab', 'Fish', 'Lobster', 'Oyster', 'Shrimp', 'Snail']
    },
    {
      title: t('footer.company'),
      links: ['About Us', 'Our Team', 'Careers', 'Press', 'Blog', 'Contact']
    },
    {
      title: t('footer.support'),
      links: ['Help Center', 'Student Support', 'Instructor Support', 'System Status', 'Accessibility', 'Privacy Policy']
    },
    {
      title: t('footer.community'),
      links: ['Student Forum', 'Discord Server', 'Study Groups', 'Events', 'Scholarships', 'Affiliate Program']
    }
  ];

  const socialLinks = [
    { icon: Facebook, name: 'Facebook' },
    { icon: Twitter, name: 'Twitter' },
    { icon: Instagram, name: 'Instagram' },
    { icon: Linkedin, name: 'LinkedIn' },
    { icon: Youtube, name: 'YouTube' }
  ];

  return (
    <footer className="bg-gradient-to-b from-black/30 to-black/60 pt-20 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-6 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">EduMaster</span>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              {t('footer.description')}
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-5 h-5 text-purple-400" />
                <span>support@edumaster.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-5 h-5 text-purple-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 text-purple-400" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </motion.div>

          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <span className="text-lg font-semibold text-white mb-4 block">{section.title}</span>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => handleLinkClick(link)}
                      className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <span className="text-gray-300 mr-2">{t('footer.follow_us')}</span>
              {socialLinks.map((social) => (
                <motion.button
                  key={social.name}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleLinkClick(social.name)}
                  className="w-10 h-10 bg-white/10 hover:bg-gradient-to-r hover:from-purple-500 hover:to-blue-500 rounded-full flex items-center justify-center transition-all duration-300"
                >
                  <social.icon className="w-5 h-5 text-white" />
                </motion.button>
              ))}
            </div>

            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm">
                {t('footer.copyright')}
              </p>
              <div className="flex flex-wrap justify-center md:justify-end space-x-4 mt-2">
                <button
                  onClick={() => handleLinkClick('Terms of Service')}
                  className="text-gray-400 hover:text-purple-300 text-sm transition-colors"
                >
                  {t('footer.terms')}
                </button>
                <button
                  onClick={() => handleLinkClick('Privacy Policy')}
                  className="text-gray-400 hover:text-purple-300 text-sm transition-colors"
                >
                  {t('footer.privacy')}
                </button>
                <button
                  onClick={() => handleLinkClick('Cookie Policy')}
                  className="text-gray-400 hover:text-purple-300 text-sm transition-colors"
                >
                  {t('footer.cookie')}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;