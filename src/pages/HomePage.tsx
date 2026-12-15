import { useEffect, useState } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { HeritageAndRebatesSection } from '../components/sections/HeritageAndRebatesSection';
import { ServicesIndexSection } from '../components/sections/ServicesIndexSection';
import { WorkAndPartnersSection } from '../components/sections/WorkAndPartnersSection';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { TeamSection } from '../components/sections/TeamSection';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { BookOnlineSection } from '../components/sections/BookOnlineSection';

export function HomePage() {
  const [selectedService, setSelectedService] = useState('Solar and Battery');

  useEffect(() => {
    document.title = 'ACAS Green Energy Technology | Electrical & Renewable Energy Victoria';
  }, []);

  return (
    <>
      <HeroSection />
      <HeritageAndRebatesSection />
      <ServicesIndexSection onSelectQuoteService={setSelectedService} />
      <WorkAndPartnersSection />
      <WhyChooseUsSection />
      <TeamSection />
      <ReviewsSection />
      <BookOnlineSection
        selectedService={selectedService}
        onSelectService={setSelectedService}
      />
    </>
  );
}
