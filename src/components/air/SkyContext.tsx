'use client';

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import '@/app/(main)/air-home.css';
import type { SkyMode } from './types';
import AirSkyCanvas from './AirSkyCanvas';
import AirOpticalLayer from './AirOpticalLayer';
import AirScrollProgress from './AirScrollProgress';
import AirNavbar from './AirNavbar';
import AirTimeSwitcher from './AirTimeSwitcher';
import AirAnnouncementBar from './AirAnnouncementBar';
import AirFooter from './AirFooter';
import LiquidSkyTransition, { type SkyTransitionState } from './LiquidSkyTransition';

const STORAGE_KEY = 'pranay-sky-mode';
const SKY_EVENT = 'pranay-sky-change';
const VALID_MODES: SkyMode[] = ['night', 'sunrise', 'day', 'sunset'];

function readSkyMode(): SkyMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as SkyMode | null;
    if (saved && VALID_MODES.includes(saved)) return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return 'night';
}

function subscribeSkyMode(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(SKY_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(SKY_EVENT, callback);
  };
}

interface SkyContextValue {
  skyMode: SkyMode;
  setSkyMode: (mode: SkyMode, pointerY?: number) => void;
  transition: SkyTransitionState | null;
  clearTransition: (id: number) => void;
}

const SkyContext = createContext<SkyContextValue>({
  skyMode: 'night',
  setSkyMode: () => {},
  transition: null,
  clearTransition: () => {},
});

export function SkyProvider({ children }: { children: ReactNode }) {
  const skyMode = useSyncExternalStore<SkyMode>(
    subscribeSkyMode,
    readSkyMode,
    () => 'night',
  );
  const [transition, setTransition] = useState<SkyTransitionState | null>(null);
  const transitionIdRef = useRef(0);

  const setSkyMode = useCallback((mode: SkyMode, pointerY = 0.5) => {
    const prev = readSkyMode();
    if (prev !== mode) {
      transitionIdRef.current += 1;
      setTransition({
        id: transitionIdRef.current,
        from: prev,
        to: mode,
        pointerY,
      });
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage access restrictions
    }
    window.dispatchEvent(new Event(SKY_EVENT));
  }, []);

  const clearTransition = useCallback((id: number) => {
    setTransition((curr) => (curr && curr.id === id ? null : curr));
  }, []);

  return (
    <SkyContext.Provider value={{ skyMode, setSkyMode, transition, clearTransition }}>
      {children}
    </SkyContext.Provider>
  );
}

export function useSky() {
  return useContext(SkyContext);
}

interface AirPageShellProps {
  children: ReactNode;
  showAnnouncement?: boolean;
}

export function AirPageShell({ children, showAnnouncement = false }: AirPageShellProps) {
  const { skyMode, setSkyMode, transition, clearTransition } = useSky();

  return (
    <div className="air-home" data-sky={skyMode}>
      <a href="#main-content" className="air-skip-link">
        Skip to main content
      </a>
      <AirSkyCanvas skyMode={skyMode} />
      <LiquidSkyTransition transition={transition} onComplete={clearTransition} />
      <AirOpticalLayer skyMode={skyMode} />
      <AirScrollProgress />
      <AirNavbar />
      <AirTimeSwitcher skyMode={skyMode} onChange={setSkyMode} />
      {showAnnouncement && <AirAnnouncementBar />}

      <main id="main-content" tabIndex={-1} style={{ position: 'relative', zIndex: 10 }}>
        {children}
      </main>
      <div style={{ position: 'relative', zIndex: 10 }}>
        <AirFooter skyMode={skyMode} />
      </div>
    </div>
  );
}
