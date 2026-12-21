'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import './air-home.css';

import type { SkyMode } from '@/components/air/types';
import AirNavbar from '@/components/air/AirNavbar';
import AirTimeSwitcher from '@/components/air/AirTimeSwitcher';
import AirAnnouncementBar from '@/components/air/AirAnnouncementBar';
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
import AirFooter from '@/components/air/AirFooter';

const AirSkyCanvas = dynamic(() => import('@/components/air/AirSkyCanvas'), { ssr: false });

export default function Home() {
  const [skyMode, setSkyMode] = useState<SkyMode>('night');

  return (
    <div className="air-home" data-sky={skyMode}>
      <AirSkyCanvas skyMode={skyMode} />
      <AirNavbar />
      <AirTimeSwitcher skyMode={skyMode} onChange={setSkyMode} />
      <AirAnnouncementBar />

      <main style={{ position: 'relative', zIndex: 10 }}>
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
        <AirFooter />
      </main>
    </div>
  );
}
