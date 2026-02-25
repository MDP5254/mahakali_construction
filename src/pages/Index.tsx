import { Helmet } from 'react-helmet-async';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { OngoingProjects } from '@/components/OngoingProjects';
import { CompletedProjects } from '@/components/CompletedProjects';
import { Stats } from '@/components/Stats';
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>BuildCraft Pro | Premier Construction Company - Residential, Commercial & Infrastructure</title>
        <meta name="description" content="BuildCraft Pro is a trusted construction company with 25+ years of experience. We specialize in residential, commercial, and infrastructure projects. Get a free quote today!" />
        <meta name="keywords" content="construction company, residential construction, commercial construction, infrastructure, building contractor, renovation" />
        <link rel="canonical" href="https://buildcraftpro.com" />
        
        {/* Open Graph */}
        <meta property="og:title" content="BuildCraft Pro | Premier Construction Company" />
        <meta property="og:description" content="Building Trust. Constructing Excellence. 25+ years of delivering quality construction projects." />
        <meta property="og:type" content="website" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ConstructionBusiness",
            "name": "BuildCraft Pro",
            "description": "Premier construction company specializing in residential, commercial, and infrastructure projects.",
            "foundingDate": "1995",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "123 Construction Avenue",
              "addressLocality": "Metro City",
              "postalCode": "12345"
            },
            "telephone": "+1-555-123-4567",
            "email": "info@buildcraftpro.com"
          })}
        </script>
      </Helmet>
      
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <OngoingProjects />
        <CompletedProjects />
        <Stats />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default Index;
