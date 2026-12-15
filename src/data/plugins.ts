export interface PluginQuickLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface PluginScreenshot {
  src: string;
  title: string;
  caption: string;
  badge: string;
  fullWidth?: boolean;
}

export interface PluginItem {
  slug: string;
  name: string;
  category: string;
  status: 'Available on Fab' | 'In R&D';
  version: string;
  engineSupport: string;
  platforms: string;
  pricing?: {
    personal: string;
    professional: string;
  };
  tagline: string;
  summary: string;
  banner?: string;
  icon?: string;
  gallery?: PluginScreenshot[];
  fabUrl?: string;
  docsEntry?: string;
  quickLinks: PluginQuickLink[];
  highlights: {
    title: string;
    detail: string;
  }[];
  specs: {
    label: string;
    value: string;
  }[];
  limitations: string[];
}

export const PLUGINS: PluginItem[] = [
  {
    slug: 'feedback-system',
    name: 'Feedback System',
    category: 'Game Feel & Audio-Visual Routing',
    status: 'Available on Fab',
    version: '1.0.0',
    engineSupport: 'Unreal Engine 5.7+',
    platforms: 'Windows, Mac, Linux, Consoles',
    pricing: {
      personal: '$24.99',
      professional: '$79.99'
    },
    tagline:
      'Tag-driven DataTable router that decouples gameplay code from audio, VFX, haptics, camera shakes, and custom Blueprints.',
    summary:
      'Feedback System centralizes every audio-visual and tactile response in Unreal Engine 5 into designer-friendly DataTables keyed by GameplayTags. Call one lightweight Trigger node from C++, Blueprint, or AnimNotifies, and let sound designers and VFX artists author MetaSounds, Niagara graphs, DualSense haptics, decals, and custom Blueprints independently.',
    banner: '/images/plugins/feedback-system/banner.jpg',
    icon: '/images/plugins/feedback-system/icon.png',
    gallery: [
      {
        src: '/images/plugins/feedback-system/hub-overview.png',
        badge: 'Feedback System Hub',
        title: 'Unified Project Row Browser & Slot Badges',
        caption:
          'Inspect every Feedback DataTable across your project in one searchable hub with color-coded active slots (Audio, Niagara, Rumble, Shake, Decal, Overlay) and inherited parent pills.',
        fullWidth: true
      },
      {
        src: '/images/plugins/feedback-system/hub-inheritance-usages.png',
        badge: 'Inheritance & Usages',
        title: 'Clickable Parent Inheritance & Usage Lookup',
        caption:
          'Child surface tags (Hit.Glass, Hit.Metal) automatically inherit missing Camera Shake slots from Feedback.Demo.Hit (Shake ↑) while keeping Open and Usages navigation one click away.',
        fullWidth: true
      },
      {
        src: '/images/plugins/feedback-system/datatable-row-editor.png',
        badge: 'DataTable Row Editor',
        title: 'Structured FFeedbackTableRow & Surface Redirects',
        caption:
          'Cleanly grouped sensory sections (Audio & VFX, Haptics, Camera & Rendering, Routing & Composition) with per-surface tag routing (Glass, Metal, Wood) and inheritance opt-out control.'
      },
      {
        src: '/images/plugins/feedback-system/usages-reference-viewer.jpg',
        badge: 'Tag Usages & References',
        title: 'Instant GameplayTag Dependency Graph',
        caption:
          'Trace every DataTable row, Blueprint, Widget, or AnimMontage referencing a specific Feedback GameplayTag via Reference Viewer and Find in Blueprints.'
      },
      {
        src: '/images/plugins/feedback-system/live-trace-pie.png',
        badge: 'Live PIE Trace',
        title: 'Real-Time Play-In-Editor Execution Trace',
        caption:
          'Monitor every TRIGGER, LOOP START, LOOP STOP, and BLOCKED event live with surface resolution, spawned asset names, and active listener counts without adding Print String nodes.',
        fullWidth: true
      }
    ],
    fabUrl: 'https://www.fab.com/',
    docsEntry: '/docs/feedback-system/overview/',
    quickLinks: [
      { label: 'Documentation', href: '/docs/feedback-system/overview/' },
      { label: 'Specifications & Limitations', href: '/docs/feedback-system/limitations/' },
      { label: 'Quick Start', href: '/docs/feedback-system/quick-start/' },
      { label: 'Demo Showcase', href: '/docs/feedback-system/demo-showcase/' },
      { label: 'Release Notes (1.0)', href: '/docs/feedback-system/changelog/' },
      { label: 'Reporting Bugs', href: '/support/reporting-bugs/' },
      { label: 'Refund Policy', href: '/support/refund-policy/' },
      { label: 'Discord Community', href: 'https://discord.gg/rqxWv3PEpX', external: true }
    ],
    highlights: [
      {
        title: 'Feedback Triggers, Assets Configure',
        detail:
          'Zero redundant float sliders or vector offsets inside DataTables. Keep DataTable rows clean and tune timing, spatialization, and curves inside your MetaSounds, Niagara systems, Camera Shakes, and Blueprints.'
      },
      {
        title: 'Zero-Config DataTable Discovery',
        detail:
          'Create as many Feedback DataTables as your team needs (DT_Feedback_UI, DT_Feedback_Combat, DT_Feedback_World). The subsystem discovers them automatically at runtime and registers them for cooking—no Project Settings list to maintain.'
      },
      {
        title: '10+ Built-in Multi-Sensory Slots',
        detail:
          'Dispatch MetaSounds, Niagara VFX, Spawned Feedback Actors, Force Feedback, Left/Right Haptics, DualSense Device Properties, Camera Shakes, Camera Lens Effects, Impact Decals, and Mesh Overlay Materials from a single tag.'
      },
      {
        title: 'Universal Tag Listeners & Overrides',
        detail:
          'Subscribe anywhere using ListenForFeedbackTag (Widgets, Actors, Level BPs) or attach UFeedbackContextComponent to remap tags per character, zone, or armor state without editing gameplay logic.'
      },
      {
        title: 'Cascading Inheritance & Surface Routing',
        detail:
          'Inherit empty asset slots automatically from parent GameplayTags (Feedback.Combat.Hit -> Hit.Boss) or SurfaceRedirects rows with zero duplicated wiring, plus cycle-safe AlsoTriggerTags and StopFeedbackTags.'
      },
      {
        title: 'Feedback System Hub, Validation & Live Trace',
        detail:
          'Audit every DataTable with Missing Audio/VFX filters, Validate All checks, Usages (Find in Blueprints & Reference Viewer) links, clickable parent-inheritance jump buttons, PreloadFeedbackCategory streaming, and the Live Trace PIE diagnostic log.'
      }
    ],
    specs: [
      { label: 'Supported Engine', value: 'Unreal Engine 5.7+ (5.7, 5.8, 5.9)' },
      { label: 'Core Dependencies', value: 'Core, Engine, GameplayTags, Niagara (Engine built-ins only)' },
      { label: 'Asset Loading', value: 'Async TSoftObjectPtr via StreamableManager + LRU runtime safety' },
      { label: 'Anti-Spam Guard', value: 'Configurable cooldown per tag (default 0.03s)' },
      { label: 'Distance Culling', value: 'Configurable cull distance (default 6000 uu) + Global Camera/Haptic radius' },
      { label: 'Tag Hygiene', value: 'Clean Feedback.* root category filter — engine clutter hidden' }
    ],
    limitations: [
      'Client/local execution only: there is no built-in network replication or RPC dispatch. Trigger feedbacks inside your own Multicast/Client RPCs, AnimNotifies, or GameplayAbility hooks.',
      'Native Unreal Audio / MetaSounds only: Wwise and FMOD are not integrated natively out of the box (though you can drive third-party audio via custom FeedbackActorClass Blueprints or ListenForFeedbackTag).',
      'Tag filtering convention: All Feedback DataTable pickers filter under the Feedback.* root tag to keep Content Browser and Blueprint pickers focused.',
      'Built for Unreal Engine 5.7+: Earlier UE 5.x releases (5.0–5.6) are not officially supported without backporting API adjustments.'
    ]
  },
  {
    slug: 'quest-narrative-system',
    name: 'Quest & Narrative System',
    category: 'Narrative Architecture & Localization',
    status: 'In R&D',
    version: 'Pre-Alpha R&D',
    engineSupport: 'Unreal Engine 5.x (Planned)',
    platforms: 'Cross-Platform C++',
    tagline:
      'Modular node-based quest state machine, branching dialogue pipeline, and localization-first narrative toolkit for AA/AAA production.',
    summary:
      'Currently in active studio research at Gridline Labs. Designed to bridge non-technical writers, technical game designers, and Unreal Engine gameplay programmers with strict localization string tables, save-game resilience, and seamless integration with Feedback System tags for dialogue cues and quest milestones.',
    quickLinks: [
      { label: 'Development Updates', href: '/news/' },
      { label: 'Contact R&D', href: '/support/' }
    ],
    highlights: [
      {
        title: 'Localization-First Pipeline',
        detail:
          'Strict FText key governance and clean String Table workflows designed for multi-language AA/AAA localization teams.'
      },
      {
        title: 'Designer-Friendly State Graphs',
        detail:
          'Deterministic quest stage transitions with condition evaluators decoupled from hard Blueprint references.'
      },
      {
        title: 'Native Feedback Integration',
        detail:
          'Planned out-of-the-box GameplayTag triggers for UI stingers, dialogue audio, and objective haptic cues.'
      }
    ],
    specs: [
      { label: 'Target Scope', value: 'AA / AAA Narrative & Quest Pipelines' },
      { label: 'Architecture', value: 'Instanced Struct Conditions + GameplayTags + String Tables' },
      { label: 'Availability', value: 'In Active Development (Follow News for Beta milestones)' }
    ],
    limitations: [
      'Not yet available for purchase on Fab.',
      'Architecture and public API remain subject to change during internal production testing.'
    ]
  }
];

export function getPluginBySlug(slug: string): PluginItem | undefined {
  return PLUGINS.find((p) => p.slug === slug);
}
