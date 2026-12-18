export type VideoCategoryKey =
  | 'all'
  | 'corporate-advertising'
  | 'ai-video-creation'
  | 'educational-tutorials';

export interface VideoProject {
  id: string;
  title: string;
  youtubeUrl: string;
  videoId: string;
  category: Exclude<VideoCategoryKey, 'all'>;
  categoryLabel: string;
  subCategory: string;
  description: string;
  thumbnail: string;
  featured: boolean;
  isEducational: boolean;
  highlights?: string[];
}

export const VIDEO_CATEGORIES: { key: VideoCategoryKey; label: string; shortLabel: string }[] = [
  { key: 'all', label: 'All Videos', shortLabel: 'All' },
  {
    key: 'corporate-advertising',
    label: 'Corporate Advertising and Promotional Videos',
    shortLabel: 'Corporate Advertising',
  },
  {
    key: 'ai-video-creation',
    label: 'AI Video Editing and Content Creation',
    shortLabel: 'AI Video Creation',
  },
  {
    key: 'educational-tutorials',
    label: 'Educational Videos and Professional Tutorials',
    shortLabel: 'Educational & Tutorials',
  },
];

export function extractYouTubeId(url: string): string | null {
  const trimmed = url.trim();
  const patterns = [
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const regex of patterns) {
    const match = trimmed.match(regex);
    if (match && match[1]) return match[1];
  }
  return null;
}

export function getYouTubeThumbnailUrls(videoId: string): string[] {
  return [
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
  ];
}

export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
}

/**
 * Central editable video portfolio catalogue.
 * Add new videos by appending an entry below using a valid YouTube URL and 11-character Video ID.
 */
export const INITIAL_VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'transpetro-energy-ad',
    title: 'Transpetro Energy Limited – Corporate Advertisement',
    youtubeUrl: 'https://youtu.be/G_DjMlpSIcc',
    videoId: 'G_DjMlpSIcc',
    category: 'corporate-advertising',
    categoryLabel: 'Corporate Advertising and Promotional Videos',
    subCategory: 'Corporate Advertising & Energy Marketing',
    description:
      "A corporate promotional advertisement created for Transpetro Energy Limited, showcasing the company's petroleum business, products, services and business identity.",
    thumbnail: 'https://i.ytimg.com/vi/G_DjMlpSIcc/hqdefault.jpg',
    featured: true,
    isEducational: false,
    highlights: [
      'Corporate brand storytelling',
      'Promotional video production',
      'Petroleum and energy industry marketing',
      'AI-assisted video creation and editing',
      'Business communication and visual presentation',
    ],
  },
  {
    id: 'greyfield-hotel-ad',
    title: 'Greyfield Hotel, Benin City – Promotional Advertisement',
    youtubeUrl: 'https://youtu.be/nO0ym9H7750',
    videoId: 'nO0ym9H7750',
    category: 'corporate-advertising',
    categoryLabel: 'Corporate Advertising and Promotional Videos',
    subCategory: 'Hospitality Advertising & Brand Storytelling',
    description:
      'A promotional hospitality advertisement created for Greyfield Hotel in Benin City, highlighting guest experience, brand atmosphere, and hospitality presentation.',
    thumbnail: 'https://i.ytimg.com/vi/nO0ym9H7750/hqdefault.jpg',
    featured: true,
    isEducational: false,
    highlights: [
      'Hospitality promotional video production',
      'Brand storytelling and visual identity',
      'AI-assisted video editing and pacing',
      'Commercial marketing communication',
    ],
  },
  {
    id: 'died-without-a-will',
    title: 'He Died Without a Will – Who Gets the Money?',
    youtubeUrl: 'https://youtu.be/ROWz-UHLQsQ',
    videoId: 'ROWz-UHLQsQ',
    category: 'educational-tutorials',
    categoryLabel: 'Educational Videos and Professional Tutorials',
    subCategory: 'Financial Awareness and Education',
    description:
      'An educational video exploring inheritance, wills and the financial implications of dying without a valid will.',
    thumbnail: 'https://i.ytimg.com/vi/ROWz-UHLQsQ/hqdefault.jpg',
    featured: false,
    isEducational: true,
  },
  {
    id: 'law-enforcement-requests',
    title: 'Law Enforcement Requests – Verify, Confirm and Respond',
    youtubeUrl: 'https://youtu.be/Yxwe20pumr0',
    videoId: 'Yxwe20pumr0',
    category: 'educational-tutorials',
    categoryLabel: 'Educational Videos and Professional Tutorials',
    subCategory: 'Regulatory Compliance and Professional Education',
    description:
      'An educational presentation about handling law enforcement requests, emphasising verification, confirmation and appropriate institutional responses.',
    thumbnail: 'https://i.ytimg.com/vi/Yxwe20pumr0/hqdefault.jpg',
    featured: true,
    isEducational: true,
  },
  {
    id: 'who-really-owns-the-company',
    title: 'Who Really Owns the Company?',
    youtubeUrl: 'https://youtu.be/MahmTW7cvOo',
    videoId: 'MahmTW7cvOo',
    category: 'educational-tutorials',
    categoryLabel: 'Educational Videos and Professional Tutorials',
    subCategory: 'Financial Crime Prevention and AML Awareness',
    description:
      'An educational video exploring corporate ownership transparency and the importance of identifying the individuals who ultimately own or control a company.',
    thumbnail: 'https://i.ytimg.com/vi/MahmTW7cvOo/hqdefault.jpg',
    featured: true,
    isEducational: true,
  },
  {
    id: 'romance-scams-warning-signs',
    title: 'Romance Scams – Recognising the Warning Signs',
    youtubeUrl: 'https://youtu.be/xfYax36rarE',
    videoId: 'xfYax36rarE',
    category: 'educational-tutorials',
    categoryLabel: 'Educational Videos and Professional Tutorials',
    subCategory: 'Anti-Fraud Education and Financial Crime Awareness',
    description:
      'An educational video highlighting romance scams, online deception and financial fraud awareness.',
    thumbnail: 'https://i.ytimg.com/vi/xfYax36rarE/hqdefault.jpg',
    featured: false,
    isEducational: true,
  },
];

export const AI_VIDEO_PRODUCTION_CAPABILITIES = [
  'AI-generated videos',
  'AI-assisted video editing',
  'Corporate promotional content',
  'Product advertisements',
  'Brand storytelling',
  'Social media content',
  'Educational video production',
];
