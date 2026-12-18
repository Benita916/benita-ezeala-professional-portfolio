import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

const FOOTER_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'ai-solutions', label: 'AI Solutions' },
  { id: 'ben-hr', label: 'BEN HR Chatbot' },
  { id: 'analytics', label: 'Business Analytics & Power BI' },
  { id: 'forge-dashboard', label: 'Forge Oil & Gas Dashboard' },
  { id: 'attrition-simulator', label: 'HR Attrition Simulator' },
  { id: 'web-development', label: 'Web Design & Development' },
  { id: 'video-portfolio', label: 'Video Portfolio' },
  { id: 'compliance', label: 'Regulatory Compliance' },
  { id: 'corporate-finance', label: 'Corporate Finance' },
  { id: 'services', label: 'Professional Services' },
  { id: 'credentials', label: 'Credentials & CV' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#070F1F] text-[#CBD5E1] border-t border-[#162747]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#162747]">
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="font-display text-2xl font-semibold text-[#FAFAF8] tracking-tight"
            >
              {PORTFOLIO_CONFIG.fullName}
            </a>
            <p className="text-sm text-[#DFC48D] font-medium mt-2">
              {PORTFOLIO_CONFIG.brandStatement}
            </p>
            <p className="text-xs text-[#94A3B8] leading-relaxed mt-3 max-w-md">
              {PORTFOLIO_CONFIG.positioningLine}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <a
                href={PORTFOLIO_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DFC48D] hover:text-[#FAFAF8] transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-[#4A5568]">·</span>
              <a
                href={PORTFOLIO_CONFIG.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DFC48D] hover:text-[#FAFAF8] transition-colors"
              >
                Fiverr
              </a>
              <span aria-hidden="true" className="text-[#4A5568]">·</span>
              <a
                href={`mailto:${PORTFOLIO_CONFIG.contactEmail}`}
                className="text-[#DFC48D] hover:text-[#FAFAF8] transition-colors"
              >
                {PORTFOLIO_CONFIG.contactEmail}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#FAFAF8] mb-3">
              Portfolio Directory
            </p>
            <nav
              aria-label="Footer portfolio navigation"
              className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2 text-xs"
            >
              {FOOTER_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="text-[#94A3B8] hover:text-[#DFC48D] transition-colors"
                >
                  {sec.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#7B8BA6]">
          <p>&copy; {year} {PORTFOLIO_CONFIG.fullName}. All rights reserved.</p>
          <p>
            PhD Corporate Finance · ACIB · CAMS · Business Analytics &amp; Applied AI
          </p>
        </div>
      </div>
    </footer>
  );
}
