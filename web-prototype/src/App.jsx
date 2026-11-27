import React, { useState } from 'react';
import { PhoneMockup } from './components/PhoneMockup';
import { ControlPanel } from './components/ControlPanel';
import { SplashScreenView } from './views/SplashScreenView';
import { OnboardingView } from './views/OnboardingView';
import { HomeRouteView } from './views/HomeRouteView';
import { TranslatorHUDView } from './views/TranslatorHUDView';
import { GamesHubView } from './views/GamesHubView';
import { ProfileStatsView } from './views/ProfileStatsView';
import { AndroidWidgetsView } from './views/AndroidWidgetsView';
import { DESIGN_TOKENS } from './data/designTokens';
import confetti from 'canvas-confetti';

export function App() {
  // Tokens oficiales únicos: Variación A (Pastel Serenity)
  const tokens = DESIGN_TOKENS;

  // Estado de la Vista activa:
  // 'splash' | 'onboarding' | 'home' | 'translator' | 'games' | 'profile' | 'widgets'
  const [currentView, setCurrentView] = useState('home');

  // Estados de Simulación
  const [splashRevealKey, setSplashRevealKey] = useState(0);
  const [detectedSign, setDetectedSign] = useState(null);
  const [streak, setStreak] = useState(7);
  const [activeNodeId, setActiveNodeId] = useState(4);
  const [animateBarsKey, setAnimateBarsKey] = useState(0);
  const [unlockAchievementKey, setUnlockAchievementKey] = useState(0);

  // Handlers de Simulación
  const handleTriggerSplashReveal = () => {
    setCurrentView('splash');
    setSplashRevealKey((prev) => prev + 1);
  };

  const handleTriggerSignDetection = () => {
    setCurrentView('translator');
    setDetectedSign('HOLA');
    setTimeout(() => {
      setDetectedSign(null);
    }, 4500);
  };

  const handleTriggerCompleteNode = () => {
    setCurrentView('home');
    setStreak((prev) => prev + 1);
    confetti({
      particleCount: 60,
      spread: 80,
      origin: { y: 0.4 }
    });
  };

  const handleTriggerAnimateBars = () => {
    setCurrentView('profile');
    setAnimateBarsKey((prev) => prev + 1);
  };

  const handleTriggerUnlockAchievement = () => {
    setCurrentView('profile');
    setUnlockAchievementKey((prev) => prev + 1);
  };

  const handleTriggerWidgetTouch = () => {
    setCurrentView('widgets');
    setTimeout(() => {
      // Simula el toque en el botón del widget abriendo la cámara
      setCurrentView('translator');
      setDetectedSign('G');
      setTimeout(() => setDetectedSign(null), 3500);
    }, 1200);
  };

  const handleResetState = () => {
    setCurrentView('home');
    setSplashRevealKey((prev) => prev + 1);
    setDetectedSign(null);
    setStreak(7);
    setActiveNodeId(4);
    setAnimateBarsKey(0);
    setUnlockAchievementKey(0);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 lg:p-8">
      
      {/* Barra de Título Superior */}
      <header className="w-full max-w-6xl mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start space-x-2.5">
            <span className="text-2xl">🐾</span>
            <h1 className="text-2xl font-black tracking-tight text-white">
              Traductor LSV &bull; <span className="text-purple-400">Pastel Serenity (Ahead UI)</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400">
            Sistema de diseño oficial 100% unificado, estética zen, tarjetas sin bordes duros y microinteracciones spring.
          </p>
        </div>

        {/* Badge de Variación A activa */}
        <div className="flex items-center space-x-2 bg-purple-950/60 border border-purple-500/30 px-3.5 py-1.5 rounded-full shadow-inner">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-xs font-black text-purple-200">Variación A: Pastel Serenity</span>
        </div>
      </header>

      {/* Grid Principal: Mockup Móvil + Panel de Control */}
      <main className="w-full max-w-6xl flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8">
        
        {/* Mockup de Teléfono Móvil */}
        <div className="flex-shrink-0">
          <PhoneMockup theme={{ tokens: tokens.colors }}>
            {currentView === 'splash' && (
              <SplashScreenView
                theme={{ id: 'A', tokens: tokens.colors }}
                onNavigateToOnboarding={() => setCurrentView('onboarding')}
                triggerRevealKey={splashRevealKey}
              />
            )}

            {currentView === 'onboarding' && (
              <OnboardingView
                theme={{ id: 'A', tokens: tokens.colors }}
                onNavigateToHome={() => setCurrentView('home')}
              />
            )}

            {currentView === 'home' && (
              <HomeRouteView
                tokens={tokens.colors}
                streak={streak}
                onNavigateToTranslator={() => setCurrentView('translator')}
                onNavigateToGames={() => setCurrentView('games')}
                onNavigateToProfile={() => setCurrentView('profile')}
                onNodeClick={(id) => {
                  if (id === 4) {
                    setCurrentView('translator');
                  }
                }}
                activeNodeId={activeNodeId}
              />
            )}

            {currentView === 'translator' && (
              <TranslatorHUDView
                theme={{ id: 'A', tokens: tokens.colors }}
                onBackToHome={() => setCurrentView('home')}
                detectedSign={detectedSign}
                onTriggerSign={(s) => setDetectedSign(s)}
              />
            )}

            {currentView === 'games' && (
              <GamesHubView
                tokens={tokens.colors}
                onNavigateToHome={() => setCurrentView('home')}
                onNavigateToTranslator={() => setCurrentView('translator')}
                onNavigateToProfile={() => setCurrentView('profile')}
                streak={streak}
              />
            )}

            {currentView === 'profile' && (
              <ProfileStatsView
                tokens={tokens.colors}
                onNavigateToHome={() => setCurrentView('home')}
                onNavigateToTranslator={() => setCurrentView('translator')}
                onNavigateToGames={() => setCurrentView('games')}
                streak={streak}
                animateBarsKey={animateBarsKey}
                unlockAchievementKey={unlockAchievementKey}
              />
            )}

            {currentView === 'widgets' && (
              <AndroidWidgetsView
                tokens={tokens.colors}
                streak={streak}
                onOpenTranslatorFromWidget={() => {
                  setCurrentView('translator');
                  setDetectedSign('G');
                  setTimeout(() => setDetectedSign(null), 3000);
                }}
              />
            )}
          </PhoneMockup>
        </div>

        {/* Panel de Control Lateral */}
        <ControlPanel
          currentView={currentView}
          onViewChange={(view) => setCurrentView(view)}
          onTriggerSplashReveal={handleTriggerSplashReveal}
          onTriggerSignDetection={handleTriggerSignDetection}
          onTriggerCompleteNode={handleTriggerCompleteNode}
          onTriggerAnimateBars={handleTriggerAnimateBars}
          onTriggerUnlockAchievement={handleTriggerUnlockAchievement}
          onTriggerWidgetTouch={handleTriggerWidgetTouch}
          onResetState={handleResetState}
          streak={streak}
        />

      </main>

      {/* Pie de página */}
      <footer className="mt-8 text-xs text-slate-500 font-medium text-center">
        Diseñado bajo Apple HIG y Material 3 para la Escuela Dr. Rafael Vega Sánchez &bull; Lengua de Señas Venezolana
      </footer>

    </div>
  );
}

export default App;
