import React from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, Users, Headphones, Globe, Trophy } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const WhyChooseUs = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Award,
      title: t('why_choose_us.expert_instructors'),
      description: t('why_choose_us.expert_instructors_desc'),
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Clock,
      title: t('why_choose_us.flexible_learning'),
      description: t('why_choose_us.flexible_learning_desc'),
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: t('why_choose_us.community_support'),
      description: t('why_choose_us.community_support_desc'),
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: Headphones,
      title: t('why_choose_us.support_247'),
      description: t('why_choose_us.support_247_desc'),
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Globe,
      title: t('why_choose_us.global_access'),
      description: t('why_choose_us.global_access_desc'),
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Trophy,
      title: t('why_choose_us.certificates'),
      description: t('why_choose_us.certificates_desc'),
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black/20 to-transparent">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            {t('why_choose_us.title')} <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">{t('why_choose_us.title_highlight')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('why_choose_us.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect rounded-2xl p-8 text-center group cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center group-hover:shadow-2xl transition-shadow duration-300`}
              >
                <feature.icon className="w-8 h-8 text-white" />
              </motion.div>
              
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 glass-effect rounded-2xl p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-white mb-2"
              >
                50K+
              </motion.div>
              <p className="text-gray-300">{t('why_choose_us.active_students')}</p>
            </div>
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-white mb-2"
              >
                200+
              </motion.div>
              <p className="text-gray-300">{t('why_choose_us.expert_courses')}</p>
            </div>
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-white mb-2"
              >
                98%
              </motion.div>
              <p className="text-gray-300">{t('why_choose_us.success_rate')}</p>
            </div>
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-white mb-2"
              >
                24/7
              </motion.div>
              <p className="text-gray-300">{t('why_choose_us.support_available')}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;