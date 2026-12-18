import { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import AiSolutionsSection from './components/AiSolutionsSection';
import BusinessAnalyticsSection from './components/BusinessAnalyticsSection';
import HrAttritionSimulator from './components/HrAttritionSimulator';
import VideoPortfolioSection from './components/VideoPortfolioSection';
import ComplianceAndFinanceSection from './components/ComplianceAndFinanceSection';
import ServicesAndCredentialsSection from './components/ServicesAndCredentialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';
import { INITIAL_VIDEO_PROJECTS, VideoProject } from './data/videos';

const CUSTOM_VIDEOS_STORAGE_KEY = 'benita_portfolio_custom_videos_v1';

const NAV_SECTION_MAP: Record<string, string> = {
  home: 'home',
  about: 'about',
  'ai-solutions': 'ai-solutions',
  'ben-hr': 'ai-solutions',
  analytics: 'analytics',
  'forge-dashboard': 'analytics',
  'attrition-simulator': 'analytics',
  'digital-creativity': 'video-portfolio',
  'web-development': 'video-portfolio',
  'video-portfolio': 'video-portfolio',
  compliance: 'compliance',
  'corporate-finance': 'compliance',
  services: 'services',
  credentials: 'services',
  contact: 'contact',
};

export default function App() {
  const [videos, setVideos] = useState<VideoProject[]>(() => {
    try {
      const saved = window.localStorage.getItem(CUSTOM_VIDEOS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as VideoProject[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          const existingIds = new Set(INITIAL_VIDEO_PROJECTS.map((v) => v.videoId));
          const uniqueCustom = parsed.filter(
            (v) => v && v.videoId && !existingIds.has(v.videoId)
          );
          return [...INITIAL_VIDEO_PROJECTS, ...uniqueCustom];
        }
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
    return INITIAL_VIDEO_PROJECTS;
  });

  const [activeVideo, setActiveVideo] = useState<VideoProject | null>(null);
  const [activeNavSection, setActiveNavSection] = useState<string>('home');
  const [preselectedService, setPreselectedService] = useState<string>('');

  // Observe visible sections for active nav indicator
  useEffect(() => {
    const sectionIds = Object.keys(NAV_SECTION_MAP);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          const mapped = NAV_SECTION_MAP[id];
          if (mapped) {
            setActiveNavSection(mapped);
          }
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleAddVideo = (newVideo: VideoProject) => {
    setVideos((prev) => {
      const updated = [...prev, newVideo];
      try {
        const customOnly = updated.filter(
          (v) => !INITIAL_VIDEO_PROJECTS.some((init) => init.id === v.id)
        );
        window.localStorage.setItem(
          CUSTOM_VIDEOS_STORAGE_KEY,
          JSON.stringify(customOnly)
        );
      } catch {
        // Ignore storage write errors
      }
      return updated;
    });
  };

  const handleEnquireService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const featuredVideos = useMemo(() => {
    const flagged = videos.filter((v) => v.featured);
    return flagged.length >= 3 ? flagged : videos.slice(0, 3);
  }, [videos]);

  const educationalVideos = useMemo(
    () => videos.filter((v) => v.category === 'educational-tutorials'),
    [videos]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#181E29]">
      {/* Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B162C] focus:text-[#FAFAF8] focus:rounded-md focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeNavSection} />

      <main id="main-content" className="flex-1">
        <HeroSection
          featuredVideos={featuredVideos}
          onSelectVideo={setActiveVideo}
        />

        <AboutSection />

        <AiSolutionsSection />

        <BusinessAnalyticsSection />

        <HrAttritionSimulator />

        <VideoPortfolioSection
          videos={videos}
          onSelectVideo={setActiveVideo}
          onAddVideo={handleAddVideo}
        />

        <ComplianceAndFinanceSection
          educationalVideos={educationalVideos}
          onSelectVideo={setActiveVideo}
        />

        <ServicesAndCredentialsSection
          onEnquireService={handleEnquireService}
        />

        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
