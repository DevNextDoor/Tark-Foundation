export interface EventBannerConfig {
  enabled: boolean;
  badge: string;  // Small tag above the title (e.g. "Upcoming Event", "Registration Open", "Live Now")
  title: string;
  description: string;
  buttonText: string;
  targetProgramId?: string;
  linkUrl?: string;
  autoMinimizeDelayMs?: number;
}

/**
 * ══════════════════════════════════════════════════════════
 * EVENT BANNER CONFIGURATION
 * ══════════════════════════════════════════════════════════
 */
export const eventBannerData: EventBannerConfig = {
  enabled: false,

  // Event details
  badge: 'Upcoming Event',
  title: 'TARK Vyuh 6.0',
  description: 'Join our premier online debate competition to challenge ideas through structured reasoning.',
  buttonText: 'View Details',

  // Link behavior:
  targetProgramId: 'tark-vyuh',

  // Or uncomment linkUrl to point directly to an external form/page:
  // linkUrl: 'https://docs.google.com/forms/...',

  // Automatically minimize after 8 seconds (set to 0 to keep expanded until user clicks)
  autoMinimizeDelayMs: 8000,
};

export default eventBannerData;
