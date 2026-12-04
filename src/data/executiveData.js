// Executive Analytics, Market Sizing (TAM/SAM/SOM), ROI Formulas, and Pilot Targets
// STRICT COMPLIANCE: Metrics labeled as "Proposed Pilot Targets / Hypotheses"

export const MARKET_SIZING = {
  tam: {
    usd: "$1.111 Billion",
    inr: "₹9,220 Crores",
    title: "TAM (Total Addressable Market)",
    desc: "Global & Indian Public Sector Meteorological, Disaster Management, and Earth Sciences Training Addressable Base."
  },
  sam: {
    usd: "$311 Million",
    inr: "₹2,580 Crores",
    title: "SAM (Serviceable Addressable Market)",
    desc: "28% Addressable Base covering Indian IMD, MoES, Defense Weather Wings, Aviation & Hydromet Agencies."
  },
  som: {
    usd: "$12.44 Million",
    inr: "₹103 Crores",
    title: "SOM (Serviceable Obtainable Market)",
    desc: "4% Target Capture across early-adopter civil aviation aerodromes, coastal RMCs, and university earth science hubs."
  }
};

export const PILOT_TARGET_KPIS = [
  {
    metric: "Training Course Completion Rate",
    baseline: "45%",
    target: "65%",
    delta: "+20%",
    status: "Proposed Hypothesis",
    description: "Gamified micro-modules and interactive simulations reduce drop-off compared to passive video lectures."
  },
  {
    metric: "Simulation Assessment Pass Rate",
    baseline: "52%",
    target: "67%",
    delta: "+15%",
    status: "Proposed Hypothesis",
    description: "Hands-on DWR radar sweeps accelerate comprehension of complex Doppler velocity signatures."
  },
  {
    metric: "Radar Maintenance Downtime Target",
    baseline: "100% (Baseline)",
    target: "65%",
    delta: "-35% Downtime Target",
    status: "Proposed Pilot Target",
    description: "Preventive maintenance drills and solar calibration modules reduce unplanned station outages."
  },
  {
    metric: "Cyclone Warning Forecast Accuracy Target",
    baseline: "100% (Baseline)",
    target: "118%",
    delta: "+18% Accuracy Target",
    status: "Proposed Pilot Target",
    description: "Multi-product radar eye-wall and Dvorak drills improve storm center-fixing under high pressure."
  }
];

export const PILOT_COMPLIANCE_DISCLAIMER = 
  "Note: All percentage metrics (-35% downtime, +18% forecast accuracy) are proposed pilot targets/hypotheses to be validated during initial deployment phases.";

export const COMPETITOR_MATRIX = [
  {
    feature: "Primary Focus",
    moodle: "Generic Academic Video & Text CMS",
    igot: "Broad Civil Service Competency Framework",
    capacityConnect: "Operational Readiness through High-Fidelity Technical Simulations"
  },
  {
    feature: "Interactive Radar Simulators",
    moodle: "❌ None (Static attachments)",
    igot: "❌ None (Static Text / MCQs)",
    capacityConnect: "✅ 360° Real-Time DWR Sweep, 5 Products, Scenarios & RHI Vertical Cuts"
  },
  {
    feature: "Competency Mapping",
    moodle: "⚠️ Basic course grading",
    igot: "✅ FRAC Framework Aligned",
    capacityConnect: "✅ FRAC Aligned + 3-Vector Dynamic Radar Chart & Real-Time AI Gap Remediation"
  },
  {
    feature: "Government Scheme Hub",
    moodle: "❌ None",
    igot: "❌ None",
    capacityConnect: "✅ Dynamic Matcher (PMKVY 4.0, NAPS, NATS, FutureSkills PRIME, NCS Portal)"
  },
  {
    feature: "Remote Offline Station Support",
    moodle: "❌ Limited (Requires active server)",
    igot: "⚠️ Online-First Platform",
    capacityConnect: "✅ PWA Offline-First Caching & Local IndexedDB Queue with Auto-Sync"
  },
  {
    feature: "Compliance & Security",
    moodle: "⚠️ Standard open-source",
    igot: "✅ Official Govt Portal",
    capacityConnect: "✅ STQC Guidelines Compliant, MeghRaj Cloud Hostable & OAuth 2.0 API-Ready"
  }
];

export const NATIONAL_INITIATIVES = [
  {
    title: "Mission Mausam Alignment",
    funding: "₹2,000 Crore Central Initiative",
    ministry: "Ministry of Earth Sciences (MoES)",
    desc: "Positioned as the capacity-enrichment vehicle for training forecasters on India's next-generation 50+ Doppler radar network expansion.",
    badge: "Direct Alignment"
  },
  {
    title: "PRITHVI Scheme (REACHOUT Component)",
    funding: "Sub-Scheme under ₹4,797 Cr Umbrella",
    ministry: "Ministry of Earth Sciences",
    desc: "Research, Education and Training Outreach (REACHOUT) aims to develop skilled human capacity in operational oceanography, seismology, and meteorology.",
    badge: "Strategic Fit"
  },
  {
    title: "iGOT Karmayogi FRAC Standards",
    funding: "National Programme for Civil Services Capacity Building (NPCSCB)",
    ministry: "DoPT / Karmayogi Bharat",
    desc: "Architecture strictly aligns with FRAC (Framework for Roles, Activities, and Competencies) standard data models for effortless future OAuth sync.",
    badge: "Schema Ready"
  }
];
