import { useCallback, useMemo, useState } from 'react';
import type { AtlasView, RegionFilter } from './types/atlas';
import { ALL_COMMUNITIES } from './data/communities';
import { GLOBAL_TIMELINE_EVENTS } from './data/figuresAndTimeline';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { GlobeExplorerView } from './components/GlobeExplorerView';
import { ContinentsView } from './components/ContinentsView';
import { CommunityProfileView } from './components/CommunityProfileView';
import { TimelineView } from './components/TimelineView';
import { ThemesView } from './components/ThemesView';
import { EditorialModal, type ActiveModalPayload } from './components/EditorialModal';
import { Footer } from './components/Footer';

function getInitialView(): AtlasView {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return 'globe';
    const v = params.get('view') as AtlasView | null;
    if (
      v &&
      ['home', 'globe', 'continents', 'profile', 'timeline', 'themes'].includes(v)
    ) {
      return v;
    }
  }
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<AtlasView>(getInitialView);
  const [selectedRegion, setSelectedRegion] = useState<RegionFilter>('all');
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | null>('munda');
  const [modal, setModal] = useState<ActiveModalPayload>(null);
  const [readingProgress, setReadingProgress] = useState(0);

  const activeCommunity = useMemo(
    () =>
      ALL_COMMUNITIES.find((c) => c.id === selectedCommunityId) ?? ALL_COMMUNITIES[0],
    [selectedCommunityId]
  );

  const navigateTo = useCallback((view: AtlasView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openCommunityProfile = useCallback((communityId: string) => {
    setSelectedCommunityId(communityId);
    setActiveView('profile');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const exploreRegionOnGlobe = useCallback((region: RegionFilter) => {
    setSelectedRegion(region);
    setActiveView('globe');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFEEC] text-[#222222]">
      <Navbar
        activeView={activeView}
        readingProgress={readingProgress}
        onNavigate={navigateTo}
      />

      <main data-state={activeView}>
        {activeView === 'home' && (
          <HomeView
            communities={ALL_COMMUNITIES}
            onNavigate={navigateTo}
            onSelectCommunityFromGlobe={openCommunityProfile}
          />
        )}

        {activeView === 'globe' && (
          <GlobeExplorerView
            communities={ALL_COMMUNITIES}
            selectedRegion={selectedRegion}
            selectedCommunityId={selectedCommunityId}
            onChangeRegion={setSelectedRegion}
            onSelectCommunity={setSelectedCommunityId}
            onOpenProfile={openCommunityProfile}
          />
        )}

        {activeView === 'continents' && (
          <ContinentsView
            communities={ALL_COMMUNITIES}
            onExploreRegion={exploreRegionOnGlobe}
            onOpenProfile={openCommunityProfile}
          />
        )}

        {activeView === 'profile' && (
          <CommunityProfileView
            community={activeCommunity}
            allCommunities={ALL_COMMUNITIES}
            onBackToGlobe={() => navigateTo('globe')}
            onOpenProfile={openCommunityProfile}
            onInspectArtefact={(artefact) => setModal({ kind: 'artefact', artefact })}
            onReadingProgressChange={setReadingProgress}
          />
        )}

        {activeView === 'timeline' && (
          <TimelineView
            events={GLOBAL_TIMELINE_EVENTS}
            communities={ALL_COMMUNITIES}
            onOpenCommunity={openCommunityProfile}
          />
        )}

        {activeView === 'themes' && (
          <ThemesView
            communities={ALL_COMMUNITIES}
            onOpenProfile={openCommunityProfile}
          />
        )}
      </main>

      {activeView !== 'globe' && (
        <Footer
          onNavigate={navigateTo}
          onOpenDoc={(docKey) => setModal({ kind: 'doc', docKey })}
        />
      )}

      <EditorialModal
        modal={modal}
        onClose={() => setModal(null)}
      />
    </div>
  );
}
