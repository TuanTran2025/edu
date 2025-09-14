'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, BookOpen, User, ShoppingCart, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useTranslation } from 'react-i18next';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type NavKey = 'courses' | 'about' | 'instructors' | 'contact';
type Lang = 'en' | 'vi';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();
  const { t, i18n } = useTranslation();

  const changeLanguage = useCallback((lng: Lang) => {
    if (i18n.language !== lng) i18n.changeLanguage(lng);
  }, [i18n]);

  const handleNavClick = useCallback((itemKey: string) => {
    toast({
      title: t('toast.not_implemented'),
      description: itemKey,
    });
  }, [toast, t]);

  const navItems = useMemo(
    () =>
      ([
        { name: t('header.courses'), key: 'courses' },
        { name: t('header.about'), key: 'about' },
        { name: t('header.instructors'), key: 'instructors' },
        { name: t('header.contact'), key: 'contact' },
      ] as { name: string; key: NavKey }[]),
    [t]
  );

  const mobileMenuId = 'primary-navigation';

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 glass-effect"
      role="banner"
    >
      <nav className="container mx-auto px-6 py-4" aria-label={t('header.nav_label', { defaultValue: 'Primary' })}>
        <div className="flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 focus:outline-none"
            aria-label={t('header.home', { defaultValue: 'Home' })}
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <span className="text-2xl font-bold text-white">EduMaster</span>
          </motion.button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.key}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleNavClick(item.key)}
                className="text-white hover:text-purple-300 transition-colors duration-300 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
              >
                {item.name}
              </motion.button>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10"
                  aria-label={t('header.language', { defaultValue: 'Language' })}
                >
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-black/60 text-white border-white/20 backdrop-blur">
                <DropdownMenuItem
                  onClick={() => changeLanguage('en')}
                  className="hover:bg-white/10 focus:bg-white/10"
                >
                  English {i18n.language === 'en' ? '•' : ''}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => changeLanguage('vi')}
                  className="hover:bg-white/10 focus:bg-white/10"
                >
                  Tiếng Việt {i18n.language === 'vi' ? '•' : ''}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavClick('login')}
              className="text-white hover:bg-white/10"
            >
              <User className="w-4 h-4 mr-2" aria-hidden="true" />
              {t('header.login')}
            </Button>
            <Button
              size="sm"
              onClick={() => handleNavClick('cart')}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
            >
              <ShoppingCart className="w-4 h-4 mr-2" aria-hidden="true" />
              {t('header.cart')}
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen((v) => !v)}
            className="md:hidden text-white hover:bg-white/10"
            aria-label={isMenuOpen ? t('header.close_menu', { defaultValue: 'Close menu' }) : t('header.open_menu', { defaultValue: 'Open menu' })}
            aria-expanded={isMenuOpen}
            aria-controls={mobileMenuId}
          >
            {isMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </Button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.div
              id={mobileMenuId}
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden mt-4 pb-4"
            >
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => {
                      handleNavClick(item.key);
                      setIsMenuOpen(false);
                    }}
                    className="text-white hover:text-purple-300 transition-colors duration-300 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
                  >
                    {item.name}
                  </button>
                ))}

                <div className="flex flex-col space-y-2 pt-4 border-t border-white/20">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="text-white hover:bg-white/10 justify-start">
                        <Globe className="w-4 h-4 mr-2" aria-hidden="true" />
                        {t('header.language', { defaultValue: 'Language' })}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="bg黑/60 text-white border-white/20 backdrop-blur">
                      <DropdownMenuItem onClick={() => changeLanguage('en')} className="hover:bg-white/10 focus:bg-white/10">
                        English {i18n.language === 'en' ? '•' : ''}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => changeLanguage('vi')} className="hover:bg-white/10 focus:bg-white/10">
                        Tiếng Việt {i18n.language === 'vi' ? '•' : ''}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      handleNavClick('login');
                      setIsMenuOpen(false);
                    }}
                    className="text-white hover:bg-white/10 justify-start"
                  >
                    <User className="w-4 h-4 mr-2" aria-hidden="true" />
                    {t('header.login')}
                  </Button>

                  <Button
                    size="sm"
                    onClick={() => {
                      handleNavClick('cart');
                      setIsMenuOpen(false);
                    }}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 justify-start"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" aria-hidden="true" />
                    {t('header.cart')}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;
