import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, BookOpen, User, ShoppingCart, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useTranslation } from 'react-i18next';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const handleNavClick = (item) => {
    toast({
      title: t('toast.not_implemented')
    });
  };

  const navItems = [
    { name: t('header.courses'), key: 'courses' },
    { name: t('header.about'), key: 'about' },
    { name: t('header.instructors'), key: 'instructors' },
    { name: t('header.contact'), key: 'contact' }
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 glass-effect"
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">EduMaster</span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.key}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick(item.name)}
                className="text-white hover:text-purple-300 transition-colors duration-300 font-medium"
              >
                {item.name}
              </motion.button>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-black/50 text-white border-white/20">
                <DropdownMenuItem onClick={() => changeLanguage('en')} className="hover:bg-white/10 focus:bg-white/10">English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => changeLanguage('vi')} className="hover:bg-white/10 focus:bg-white/10">Tiếng Việt</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => handleNavClick('Login')}
              className="text-white hover:bg-white/10"
            >
              <User className="w-4 h-4 mr-2" />
              {t('header.login')}
            </Button>
            <Button 
              size="sm"
              onClick={() => handleNavClick('Cart')}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              {t('header.cart')}
            </Button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    handleNavClick(item.name);
                    setIsMenuOpen(false);
                  }}
                  className="text-white hover:text-purple-300 transition-colors duration-300 text-left"
                >
                  {item.name}
                </button>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-white/20">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="text-white hover:bg-white/10 justify-start">
                      <Globe className="w-4 h-4 mr-2" /> Language
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-black/50 text-white border-white/20">
                    <DropdownMenuItem onClick={() => changeLanguage('en')} className="hover:bg-white/10 focus:bg-white/10">English</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => changeLanguage('vi')} className="hover:bg-white/10 focus:bg-white/10">Tiếng Việt</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => {
                    handleNavClick('Login');
                    setIsMenuOpen(false);
                  }}
                  className="text-white hover:bg-white/10 justify-start"
                >
                  <User className="w-4 h-4 mr-2" />
                  {t('header.login')}
                </Button>
                <Button 
                  size="sm"
                  onClick={() => {
                    handleNavClick('Cart');
                    setIsMenuOpen(false);
                  }}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 justify-start"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  {t('header.cart')}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;