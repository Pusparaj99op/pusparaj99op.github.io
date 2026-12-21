'use client';

import { AirPageShell } from '@/components/air/SkyContext';
import AirHero from '@/components/air/AirHero';
import AirPillars from '@/components/air/AirPillars';
import AirMarquee from '@/components/air/AirMarquee';
import AirShowcase from '@/components/air/AirShowcase';
import AirSupersizeStatement from '@/components/air/AirSupersizeStatement';
import AirProjectsBento from '@/components/air/AirProjectsBento';
import AirVenturesBanner from '@/components/air/AirVenturesBanner';
import AirTechStack from '@/components/air/AirTechStack';
import AirStoryTriptych from '@/components/air/AirStoryTriptych';
import AirContactForm from '@/components/air/AirContactForm';

export default function Home() {
  return (
    <AirPageShell showAnnouncement>
      <AirHero />
      <AirPillars />
      <AirMarquee />
      <AirShowcase />
      <AirSupersizeStatement />
      <AirProjectsBento />
      <AirVenturesBanner />
      <AirTechStack />
      <AirStoryTriptych />
      <AirContactForm />
    </AirPageShell>
  );
}
