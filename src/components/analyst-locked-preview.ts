export interface AnalystPreviewSection {
  readonly heading: string;
  readonly body: string;
}

export interface AnalystPreviewSample {
  readonly id: string;
  readonly tabLabel: string;
  readonly question: string;
  readonly sources: readonly string[];
  readonly sections: readonly AnalystPreviewSection[];
  readonly actions: readonly string[];
}

export interface AnalystLockedPreviewContent {
  readonly headline: string;
  readonly summary: string;
  readonly capabilities: readonly string[];
  readonly samples: readonly AnalystPreviewSample[];
}

const FULL_PREVIEW: AnalystLockedPreviewContent = {
  headline: 'Ask live questions across World Monitor feeds',
  summary:
    'Source-cited briefs from active conflict, market, and risk feeds — plus 1-click map and panel actions.',
  capabilities: [
    'Grounded in live dashboard feeds with source citations',
    'Structured SIGNAL / WATCH briefs & Markdown export',
    'Focuses the map, opens panels, and toggles layers with Undo',
  ],
  samples: [
    {
      id: 'situation',
      tabLabel: 'Situation',
      question: 'Which chokepoints and regions show the highest escalation risk today?',
      sources: ['CII', 'Conflicts', 'Chokepoints', 'Markets'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Maritime advisories and conflict alerts cluster along key shipping corridors while crude volatility rises.',
        },
        {
          heading: 'WATCH',
          body: 'Track vessel transit density, airspace notices, and front-month energy spreads for spillover.',
        },
      ],
      actions: ['Focus Middle East', 'Open Energy Disruptions'],
    },
    {
      id: 'markets',
      tabLabel: 'Markets',
      question: 'How are geopolitical risk signals feeding into commodities and macro markets?',
      sources: ['Markets', 'Macro', 'Commodities', 'Forecasts'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Energy and safe-haven metals diverge from rate-sensitive equities as supply-route risk premiums reprice.',
        },
        {
          heading: 'WATCH',
          body: 'Monitor sovereign spreads, shipping-exposed sectors, and prediction market odds for escalation.',
        },
      ],
      actions: ['Open Markets', 'Create chart widget'],
    },
    {
      id: 'dashboard',
      tabLabel: 'Map Action',
      question: 'Focus the map on Eastern Europe and open Country Instability and Conflicts.',
      sources: ['Dashboard Control', 'CII', 'Conflicts'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Centers the live map on the requested theater and surfaces matching panels — every change includes 1-click Undo.',
        },
      ],
      actions: ['Move map to Europe · Undo', 'Open CII'],
    },
  ],
};

const FINANCE_PREVIEW: AnalystLockedPreviewContent = {
  headline: 'Ask live questions across markets, macro, and risk',
  summary:
    'Synthesize live market moves, central bank signals, commodities, and geopolitical catalysts — with citations and 1-click dashboard actions.',
  capabilities: [
    'Grounded in live market, macro, commodity, and geopolitical feeds',
    'Structured SIGNAL / WATCH briefs with Markdown export',
    'Opens panels and shifts map focus with Undo; also drafts chart widgets',
  ],
  samples: [
    {
      id: 'markets',
      tabLabel: 'Markets',
      question: 'What macro signals and geopolitical risks are driving commodities today?',
      sources: ['Markets', 'Macro', 'Commodities', 'Forecasts'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Cross-asset pricing connects yield-curve shifts, FX pressure, and chokepoint alerts into one cited market brief.',
        },
        {
          heading: 'WATCH',
          body: 'Track front-month energy spreads, safe-haven flows, and upcoming policy catalysts.',
        },
      ],
      actions: ['Open Markets', 'Create chart widget'],
    },
    {
      id: 'macro',
      tabLabel: 'Macro',
      question: 'Summarize central bank divergence, yields, and systemic stress indicators.',
      sources: ['Macro', 'Yields', 'FX', 'Risk'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Highlights rate-expectation shifts, liquidity stress, and sovereign debt pressure across tracked economies.',
        },
      ],
      actions: ['Open Macro Signals', 'Open Yield Curve'],
    },
    {
      id: 'dashboard',
      tabLabel: 'Map Action',
      question: 'Show key financial hubs and open Market Implications.',
      sources: ['Dashboard Control', 'Markets'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Pans the map and opens the relevant market panels in place with 1-click Undo.',
        },
      ],
      actions: ['Open Market Implications · Undo'],
    },
  ],
};

