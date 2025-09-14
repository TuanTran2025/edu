import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedCourses from '@/components/FeaturedCourses';
import WhyChooseUs from '@/components/WhyChooseUs';
import Instructors from '@/components/Instructors';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

function App() {
  const { i18n } = useTranslation();

  return (
    <>
      <Helmet
        htmlAttributes={{
          lang: i18n.language,
        }}
      >
        <title>EduMaster - Premium Online Training Platform</title>
        <meta name="description" content="Transform your career with our expert-led online courses. Learn from industry professionals and gain practical skills in technology, business, and creative fields." />
      </Helmet>
      
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <FeaturedCourses />
          <WhyChooseUs />
          <Instructors />
          <Testimonials />
          <Newsletter />
        </main>
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;