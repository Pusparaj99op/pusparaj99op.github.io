'use client';

import { AirPageShell } from '@/components/air/SkyContext';
import AnimatedContent from '@/components/air/AnimatedContent';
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
      <AnimatedContent distance={48} duration={0.75} blur={3} threshold={0.08}>
        <AirPillars />
      </AnimatedContent>
      <AnimatedContent distance={40} duration={0.7} threshold={0.08}>
        <AirMarquee />
      </AnimatedContent>
      <AnimatedContent distance={56} duration={0.8} blur={3} threshold={0.08}>
        <AirShowcase />
      </AnimatedContent>
      <AnimatedContent distance={48} duration={0.75} threshold={0.08}>
        <AirSupersizeStatement />
      </AnimatedContent>
      <AnimatedContent distance={48} duration={0.8} threshold={0.06}>
        <AirProjectsBento />
      </AnimatedContent>
      <AnimatedContent distance={56} duration={0.8} blur={3} threshold={0.08}>
        <AirVenturesBanner />
      </AnimatedContent>
      <AnimatedContent distance={56} duration={0.8} blur={3} threshold={0.08}>
        <AirTechStack />
      </AnimatedContent>
      <AnimatedContent distance={48} duration={0.8} threshold={0.08}>
        <AirStoryTriptych />
      </AnimatedContent>
      <AnimatedContent distance={56} duration={0.8} blur={3} threshold={0.08}>
        <AirContactForm />
      </AnimatedContent>
    </AirPageShell>
  );
}