const ENERGY_PREVIEW: AnalystLockedPreviewContent = {
  headline: 'Ask live questions across energy supply and chokepoints',
  summary:
    'Analyze live oil, gas, pipeline, storage, and maritime chokepoint feeds — with source citations and 1-click map actions.',
  capabilities: [
    'Grounded in live energy disruption, chokepoint, and price feeds',
    'Structured SIGNAL / WATCH briefs with Markdown export',
    'Focuses chokepoints and opens energy panels with Undo',
  ],
  samples: [
    {
      id: 'supply',
      tabLabel: 'Supply',
      question: 'Which pipelines, refineries, or chokepoints face disruption risk today?',
      sources: ['Energy', 'Chokepoints', 'Markets', 'Risk'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Correlates active maritime advisories, infrastructure incidents, and regional inventory tightness across live energy feeds.',
        },
        {
          heading: 'WATCH',
          body: 'Track Strait of Hormuz transit flow, European gas storage draws, and refined-product spreads.',
        },
      ],
      actions: ['Focus Strait of Hormuz', 'Open Energy Disruptions'],
    },
    {
      id: 'prices',
      tabLabel: 'Prices',
      question: 'What supply-demand drivers are moving crude, LNG, and diesel benchmarks?',
      sources: ['Commodities', 'Storage', 'Macro'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Connects physical supply shocks and inventory changes to wholesale benchmark moves.',
        },
      ],
      actions: ['Open Energy Complex', 'Create chart widget'],
    },
    {
      id: 'dashboard',
      tabLabel: 'Map Action',
      question: 'Focus the map on the Persian Gulf and show pipeline overlays.',
      sources: ['Dashboard Control', 'Energy'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Moves the map directly to the chokepoint and enables matching energy layers with 1-click Undo.',
        },
      ],
      actions: ['Move map to Middle East · Undo', 'Toggle Pipelines'],
    },
  ],
};

const COMMODITY_PREVIEW: AnalystLockedPreviewContent = {
  headline: 'Ask live questions across commodities and supply chains',
  summary:
    'Trace live metals, energy, agriculture, port, and supply-chain signals — with source citations and 1-click dashboard actions.',
  capabilities: [
    'Grounded in live commodity, port, logistics, and macro feeds',
    'Structured SIGNAL / WATCH briefs with Markdown export',
    'Focuses producing regions and opens supply panels with Undo',
  ],
  samples: [
    {
      id: 'metals',
      tabLabel: 'Metals & Ag',
      question: 'Where are physical tightness and logistics bottlenecks pushing prices today?',
      sources: ['Commodities', 'Ports', 'Supply Chain', 'Macro'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Links port congestion, export restrictions, and physical-futures divergence into a single cited brief.',
        },
        {
          heading: 'WATCH',
          body: 'Monitor mine output disruptions, freight rates, and currency pressure in major exporters.',
        },
      ],
      actions: ['Open Supply Chain', 'Create chart widget'],
    },
    {
      id: 'supply',
      tabLabel: 'Bottlenecks',
      question: 'Summarize active chokepoint and shipping risks for bulk commodities.',
      sources: ['Chokepoints', 'Maritime', 'Risk'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Flags corridor delays and rerouting pressure impacting metals, grain, and energy cargos.',
        },
      ],
      actions: ['Focus Red Sea', 'Open Maritime'],
    },
    {
      id: 'dashboard',
      tabLabel: 'Map Action',
      question: 'Focus on South America mining hubs and open Commodities.',
      sources: ['Dashboard Control', 'Commodities'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Shifts map focus to key producing corridors and opens matching panels with 1-click Undo.',
        },
      ],
      actions: ['Move map to South America · Undo'],
    },
  ],
};

