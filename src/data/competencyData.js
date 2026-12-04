// FRAC Competency Architecture (Aligned with iGOT Karmayogi Framework for Earth Sciences & Meteorological Operations)

export const FRAC_VECTORS = {
  functional: {
    id: "functional",
    name: "Functional Competencies",
    desc: "Operational, instrument calibration, and emergency protocol execution skills.",
    weight: 0.35,
    keys: [
      "dwr_operation",
      "satellite_interpretation",
      "nwp_utilization",
      "warning_communication"
    ]
  },
  domain: {
    id: "domain",
    name: "Domain Competencies",
    desc: "Core meteorological physics, thermodynamics, storm dynamics, and specialized sciences.",
    weight: 0.45,
    keys: [
      "synoptic_analysis",
      "severe_storms_nowcasting",
      "cyclone_forecasting",
      "specialized_science"
    ]
  },
  behavioural: {
    id: "behavioural",
    name: "Behavioural Competencies",
    desc: "Crisis leadership, high-stress decision making, multi-agency coordination, and risk communication.",
    weight: 0.20,
    keys: [
      "stress_decision_making",
      "interagency_coordination",
      "risk_communication",
      "resource_optimization"
    ]
  }
};

export const COMPETENCY_METRICS = {
  // Functional
  dwr_operation: {
    name: "DWR Operation & Calibration",
    vector: "functional",
    unit: "%",
    assessmentSource: "Radar Station Log & Calibration Drills",
    desc: "Proficiency in operating S/C-band DWRs, sun-calibration, clutter filters, and transmitter health."
  },
  satellite_interpretation: {
    name: "Satellite Data Interpretation (INSAT-3D/3DR)",
    vector: "functional",
    unit: "%",
    assessmentSource: "Satellite Imagery Diagnostic Quizzes",
    desc: "Skill in analyzing thermal IR, visible, water vapor channels, and derived AMV products."
  },
  nwp_utilization: {
    name: "NWP Model Utilization & Ensembles",
    vector: "functional",
    unit: "%",
    assessmentSource: "Dynamical Model Evaluation Scenarios",
    desc: "Evaluating high-res GFS/NCUM model guidance, bias-correction, and ensemble probabilistic spreads."
  },
  warning_communication: {
    name: "Emergency Warning & CAP Delivery",
    vector: "functional",
    unit: "%",
    assessmentSource: "NDMA CAP Protocol Simulation Exercises",
    desc: "Crafting color-coded alerts and formatting XML alerts for NDMA Sachet and cell-broadcast networks."
  },

  // Domain
  synoptic_analysis: {
    name: "Synoptic Analysis & Thermodynamics",
    vector: "domain",
    unit: "%",
    assessmentSource: "MSLP Chart & Skew-T Sounding Assessments",
    desc: "Isobaric charting, streamline analysis, CAPE/CIN evaluations, and atmospheric stability."
  },
  severe_storms_nowcasting: {
    name: "Severe Storms Dynamics & Nowcasting",
    vector: "domain",
    unit: "%",
    assessmentSource: "Real-Time Severe Weather Simulators",
    desc: "Identification of hook echoes, mesocyclones, microbursts, and 0-6 hour nowcast bulletins."
  },
  cyclone_forecasting: {
    name: "Cyclone Track & Intensity Forecasting",
    vector: "domain",
    unit: "%",
    assessmentSource: "Dvorak Technique Drills & Radar Center Fixing",
    desc: "Satellite Dvorak T-numbers, eye-wall replacement cycles, storm surge, and landfall ETA."
  },
  specialized_science: {
    name: "Aviation, Agromet & Hydromet Science",
    vector: "domain",
    unit: "%",
    assessmentSource: "Sectoral Advisory & FFGS Evaluations",
    desc: "Domain expertise in aerodrome briefings (METAR/TAF), agro-advisories, and flash flood guidance."
  },

  // Behavioural
  stress_decision_making: {
    name: "High-Stress Operational Decision Making",
    vector: "behavioural",
    unit: "%",
    assessmentSource: "Time-Pressure Emergency Scenario Drills",
    desc: "Rapid decision making under high forecast uncertainty and time-decaying weather hazards."
  },
  interagency_coordination: {
    name: "Inter-Agency Coordination (NDRF/SDRF)",
    vector: "behavioural",
    unit: "%",
    assessmentSource: "Civil Defense Simulation Syncs",
    desc: "Effective risk translation and operational sync with disaster response commanders."
  },
  risk_communication: {
    name: "Risk Assessment & Uncertainty Communication",
    vector: "behavioural",
    unit: "%",
    assessmentSource: "Media & Public Briefing Evaluations",
    desc: "Communicating probabilistic ranges without inducing public panic or alert fatigue."
  },
  resource_optimization: {
    name: "Resource Optimization Under Severe Alerts",
    vector: "behavioural",
    unit: "%",
    assessmentSource: "Operational Resource Deployment Tasks",
    desc: "Station duty scheduling, redundant communication link routing, and sensor power management."
  }
};

