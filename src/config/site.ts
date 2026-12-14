export interface NavLink {
  label: string;
  href: string;
  matchPrefix?: string;
}

export const SITE = {
  name: 'Gridline Labs',
  tagline: 'Modular Unreal Engine 5 architecture for game feel, systems & narrative tooling.',
  description:
    'Gridline Labs builds production-ready Unreal Engine 5 C++ plugins engineered for AA/AAA teams and disciplined indie studios. Clean DataTable-first workflows, zero bloat, and clear documentation.',
  email: 'gridlinelabs@outlook.com',
  discordUrl: 'https://discord.gg/rqxWv3PEpX',
  fabPublisherUrl: 'https://www.fab.com/',
  githubRepoUrl: 'https://github.com/LucLenne/GridlineLabs',
  copyrightYear: '2026',
  navLinks: [
    { label: 'Plugins', href: '/plugins/', matchPrefix: '/plugins' },
    { label: 'Documentation', href: '/docs/', matchPrefix: '/docs' },
    { label: 'News', href: '/news/', matchPrefix: '/news' },
    { label: 'Support', href: '/support/', matchPrefix: '/support' },
    { label: 'About', href: '/about/', matchPrefix: '/about' }
  ] satisfies NavLink[],
  footerLinks: {
    resources: [
      { label: 'Plugins & Packages', href: '/plugins/' },
      { label: 'Feedback System Docs', href: '/docs/feedback-system/overview/' },
      { label: 'Specifications & Limitations', href: '/docs/feedback-system/limitations/' },
      { label: 'Release Notes', href: '/docs/feedback-system/changelog/' }
    ],
    support: [
      { label: 'Support Portal', href: '/support/' },
      { label: 'Reporting Bugs Guide', href: '/support/reporting-bugs/' },
      { label: 'Refund Policy', href: '/support/refund-policy/' },
      { label: 'About Gridline Labs', href: '/about/' }
    ]
  }
} as const;