const TECH_PREVIEW: AnalystLockedPreviewContent = {
  headline: 'Ask live questions across AI, cyber, and tech signals',
  summary:
    'Synthesize live AI, semiconductor, cloud, cyber threat, and tech market feeds — with source citations and 1-click dashboard actions.',
  capabilities: [
    'Grounded in live tech, cyber, semiconductor, and market feeds',
    'Structured SIGNAL / WATCH briefs with Markdown export',
    'Focuses global tech hubs and opens panels with Undo',
  ],
  samples: [
    {
      id: 'tech',
      tabLabel: 'Tech Signals',
      question: 'What are the biggest AI, semiconductor, and cyber developments today?',
      sources: ['Tech', 'Cyber', 'Markets', 'Supply Chain'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Combines live chip-supply news, cloud outage alerts, and cyber incident telemetry into a concise brief.',
        },
        {
          heading: 'WATCH',
          body: 'Track export-control updates, hyperscaler capex signals, and active vulnerability advisories.',
        },
      ],
      actions: ['Open Cyber Threats', 'Focus East Asia'],
    },
    {
      id: 'markets',
      tabLabel: 'Markets',
      question: 'Which macro catalysts are moving semiconductor and cloud equities?',
      sources: ['Markets', 'Tech', 'Macro'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Connects live sector moves with supply-chain alerts and policy announcements.',
        },
      ],
      actions: ['Open Markets', 'Create chart widget'],
    },
    {
      id: 'dashboard',
      tabLabel: 'Map Action',
      question: 'Focus on East Asia tech hubs and open Cyber Threats.',
      sources: ['Dashboard Control', 'Cyber'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Pans the map to semiconductor hubs and brings cyber telemetry into focus with 1-click Undo.',
        },
      ],
      actions: ['Move map to Asia · Undo', 'Open Cyber Threats'],
    },
  ],
};

const HAPPY_PREVIEW: AnalystLockedPreviewContent = {
  headline: 'Ask live questions across global progress and breakthroughs',
  summary:
    'Synthesize live science, clean energy, conservation, and global progress feeds — with source citations and 1-click map actions.',
  capabilities: [
    'Grounded in live science, climate progress, and global feeds',
    'Structured SIGNAL / WATCH briefs with Markdown export',
    'Focuses the map and opens matching panels with Undo',
  ],
  samples: [
    {
      id: 'breakthroughs',
      tabLabel: 'Breakthroughs',
      question: 'Summarize today’s biggest scientific and clean-energy breakthroughs.',
      sources: ['Science', 'Renewables', 'Progress'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Synthesizes peer-reviewed milestones, clean-grid deployments, and conservation wins from active dashboard feeds.',
        },
        {
          heading: 'WATCH',
          body: 'Track upcoming deployment milestones and regional adoption trends.',
        },
      ],
      actions: ['Open Science', 'Open Renewable Energy'],
    },
    {
      id: 'progress',
      tabLabel: 'Progress',
      question: 'Where are renewable capacity and conservation metrics improving fastest?',
      sources: ['Renewables', 'Conservation', 'Global'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Highlights regions accelerating grid decarbonization and habitat recovery across tracked indicators.',
        },
      ],
      actions: ['Open Progress', 'Create chart widget'],
    },
    {
      id: 'dashboard',
      tabLabel: 'Map Action',
      question: 'Focus the map on Europe and open Renewable Energy.',
      sources: ['Dashboard Control', 'Renewables'],
      sections: [
        {
          heading: 'SIGNAL',
          body: 'Centers the map and opens the matching panel directly with 1-click Undo.',
        },
      ],
      actions: ['Move map to Europe · Undo'],
    },
  ],
};

const VARIANT_PREVIEWS: Readonly<Record<string, AnalystLockedPreviewContent>> = {
  full: FULL_PREVIEW,
  finance: FINANCE_PREVIEW,
  energy: ENERGY_PREVIEW,
  commodity: COMMODITY_PREVIEW,
  tech: TECH_PREVIEW,
  happy: HAPPY_PREVIEW,
};

export function getAnalystLockedPreview(variant: string): AnalystLockedPreviewContent {
  return VARIANT_PREVIEWS[variant] ?? FULL_PREVIEW;
}