// 7 IMD Role Tracks
export const IMD_ROLE_TRACKS = [
  {
    id: "general_forecaster",
    name: "General Weather Forecaster",
    division: "National Weather Forecasting Centre (NWFC)",
    desc: "Responsible for routine synoptic surface analysis, medium-range district forecasts, and general public weather bulletins.",
    targets: {
      dwr_operation: 65,
      satellite_interpretation: 75,
      nwp_utilization: 80,
      warning_communication: 70,
      synoptic_analysis: 85,
      severe_storms_nowcasting: 65,
      cyclone_forecasting: 60,
      specialized_science: 60,
      stress_decision_making: 65,
      interagency_coordination: 60,
      risk_communication: 70,
      resource_optimization: 60
    }
  },
  {
    id: "nowcasting_forecaster",
    name: "Nowcasting Forecaster (Severe <= 6 hrs)",
    division: "Regional Meteorological Centres (RMCs / DWR Stations)",
    desc: "Monitors real-time DWR scans, satellite loops, and lightning sensors to issue color-coded 0-6 hour localized severe alerts.",
    targets: {
      dwr_operation: 90,
      satellite_interpretation: 85,
      nwp_utilization: 70,
      warning_communication: 85,
      synoptic_analysis: 75,
      severe_storms_nowcasting: 95,
      cyclone_forecasting: 70,
      specialized_science: 65,
      stress_decision_making: 90,
      interagency_coordination: 75,
      risk_communication: 85,
      resource_optimization: 70
    }
  },
  {
    id: "severe_storm_forecaster",
    name: "Severe Weather / Thunderstorm Forecaster",
    division: "Severe Weather Early Warning Operations",
    desc: "Specialized in mesoscale convective complexes, supercell hailstorms, squall lines, and lightning early warning systems.",
    targets: {
      dwr_operation: 90,
      satellite_interpretation: 85,
      nwp_utilization: 80,
      warning_communication: 85,
      synoptic_analysis: 80,
      severe_storms_nowcasting: 95,
      cyclone_forecasting: 65,
      specialized_science: 70,
      stress_decision_making: 85,
      interagency_coordination: 80,
      risk_communication: 80,
      resource_optimization: 75
    }
  },
  {
    id: "cyclone_forecaster",
    name: "Cyclone Forecaster",
    division: "Cyclone Warning Division (RSMC New Delhi)",
    desc: "Lead meteorologist evaluating tropical disturbance genesis, satellite Dvorak classifications, coastal radar eye-fixes, and storm surges.",
    targets: {
      dwr_operation: 85,
      satellite_interpretation: 95,
      nwp_utilization: 85,
      warning_communication: 90,
      synoptic_analysis: 85,
      severe_storms_nowcasting: 75,
      cyclone_forecasting: 98,
      specialized_science: 75,
      stress_decision_making: 95,
      interagency_coordination: 95,
      risk_communication: 92,
      resource_optimization: 85
    }
  },
  {
    id: "aviation_personnel",
    name: "Aviation Meteorological Personnel",
    division: "Aviation Meteorological Offices (AMO / MWO)",
    desc: "Ensures ICAO Annex 3 compliance, prepares METAR/SPECI, TAF, aerodrome wind shear alerts, and en-route SIGMET warnings.",
    targets: {
      dwr_operation: 85,
      satellite_interpretation: 80,
      nwp_utilization: 75,
      warning_communication: 85,
      synoptic_analysis: 75,
      severe_storms_nowcasting: 85,
      cyclone_forecasting: 65,
      specialized_science: 95,
      stress_decision_making: 85,
      interagency_coordination: 70,
      risk_communication: 80,
      resource_optimization: 65
    }
  },
  {
    id: "agromet_personnel",
    name: "Agrometeorological Personnel",
    division: "Agrimet Division & District Agro-Advisory (DAMU)",
    desc: "Transforms medium-range forecasts and soil moisture predictions into practical bi-weekly advisory bulletins for farmers.",
    targets: {
      dwr_operation: 60,
      satellite_interpretation: 75,
      nwp_utilization: 80,
      warning_communication: 80,
      synoptic_analysis: 75,
      severe_storms_nowcasting: 65,
      cyclone_forecasting: 60,
      specialized_science: 95,
      stress_decision_making: 65,
      interagency_coordination: 75,
      risk_communication: 85,
      resource_optimization: 70
    }
  },
  {
    id: "hydromet_personnel",
    name: "Hydrometeorological / Flood Forecasting Personnel",
    division: "Hydromet Division & Joint CWC Command",
    desc: "Calibrates radar quantitative precipitation estimates (QPE), operates Flash Flood Guidance Systems, and models river catchment runoff.",
    targets: {
      dwr_operation: 85,
      satellite_interpretation: 80,
      nwp_utilization: 85,
      warning_communication: 85,
      synoptic_analysis: 75,
      severe_storms_nowcasting: 80,
      cyclone_forecasting: 70,
      specialized_science: 95,
      stress_decision_making: 85,
      interagency_coordination: 90,
      risk_communication: 85,
      resource_optimization: 75
    }
  }
];

