import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Star, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useTranslation } from 'react-i18next';

const FeaturedCourses = () => {
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleCourseClick = (courseName) => {
    toast({
      title: t('toast.not_implemented')
    });
  };

  const courses = [
    {
      id: 1,
      title: 'Abalone Cultivation Techniques',
      instructor: 'Dr. Emily Watson',
      price: '$89',
      originalPrice: '$169',
      rating: 4.7,
      students: 1500,
      duration: '8 weeks',
      level: 'Intermediate',
      description: 'Learn the secrets to sustainable abalone farming and harvesting.',
      image: 'Fresh abalone on a bed of ice with lemon'
    },
    {
      id: 2,
      title: 'Clams Harvesting and Preparation',
      instructor: 'Chef John Doe',
      price: '$69',
      originalPrice: '$129',
      rating: 4.6,
      students: 2100,
      duration: '6 weeks',
      level: 'Beginner',
      description: 'A comprehensive guide to finding, cleaning, and cooking delicious clams.',
      image: 'Assortment of fresh clams in a bowl'
    },
    {
      id: 3,
      title: 'Crab Trapping & Cooking Masterclass',
      instructor: 'Captain Mike',
      price: '$109',
      originalPrice: '$209',
      rating: 4.9,
      students: 1850,
      duration: '10 weeks',
      level: 'Beginner to Advanced',
      description: 'From setting traps to preparing gourmet crab dishes, master it all.',
      image: 'Cooked Dungeness crab on a platter with melted butter'
    },
    {
      id: 4,
      title: 'Sustainable Fish Farming',
      instructor: 'Dr. Anya Sharma',
      price: '$119',
      originalPrice: '$229',
      rating: 4.8,
      students: 1300,
      duration: '12 weeks',
      level: 'Advanced',
      description: 'Explore eco-friendly aquaculture practices for various fish species.',
      image: 'Tilapia fish swimming in a freshwater aquaculture pond'
    },
    {
      id: 5,
      title: 'Lobster Fishing & Culinary Arts',
      instructor: 'Chef Gordon Blue',
      price: '$139',
      originalPrice: '$259',
      rating: 4.9,
      students: 1600,
      duration: '10 weeks',
      level: 'Intermediate',
      description: 'Dive into the world of lobster with expert fishing and cooking techniques.',
      image: 'Freshly caught lobster being prepared for cooking'
    },
    {
      id: 6,
      title: 'Oyster Shucking & Pairing Workshop',
      instructor: 'Sommelier Lisa Green',
      price: '$79',
      originalPrice: '$149',
      rating: 4.7,
      students: 2300,
      duration: '5 weeks',
      level: 'Beginner',
      description: 'Become an oyster expert, learning shucking, tasting, and wine pairings.',
      image: 'Variety of fresh oysters on a bed of ice with lemon and sauce'
    },
    {
      id: 7,
      title: 'Shrimp Farming and Best Practices',
      instructor: 'Prof. David Lee',
      price: '$99',
      originalPrice: '$189',
      rating: 4.8,
      students: 1750,
      duration: '9 weeks',
      level: 'Intermediate',
      description: 'Master efficient and sustainable methods for shrimp aquaculture.',
      image: 'Vibrant shrimp swimming in a commercial aquaculture tank'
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
            {t('featured_courses.title')} <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">{t('featured_courses.title_highlight')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('featured_courses.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass-effect rounded-2xl overflow-hidden group cursor-pointer"
              onClick={() => handleCourseClick(course.title)}
            >
              <div className="relative overflow-hidden">
                <img 
                  alt={course.image}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                 src="https://images.unsplash.com/photo-1635251595512-dc52146d5ae8" />
                <div className="absolute top-4 left-4">
                  <span className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {course.level}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
                    50% {t('featured_courses.off')}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-white font-medium">{course.rating}</span>
                    <span className="text-gray-400">({course.students})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-white">{course.price}</span>
                    <span className="text-gray-400 line-through">{course.originalPrice}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                  {course.title}
                </h3>
                
                <p className="text-gray-300 mb-4 line-clamp-2">
                  {course.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{course.students}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-300">{t('featured_courses.by')} {course.instructor}</span>
                  <Button
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCourseClick(course.title);
                    }}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                  >
                    <BookOpen className="w-4 h-4 mr-2" />
                    {t('featured_courses.enroll_now')}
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
            onClick={() => handleCourseClick('View All Courses')}
            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 px-8 py-4"
          >
            {t('featured_courses.view_all')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCourses;