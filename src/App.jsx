import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { projectsData, siteConfig } from './data';
import { IPadDevice } from './components/ipad/IPadDevice';
import { StatusBar } from './components/ipad/StatusBar';
import { LockScreen } from './components/ipad/LockScreen';
import { HomeScreen } from './components/ipad/HomeScreen';
import { AppWindow } from './components/ipad/AppWindow';
import { AboutApp } from './components/apps/AboutApp';
import { WorkApp } from './components/apps/WorkApp';
import { SkillsApp } from './components/apps/SkillsApp';
import { ContactApp } from './components/apps/ContactApp';

const APPS = [
  { id: 'about', label: 'About Me' },
  { id: 'work', label: 'My Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function App() {
  const [screenAwake, setScreenAwake] = useState(false);
  const [isLocked, setIsLocked] = useState(true);
  const [activeAppId, setActiveAppId] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // Screen powers on shortly after the physical iPad entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setScreenAwake(true), 420);
    return () => clearTimeout(timer);
  }, []);

  const handleUnlock = useCallback(() => {
    setScreenAwake(true);
    setIsLocked(false);
  }, []);

  const handleLock = useCallback(() => {
    setActiveAppId(null);
    setSelectedProjectId(null);
    setIsLocked(true);
  }, []);

  const handlePowerButton = useCallback(() => {
    if (!screenAwake) {
      setScreenAwake(true);
      return;
    }
    if (isLocked) {
      handleUnlock();
    } else {
      handleLock();
    }
  }, [screenAwake, isLocked, handleUnlock, handleLock]);

  const handleOpenApp = useCallback((appId) => {
    if (appId !== 'work') {
      setSelectedProjectId(null);
    }
    setActiveAppId(appId);
  }, []);

  const handleGoHome = useCallback(() => {
    setSelectedProjectId(null);
    setActiveAppId(null);
  }, []);

  const handleOpenProjectFromSkills = useCallback((projectId) => {
    setActiveAppId('work');
    setSelectedProjectId(projectId);
  }, []);

  const activeApp = useMemo(
    () => APPS.find((app) => app.id === activeAppId) || null,
    [activeAppId]
  );

  const selectedProject = useMemo(
    () => projectsData.find((p) => p.id === selectedProjectId) || null,
    [selectedProjectId]
  );

  const handleWindowBack = useCallback(() => {
    if (activeAppId === 'work' && selectedProjectId) {
      setSelectedProjectId(null);
      return;
    }
    handleGoHome();
  }, [activeAppId, selectedProjectId, handleGoHome]);

  // Escape key returns to previous view inside iPad
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== 'Escape' || isLocked || !activeAppId) return;
      // Modals inside Skills or ProjectDetail handle their own Escape first
      if (document.querySelector('[role="dialog"]')) return;
      handleWindowBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLocked, activeAppId, handleWindowBack]);

  const windowTitle =
    activeAppId === 'work' && selectedProject
      ? selectedProject.title
      : activeApp?.label || '';

  const windowBackLabel =
    activeAppId === 'work' && selectedProject ? 'All Projects' : 'Home';

  return (
    <main className="w-full h-[100dvh] overflow-hidden">
      <IPadDevice
        screenAwake={screenAwake}
        isLocked={isLocked}
        onPowerButton={handlePowerButton}
      >
        {/* User's Full-Bleed Home Screen Wallpaper (never distorted) */}
        <img
          src={siteConfig.wallpaper.src}
          alt={siteConfig.wallpaper.alt}
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        />

        {/* Top iPadOS Status Bar */}
        <StatusBar
          isLocked={isLocked}
          onLock={handleLock}
          darkSurface={Boolean(activeAppId && !isLocked)}
        />

        {/* Interactive Display Area */}
        <div className="relative flex-1 flex flex-col overflow-hidden">
          <AnimatePresence mode="wait">
            {isLocked ? (
              <LockScreen key="lock" onUnlock={handleUnlock} />
            ) : (
              <HomeScreen
                key="home"
                apps={APPS}
                activeAppId={activeAppId}
                onOpenApp={handleOpenApp}
              />
            )}
          </AnimatePresence>

          {/* Active Application Window */}
          <AnimatePresence>
            {!isLocked && activeApp && (
              <AppWindow
                key={activeApp.id}
                title={windowTitle}
                backLabel={windowBackLabel}
                onBack={handleWindowBack}
                onHome={handleGoHome}
              >
                {activeApp.id === 'about' && <AboutApp />}
                {activeApp.id === 'work' && (
                  <WorkApp
                    selectedProjectId={selectedProjectId}
                    onSelectProject={setSelectedProjectId}
                  />
                )}
                {activeApp.id === 'skills' && (
                  <SkillsApp onOpenProject={handleOpenProjectFromSkills} />
                )}
                {activeApp.id === 'contact' && <ContactApp />}
              </AppWindow>
            )}
          </AnimatePresence>
        </div>
      </IPadDevice>
    </main>
  );
}