// Baseline Trainee Profile (with realistic learning gaps for Nowcasting / DWR)
export const DEFAULT_TRAINEE_SCORES = {
  dwr_operation: 52,
  satellite_interpretation: 68,
  nwp_utilization: 62,
  warning_communication: 58,
  synoptic_analysis: 72,
  severe_storms_nowcasting: 44, // Critical gap for nowcasting track
  cyclone_forecasting: 50,
  specialized_science: 56,
  stress_decision_making: 48, // Critical gap
  interagency_coordination: 55,
  risk_communication: 64,
  resource_optimization: 52
};

// Remediation Mapping Engine: Matches competency gaps directly to the 22 modules
export const COMPETENCY_REMEDIATION_MAP = {
  dwr_operation: {
    recommendedModuleId: "M05",
    moduleTitle: "Module 5: Radar Products & Interpretation (PPI-Z/VVP-2)",
    scenarioId: "scen_1",
    scenarioTitle: "Severe Thunderstorm & Hailstorm Tracking",
    timeToBridge: "20 mins",
    impactStatement: "Remediating DWR operation improves radar calibration accuracy and eliminates non-meteorological clutter false alarms."
  },
  satellite_interpretation: {
    recommendedModuleId: "M10",
    moduleTitle: "Module 10: Satellite Meteorology: INSAT-3D/3DR Radiance",
    scenarioId: "scen_2",
    scenarioTitle: "Category 4 Cyclone Track Drift Simulation",
    timeToBridge: "15 mins",
    impactStatement: "INSAT-3D thermal analysis enhances early convective cloud top detection over maritime sectors."
  },
  nwp_utilization: {
    recommendedModuleId: "M09",
    moduleTitle: "Module 9: NWP Models & Ensemble Interpretation",
    scenarioId: "scen_2",
    scenarioTitle: "Dynamical Ensemble Model Spread Diagnosis",
    timeToBridge: "20 mins",
    impactStatement: "Ensemble interpretation avoids over-reliance on single deterministic runs during rapid cyclogenesis."
  },
  warning_communication: {
    recommendedModuleId: "M15",
    moduleTitle: "Module 15: Emergency Warning Communication & Common Alerting Protocol (CAP)",
    scenarioId: "scen_4",
    scenarioTitle: "Urban Flash Flood Emergency CAP Broadcast",
    timeToBridge: "15 mins",
    impactStatement: "Standardized CAP XML issuance speeds up cell-broadcast delivery by 60% during impending disasters."
  },
  synoptic_analysis: {
    recommendedModuleId: "M01",
    moduleTitle: "Module 1: Synoptic Meteorology & Surface Chart Analysis",
    scenarioId: "scen_1",
    scenarioTitle: "Monsoon Depression Isobaric Analysis",
    timeToBridge: "25 mins",
    impactStatement: "Deep synoptic analysis grounds localized nowcasts in broad macro-scale steering dynamics."
  },
  severe_storms_nowcasting: {
    recommendedModuleId: "M07",
    moduleTitle: "Module 7: Severe Weather Nowcasting (0-6 Hours Operational Workflows)",
    scenarioId: "scen_1",
    scenarioTitle: "Severe Thunderstorm & Hailstorm Tracking",
    timeToBridge: "15 mins",
    impactStatement: "Closing nowcasting deficit cuts false alarm rates by ~22% and secures 45-minute advance alert lead-times."
  },
  cyclone_forecasting: {
    recommendedModuleId: "M08",
    moduleTitle: "Module 8: Tropical Cyclone Tracking, Dvorak Technique & Landfall Estimation",
    scenarioId: "scen_2",
    scenarioTitle: "Category 4 Cyclone Landfall Simulation",
    timeToBridge: "30 mins",
    impactStatement: "Refining Dvorak and coastal radar eye-fixes reduces landfall position ambiguity to under 25 km."
  },
  specialized_science: {
    recommendedModuleId: "M11",
    moduleTitle: "Module 11: Aviation Meteorological Services & Briefings (METAR/TAF)",
    scenarioId: "scen_3",
    scenarioTitle: "Aviation Wind Shear & Runway Couplet Alert",
    timeToBridge: "20 mins",
    impactStatement: "Mastering aerodrome weather standards prevents aircraft landing hazards and costly diversions."
  },
  stress_decision_making: {
    recommendedModuleId: "M17",
    moduleTitle: "Module 17: High-Stress Operational Decision Making under Forecast Ambiguity",
    scenarioId: "scen_3",
    scenarioTitle: "Runway Couplet High-Stress Decision Matrix",
    timeToBridge: "15 mins",
    impactStatement: "Training decision-making under stress reduces operational hesitation by 40% when issuing red alerts."
  },
  interagency_coordination: {
    recommendedModuleId: "M16",
    moduleTitle: "Module 16: Inter-Agency Incident Coordination (NDRF/SDRF Sync)",
    scenarioId: "scen_4",
    scenarioTitle: "NDRF Multi-Agency Urban Evacuation Briefing",
    timeToBridge: "15 mins",
    impactStatement: "Clear civil defense briefings accelerate emergency team pre-positioning by 2 hours."
  },
  risk_communication: {
    recommendedModuleId: "M15",
    moduleTitle: "Module 15: Emergency Warning Communication & CAP Protocol",
    scenarioId: "scen_4",
    scenarioTitle: "Public Media Weather Risk Briefing",
    timeToBridge: "15 mins",
    impactStatement: "Risk communication training eliminates panic-inducing terminology while maintaining emergency urgency."
  },
  resource_optimization: {
    recommendedModuleId: "M04",
    moduleTitle: "Module 4: Radar Hardware, Pedestal & Calibration",
    scenarioId: "scen_1",
    scenarioTitle: "Radar Transmitter Preventive Maintenance Drill",
    timeToBridge: "20 mins",
    impactStatement: "Disciplined resource scheduling reduces station downtime and prevents sensor outages during peak storms."
  }
};
