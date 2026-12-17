import { useCallback, useEffect, useState } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ServicesIndexSection } from '../components/sections/ServicesIndexSection';
import { RebatesSection } from '../components/sections/RebatesSection';
import { WorkAndPartnersSection } from '../components/sections/WorkAndPartnersSection';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { TeamSection } from '../components/sections/TeamSection';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { BookOnlineSection } from '../components/sections/BookOnlineSection';
import type { ServiceRequest } from '../components/sections/QuoteEnquiryForm';

export function HomePage() {
  // Nothing is pre-selected; each "Request Quote for …" / "Book Now" click adds its service to the form.
  const [serviceRequest, setServiceRequest] = useState<ServiceRequest | null>(null);
  const requestService = useCallback((title: string) => {
    setServiceRequest((prev) => ({ title, id: (prev?.id ?? 0) + 1 }));
  }, []);

  useEffect(() => {
    document.title = 'ACAS Green Energy Technology | Electrical & Renewable Energy Victoria';
  }, []);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesIndexSection onSelectQuoteService={requestService} />
      <RebatesSection />
      <WorkAndPartnersSection />
      <WhyChooseUsSection />
      <TeamSection />
      <ReviewsSection />
      <BookOnlineSection
        serviceRequest={serviceRequest}
        onSelectService={requestService}
      />
    </>
  );
}
