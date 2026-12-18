import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

const PRIMARY_NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'ai-solutions', label: 'AI Solutions' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'video-portfolio', label: 'Video Portfolio' },
  { id: 'compliance', label: 'Compliance' },
  { id: 'services', label: 'Services' },
];

const MOBILE_ALL_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'ai-solutions', label: 'AI Solutions & Automation' },
  { id: 'ben-hr', label: 'BEN HR AI Chatbot' },
  { id: 'analytics', label: 'Business Analytics & Power BI' },
  { id: 'forge-dashboard', label: 'Forge Oil & Gas Dashboard' },
  { id: 'attrition-simulator', label: 'HR Attrition What-If Simulator' },
  { id: 'video-portfolio', label: 'Video Portfolio & AI Media' },
  { id: 'compliance', label: 'Regulatory Compliance & Education' },
  { id: 'corporate-finance', label: 'Corporate Finance' },
  { id: 'services', label: 'Professional Services' },
  { id: 'credentials', label: 'Education & Credentials' },
  { id: 'contact', label: 'Contact & Engagement' },
];

export default function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAFAF8]/95 backdrop-blur-md border-b border-[#E4DFD4]'
          : 'bg-[#FAFAF8] border-b border-[#ECE8DF]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#0B162C] whitespace-nowrap shrink-0 hover:text-[#1D3560] transition-colors"
        >
          Benedicta Nmachi Ezeala
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0B162C] border-[#A98646]'
                    : 'text-[#4A5568] border-transparent hover:text-[#0B162C] hover:border-[#C9A96E]/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-[#FAFAF8] bg-[#0B162C] hover:bg-[#132445] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Let&apos;s Work Together
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0B162C] hover:bg-[#EFECE4] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E4DFD4] bg-[#FAFAF8] shadow-lg max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1">
            {MOBILE_ALL_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#0B162C] text-[#FAFAF8]'
                    : 'text-[#2D3748] hover:bg-[#EFECE4] hover:text-[#0B162C]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
