import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Testimonials = () => {
  const { t } = useTranslation();

  const testimonials = [
    {
      id: 1,
      name: 'Jessica Martinez',
      role: 'Software Engineer',
      company: 'Netflix',
      rating: 5,
      text: 'EduMaster completely transformed my career. The Full Stack course was incredibly comprehensive and the instructors were always available to help. I landed my dream job at Netflix just 3 months after completing the program!',
      image: 'Happy female software engineer celebrating career success'
    },
    {
      id: 2,
      name: 'David Kim',
      role: 'Data Analyst',
      company: 'Spotify',
      rating: 5,
      text: 'The Data Science course exceeded all my expectations. The hands-on projects and real-world applications made learning engaging and practical. The community support was amazing throughout my journey.',
      image: 'Asian male data analyst working with advanced analytics tools'
    },
    {
      id: 3,
      name: 'Maria Santos',
      role: 'Digital Marketing Manager',
      company: 'Airbnb',
      rating: 5,
      text: 'As someone with no marketing background, I was nervous about starting. But the instructors made everything so clear and actionable. I now manage digital campaigns for Airbnb and love what I do!',
      image: 'Latina marketing manager presenting successful campaign metrics'
    },
    {
      id: 4,
      name: 'James Wilson',
      role: 'UX Designer',
      company: 'Adobe',
      rating: 5,
      text: 'The UI/UX course was a game-changer. The design thinking approach and practical Figma training prepared me perfectly for my role at Adobe. The portfolio projects were exactly what employers wanted to see.',
      image: 'Professional male UX designer showcasing creative portfolio work'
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
            {t('testimonials.title')} <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">{t('testimonials.title_highlight')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('testimonials.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="glass-effect rounded-2xl p-8 relative group"
            >
              <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-40 transition-opacity">
                <Quote className="w-12 h-12 text-purple-400" />
              </div>

              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <blockquote className="text-gray-300 text-lg leading-relaxed mb-6 relative z-10">
                "{testimonial.text}"
              </blockquote>

              <div className="flex items-center space-x-4">
                <img 
                  alt={testimonial.image}
                  className="w-16 h-16 rounded-full object-cover border-2 border-purple-400/50"
                 src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-purple-300 font-medium">{testimonial.role}</p>
                  <p className="text-gray-400 text-sm">{testimonial.company}</p>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 glass-effect rounded-2xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-white mb-2"
              >
                95%
              </motion.div>
              <p className="text-gray-300">{t('testimonials.job_placement')}</p>
              <p className="text-sm text-gray-400 mt-1">{t('testimonials.job_placement_desc')}</p>
            </div>
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-white mb-2"
              >
                $75K
              </motion.div>
              <p className="text-gray-300">{t('testimonials.salary_increase')}</p>
              <p className="text-sm text-gray-400 mt-1">{t('testimonials.salary_increase_desc')}</p>
            </div>
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-white mb-2"
              >
                4.8/5
              </motion.div>
              <p className="text-gray-300">{t('testimonials.student_satisfaction')}</p>
              <p className="text-sm text-gray-400 mt-1">{t('testimonials.student_satisfaction_desc')}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;