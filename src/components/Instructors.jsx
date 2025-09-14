import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useTranslation } from 'react-i18next';

const Instructors = () => {
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleInstructorClick = (instructorName) => {
    toast({
      title: t('toast.not_implemented')
    });
  };

  const instructors = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'Full Stack Developer',
      company: 'Google',
      rating: 4.9,
      students: 15420,
      courses: 8,
      experience: '10+ years',
      specialties: ['React', 'Node.js', 'MongoDB'],
      bio: 'Former Google engineer with expertise in modern web technologies',
      image: 'Professional female software engineer working at a modern tech company'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      title: 'Data Scientist',
      company: 'Microsoft',
      rating: 4.8,
      students: 12350,
      courses: 6,
      experience: '12+ years',
      specialties: ['Python', 'Machine Learning', 'AI'],
      bio: 'PhD in Computer Science, leading AI research at Microsoft',
      image: 'Asian male data scientist analyzing complex data visualizations'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      title: 'Marketing Director',
      company: 'Meta',
      rating: 4.7,
      students: 18750,
      courses: 5,
      experience: '8+ years',
      specialties: ['SEO', 'Social Media', 'Analytics'],
      bio: 'Digital marketing expert who scaled startups to millions in revenue',
      image: 'Hispanic female marketing professional presenting campaign results'
    },
    {
      id: 4,
      name: 'Alex Thompson',
      title: 'UX Design Lead',
      company: 'Apple',
      rating: 4.9,
      students: 9840,
      courses: 7,
      experience: '9+ years',
      specialties: ['Figma', 'User Research', 'Prototyping'],
      bio: 'Award-winning designer who shaped user experiences at Apple',
      image: 'Creative male UX designer sketching interface designs on tablet'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-transparent to-black/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            {t('instructors.title')} <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">{t('instructors.title_highlight')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('instructors.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {instructors.map((instructor, index) => (
            <motion.div
              key={instructor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass-effect rounded-2xl p-8 group cursor-pointer"
              onClick={() => handleInstructorClick(instructor.name)}
            >
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                <div className="relative">
                  <img 
                    alt={instructor.image}
                    className="w-24 h-24 rounded-full object-cover border-4 border-gradient-to-r from-purple-400 to-blue-400"
                   src="https://images.unsplash.com/photo-1635251595512-dc52146d5ae8" />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                    {instructor.name}
                  </h3>
                  <p className="text-purple-300 font-medium mb-1">{instructor.title}</p>
                  <p className="text-gray-400 text-sm mb-3">{instructor.company} • {instructor.experience}</p>
                  
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                    {instructor.bio}
                  </p>

                  <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                    {instructor.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-300/30 rounded-full text-xs text-purple-200"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-center md:justify-start space-x-6 text-sm text-gray-400 mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-white font-medium">{instructor.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{instructor.students.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Award className="w-4 h-4" />
                      <span>{instructor.courses} {t('instructors.courses')}</span>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleInstructorClick(instructor.name);
                    }}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                  >
                    {t('instructors.view_profile')}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            onClick={() => handleInstructorClick('View All Instructors')}
            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 px-8 py-4"
          >
            {t('instructors.view_all')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Instructors;