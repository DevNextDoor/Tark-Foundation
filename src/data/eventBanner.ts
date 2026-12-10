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
  enabled: true,

  // Event details
  badge: 'Upcoming Event',
  title: 'TARK NITI',
  description: 'Where Ideas Meet Governance. Policy Making Competition — Edition 2027.',
  buttonText: 'View Details',

  // Link behavior:
  targetProgramId: 'tark-niti',

  // Or uncomment linkUrl to point directly to an external form/page:
  // linkUrl: 'https://docs.google.com/forms/...',

  // Automatically minimize after 8 seconds (set to 0 to keep expanded until user clicks)
  autoMinimizeDelayMs: 8000,
};

export default eventBannerData;
