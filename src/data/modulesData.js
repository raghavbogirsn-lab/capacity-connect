// 22 Comprehensive Learning Micro-Modules for Earth Sciences & Meteorological Operations
export const LEARNING_MODULES = [
  {
    id: "M01",
    title: "Synoptic Meteorology & Surface Chart Analysis",
    category: "Domain: Meteorology",
    duration: "45 mins",
    level: "Foundational",
    xpReward: 50,
    shortDesc: "Master surface synoptic pressure charts, isobaric analysis, frontal systems, and depression identification.",
    overview: "This foundational module equips forecasters with rigorous techniques to interpret mean sea level pressure charts, identify low-pressure systems, troughs, ridges, and atmospheric steering patterns across the South Asian monsoon domain.",
    competencyVector: "Domain: Synoptic Analysis",
    syllabus: [
      "MSLP Chart Plotting & Isobaric Analysis (4 hPa intervals)",
      "Low Pressure Systems: Depressions, Deep Depressions & Cyclonic Storms",
      "Monsoon Troughs, Offshore Troughs, and Western Disturbances",
      "Streamline & Isotach Analysis at 850, 700, 500, and 200 hPa"
    ],
    operationalTakeaway: "Accurate synoptic charting prevents early-stage forecast blindspots and establishes the macro-scale steering background for meso-scale nowcasts."
  },
  {
    id: "M02",
    title: "Atmospheric Thermodynamics & Skew-T Log-P Analysis",
    category: "Domain: Meteorology",
    duration: "50 mins",
    level: "Intermediate",
    xpReward: 50,
    shortDesc: "Thermodynamic indices: CAPE, CIN, Lifted Index, K-Index, and sounding-based storm potential evaluation.",
    overview: "Sounding diagnostics are critical for assessing atmospheric instability. Learn to evaluate Convective Available Potential Energy (CAPE), Convective Inhibition (CIN), Level of Free Convection (LFC), and Precipitable Water (PW).",
    competencyVector: "Domain: Atmospheric Thermodynamics",
    syllabus: [
      "Skew-T Log-P Diagram Mechanics & Sounding Interpretation",
      "CAPE (> 2500 J/kg) and CIN Thresholds for Deep Convection",
      "Severe Storm Indices: Showalter, Lifted Index, Total Totals, SWEAT",
      "Inversion Layers: Radiational vs Subsidence Inversions and Capping Lids"
    ],
    operationalTakeaway: "Pre-storm sounding analysis provides 6-12 hour lead time on severe convective trigger potential."
  },
  {
    id: "M03",
    title: "Doppler Weather Radar (DWR) Operating Principles",
    category: "Functional: DWR",
    duration: "60 mins",
    level: "Foundational",
    xpReward: 50,
    shortDesc: "Electromagnetic pulse theory, Doppler shift equation, beam propagation, and pulse repetition frequency.",
    overview: "Understand how S-band and C-band pulsed Doppler radars measure backscattered electromagnetic power and Doppler phase shifts to deduce precipitation intensity and radial velocity.",
    competencyVector: "Functional: DWR Operation",
    syllabus: [
      "Pulsed Radar Fundamentals & Antenna Radiation Patterns",
      "The Doppler Shift Formula: Δf = 2 * Vr / λ",
      "Rayleigh vs Mie Scattering Regimes for Hydrometeors",
      "Atmospheric Refraction & Effective Earth Radius Model (4/3 R)"
    ],
    operationalTakeaway: "Operational mastery of radar physics eliminates common velocity interpretation errors and beam elevation misunderstandings."
  },
  {
    id: "M04",
    title: "Radar Hardware: Transmitter, Receiver, Pedestal & Calibration",
    category: "Functional: DWR",
    duration: "40 mins",
    level: "Advanced",
    xpReward: 50,
    shortDesc: "Klystron transmitters, digital IF receivers, sun calibration checks, and antenna pedestal alignments.",
    overview: "Operational radar stations require disciplined calibration routines. This module covers sun-tracking checks, radar constant calibration, receiver dynamic range, and transmitter stability checks.",
    competencyVector: "Functional: Radar Calibration",
    syllabus: [
      "Transmitter Chains: Klystron vs Magnetron vs Solid-State Amplifiers",
      "Receiver Dynamic Range, Noise Figure & Minimum Detectable Signal (MDS)",
      "Daily Solar Flux Calibration & Antenna Azimuth/Elevation Zeroing",
      "Target Downtime Reduction Protocols & Preventive Maintenance Checks"
    ],
    operationalTakeaway: "Routine maintenance and accurate solar calibration directly yield a 35% reduction in unplanned radar station downtime."
  },
  {
    id: "M05",
    title: "Radar Products & Interpretation: PPI-Z, PPI-V, SRI, VVP-2 & SW",
    category: "Functional: DWR",
    duration: "65 mins",
    level: "Intermediate",
    xpReward: 50,
    shortDesc: "Complete operational breakdown of Plan Position Indicators, Velocity profiles, and Turbulence indices.",
    overview: "Detailed examination of the 5 core IMD products: PPI-Z (Reflectivity), PPI-V (Radial Velocity), SRI (Surface Rainfall Intensity), VVP-2 (Vertical Wind Profiles), and Spectrum Width (Turbulence).",
    competencyVector: "Domain: DWR Interpretation",
    syllabus: [
      "PPI-Z: Reflectivity Core Tracking, Echo Tops, and Hail Identification",
      "PPI-V: Inbound/Outbound Velocity Symmetries and Zero Velocity Line",
      "SRI: Instantaneous Surface Precipitation Rate Mapping (mm/hr)",
      "VVP-2 & Spectrum Width: Wind Shear Profiling and Boundary Turbulence"
    ],
    operationalTakeaway: "Multi-product cross-validation ensures rapid, high-confidence identification of severe convective weather cores."
  },
  {
    id: "M06",
    title: "Severe Convective Storms: Multicell & Supercell Dynamics",
    category: "Domain: Severe Weather",
    duration: "55 mins",
    level: "Advanced",
    xpReward: 50,
    shortDesc: "Mesocyclones, hook echoes, bounded weak echo regions (BWER), and gust front propagation.",
    overview: "Convective storms cause severe localized destruction. Learn to identify hook echoes, cyclonic vortex couplets, inflow notches, and explosive thunderstorm development on DWR scans.",
    competencyVector: "Domain: Severe Storms Dynamics",
    syllabus: [
      "Life Cycles: Single-Cell, Multicell Clusters, and Supercells",
      "BWER, Echo Overhangs, and Vertical Reflectivity Shear",
      "Hook Echoes & Mesocyclone Rotational Velocity Signatures",
      "Cold Pool Outflow Boundaries & Multi-Cell Regeneration Triggering"
    ],
    operationalTakeaway: "Recognizing hook echoes and intense BWERs enables 30-45 minute advance warning lead-times for destructive wind gusts and hail."
  },
  {
    id: "M07",
    title: "Severe Weather Nowcasting (0-6 Hours Operational Workflows)",
    category: "Domain: Nowcasting",
    duration: "50 mins",
    level: "Operational Master",
    xpReward: 50,
    shortDesc: "Rapid-scan radar analysis, automated cell tracking (TITAN/SCIT), and district warning matrix generation.",
    overview: "Nowcasting bridges the gap between raw real-time telemetry and immediate emergency action. Learn IMD SOPs for color-coded Nowcast bulletins (Yellow, Orange, Red) with 3-hour validity.",
    competencyVector: "Domain: Nowcasting",
    syllabus: [
      "IMD Nowcast SOP: Color Coded Alerts & Action Criteria",
      "Automated Storm Tracking: Extrapolation vs Cell Trend Diagnostics",
      "Microburst & Downburst Identification in Low-Level Divergence",
      "Public Warning Dissemination Thresholds under High Time Pressure"
    ],
    operationalTakeaway: "Nowcasting accuracy relies on disciplined 10-minute cadence volume scan evaluations and instant warning dissemination."
  },
  {
    id: "M08",
    title: "Tropical Cyclone Tracking, Dvorak Technique & Landfall Estimation",
    category: "Domain: Cyclone Forecasting",
    duration: "70 mins",
    level: "Advanced",
    xpReward: 50,
    shortDesc: "Satellite Dvorak T-numbers, central dense overcast (CDO), radar eye-wall tracking, and storm surge warnings.",
    overview: "Comprehensive coverage of North Indian Ocean cyclonic disturbances across the Arabian Sea and Bay of Bengal. Master the Dvorak technique, DWR eye-fix protocols, and 4-stage warning systems.",
    competencyVector: "Domain: Cyclone Forecasting",
    syllabus: [
      "Cyclone Classification: Depression to Super Cyclonic Storm (> 120 kts)",
      "Satellite Dvorak T-Number Analysis (Eye, Curved Band, CDO Patterns)",
      "Coastal DWR Center Fixing & Eye-Wall Replacement Cycles",
      "Storm Surge Modeling, Wind Radii Forecasts, and Landfall ETA Calculations"
    ],
    operationalTakeaway: "Combining satellite Dvorak with coastal radar eye-fixes reduces landfall position error to under 25 km."
  },
  {
    id: "M09",
    title: "Numerical Weather Prediction (NWP) Models & Ensemble Interpretation",
    category: "Functional: NWP",
    duration: "50 mins",
    level: "Intermediate",
    xpReward: 50,
    shortDesc: "Global (GFS/ECMWF/NCUM) and Meso-scale (WRF/NEPS) model assimilation, bias correction, and ensemble spread.",
    overview: "Examine high-resolution dynamical forecasting systems operated by IMD and NCMRWF. Understand model parameterization, physics schemes, and probabilistic ensemble forecasting.",
    competencyVector: "Functional: NWP Utilization",
    syllabus: [
      "Governing Hydrostatic & Non-Hydrostatic Primitive Equations",
      "IMD GFS (12 km) and Regional Unified Model (NCUM 4 km / 1.5 km)",
      "Ensemble Prediction Systems (EPS): Spaghetti Diagrams & Stamp Maps",
      "Model Bias Correction & Local Orographic Precipitation Adjustments"
    ],
    operationalTakeaway: "Ensemble spread analysis reveals forecast uncertainty and empowers forecasters to communicate realistic risk intervals."
  },
  {
    id: "M10",
    title: "Satellite Meteorology: INSAT-3D & 3DR Radiance & Sounder Products",
    category: "Functional: Satellite",
    duration: "45 mins",
    level: "Foundational",
    xpReward: 50,
    shortDesc: "Geostationary multi-spectral imagery: Visible, Thermal IR, Water Vapor channels, and RGB composites.",
    overview: "India's geostationary meteorological satellites INSAT-3D and INSAT-3DR provide 15-minute multi-spectral scans. Master convective cloud identification, cloud top brightness temperatures, and rapid scan modes.",
    competencyVector: "Functional: Satellite Interpretation",
    syllabus: [
      "INSAT Imager Channels: Visible (0.65 µm), SWIR, TIR-1, TIR-2, and WV (6.8 µm)",
      "Nighttime Fog & Low Stratus Detection using Dual-Thermal Channels",
      "Convective Cloud Top Temperature Thresholds (<-60°C Deep Convection)",
      "Derived Products: Atmospheric Motion Vectors (AMVs) and Outgoing Longwave Radiation"
    ],
    operationalTakeaway: "Satellite imagery provides continuous synoptic surveillance over oceanic expanses where surface observations are sparse."
  },
  {
    id: "M11",
    title: "Aviation Meteorological Services & Aerodrome Briefings (METAR/TAF)",
    category: "Domain: Aviation",
    duration: "50 mins",
    level: "Intermediate",
    xpReward: 50,
    shortDesc: "ICAO Annex 3 standards, METAR, SPECI, TAF coding, runway visual range (RVR), and SIGMET warnings.",
    overview: "Aviation meteorology demands zero-tolerance precision. Master aerodrome weather reporting, trend forecasting, Terminal Aerodrome Forecast (TAF) issuance, and en-route turbulence warnings.",
    competencyVector: "Domain: Aviation Meteorology",
    syllabus: [
      "ICAO Annex 3 & WMO Technical Regulations for International Air Navigation",
      "METAR & SPECI Decoding: Wind, Visibility, RVR, Clouds, Significant Weather",
      "TAF Construction: 24h/30h Forecasts, BECMG, TEMPO, and PROB Groups",
      "SIGMET Issuance for Severe Turbulence, Severe Icing, and Volcanic Ash"
    ],
    operationalTakeaway: "Precision aerodrome forecasts minimize flight delays, avoid costly diversions, and uphold passenger safety."
  },
  {
    id: "M12",
    title: "Aerodrome Low-Level Wind Shear & Microburst Detection Protocols",
    category: "Domain: Aviation",
    duration: "45 mins",
    level: "Advanced",
    xpReward: 50,
    shortDesc: "Terminal Doppler Weather Radar (TDWR), LLWAS sensors, runway couplet alerts, and pilot warnings.",
    overview: "Wind shear within 1,600 feet of ground level is lethal to landing aircraft. Study Doppler velocity couplets, LLWAS runway sensor networks, and instant air traffic control warning triggers.",
    competencyVector: "Domain: Aviation Meteorology",
    syllabus: [
      "Microburst Mechanics: Wet vs Dry Microbursts & Outflow Dynamics",
      "PPI-V Divergent Velocity Couplet Recognition along Glide Paths",
      "Terminal Doppler Weather Radar (TDWR) Scan Strategies",
      "Mandatory Immediate ATC Advisory Protocols for Runway Wind Shear"
    ],
    operationalTakeaway: "Instantaneous identification of runway velocity couplets gives air traffic controllers 2-3 minutes to wave off landing aircraft."
  },
  {
    id: "M13",
    title: "Agrometeorological Forecasting & District Agro-Advisory (DAMU)",
    category: "Domain: Agromet",
    duration: "40 mins",
    level: "Foundational",
    xpReward: 50,
    shortDesc: "Gramin Krishi Mausam Sewa (GKMS), crop phenology, evapotranspiration, and bi-weekly farmer bulletins.",
    overview: "Learn to translate medium-range weather forecasts into actionable agricultural advisories for sowing, irrigation scheduling, pest management, and crop harvesting protection.",
    competencyVector: "Domain: Agrometeorology",
    syllabus: [
      "IMD Gramin Krishi Mausam Sewa (GKMS) & District Agromet Units (DAMU)",
      "Reference Crop Evapotranspiration (ETo) & Water Requirement Modeling",
      "Weather-Pest-Disease Correlations for Major Kharif & Rabi Crops",
      "Preparation of Bi-Weekly District Agromet Advisory Bulletins"
    ],
    operationalTakeaway: "Actionable weather-based agro-advisories save smallholder farmers up to 25% in input costs and prevent crop damage."
  },
  {
    id: "M14",
    title: "Hydrometeorological Science & Flash Flood Guidance Systems (FFGS)",
    category: "Domain: Hydromet",
    duration: "55 mins",
    level: "Advanced",
    xpReward: 50,
    shortDesc: "Catchment rainfall estimation, soil moisture modeling, basin flash flood guidance, and CWC coordination.",
    overview: "Operational hydrometeorology combines radar quantitative precipitation estimates (QPE), numerical rain forecasts, and catchment hydrological models to issue life-saving flood warnings.",
    competencyVector: "Domain: Hydrometeorology",
    syllabus: [
      "South Asia Flash Flood Guidance System (SAsiaFFGS) Architecture",
      "Soil Moisture Deficit, Surface Runoff & Flash Flood Threat (FFT)",
      "High-Resolution Radar QPE Calibration against Rain Gauge Networks",
      "Joint Operations Protocol with Central Water Commission (CWC)"
    ],
    operationalTakeaway: "Catchment-specific flash flood guidance gives disaster management agencies 3 to 6 hours to evacuate vulnerable riverine villages."
  },
  {
    id: "M15",
    title: "Emergency Warning Communication & Common Alerting Protocol (CAP)",
    category: "Functional: Warning Delivery",
    duration: "45 mins",
    level: "Intermediate",
    xpReward: 50,
    shortDesc: "NDMA CAP platform, XML schema, cell-broadcast emergency alerts, and color-coded impact warnings.",
    overview: "A forecast has zero value if it does not reach the last mile in time. Study the Common Alerting Protocol (CAP ITU-T X.1303), geo-targeted cell broadcasting, and impact-based warning language.",
    competencyVector: "Functional: Warning Communication",
    syllabus: [
      "ITU-T Recommendation X.1303: CAP XML Data Schema & Message Structure",
      "National Disaster Management Authority (NDMA) Sachet Platform Integration",
      "Cell Broadcast Emergency Alerts (CBEAS) Geo-Targeting Mechanics",
      "Impact-Based Forecasting (IBF): Moving from What Weather Will BE to What It Will DO"
    ],
    operationalTakeaway: "Formatting alerts strictly to the CAP standard enables automated dissemination across SMS, sirens, mobile apps, and TV broadcasts."
  },
  {
    id: "M16",
    title: "Inter-Agency Incident Coordination: NDRF, SDRF & State Sync",
    category: "Behavioural: Leadership",
    duration: "40 mins",
    level: "Intermediate",
    xpReward: 50,
    shortDesc: "National disaster response frameworks, Incident Command System (ICS), and civil administration briefings.",
    overview: "During extreme weather events, forecasters are thrust into high-stakes multi-agency command meetings. Learn to communicate weather risks clearly to non-meteorologists in civil defense.",
    competencyVector: "Behavioural: Inter-Agency Coordination",
    syllabus: [
      "Incident Command System (ICS) Structure in Indian District Administration",
      "Standard Operating Procedures for Briefing NDRF & SDRF Battalions",
      "Translating Meteorological Uncertainty into Actionable Civil Guardrails",
      "Live Situation Reporting During Severe Monsoon Storm Surges"
    ],
    operationalTakeaway: "Succinct, jargon-free meteorological briefings empower disaster commanders to pre-position rescue teams with optimal efficiency."
  },
  {
    id: "M17",
    title: "High-Stress Operational Decision Making under Forecast Ambiguity",
    category: "Behavioural: Leadership",
    duration: "45 mins",
    level: "Operational Master",
    xpReward: 50,
    shortDesc: "Cognitive biases, alert fatigue, decision matrices under time pressure, and post-event debriefs.",
    overview: "Meteorological operations often involve conflicting sensor signals under critical deadlines. Study situational awareness models, cognitive anchoring avoidance, and crisis risk management.",
    competencyVector: "Behavioural: Decision Making",
    syllabus: [
      "Naturalistic Decision Making (NDM) & Recognition-Primed Decision (RPD) Models",
      "Managing Alert Fatigue: Balancing False Alarm Ratios (FAR) vs Probability of Detection (POD)",
      "Overcoming Anchoring and Confirmation Bias during Model Disagreement",
      "Psychological Resilience & Fatigue Management during Extended Storm Watches"
    ],
    operationalTakeaway: "Trained operational decision models prevent paralysis-by-analysis and ensure decisive warning escalation under crisis conditions."
  },
  {
    id: "M18",
    title: "Radar Artifacts, Ground Clutter & Anomalous Propagation (AP)",
    category: "Functional: DWR",
    duration: "40 mins",
    level: "Advanced",
    xpReward: 50,
    shortDesc: "Differentiating biological echoes, sea clutter, AP ducting, sun spikes, and velocity folding from true rain.",
    overview: "Learn to identify and filter non-meteorological echoes on radar displays, including ground clutter, sea clutter, chaff, bird migrations, beam blockage, and super-refraction anomalies.",
    competencyVector: "Functional: Radar Calibration",
    syllabus: [
      "Super-Refraction, Sub-Refraction & Atmospheric Ducting Mechanics",
      "Dual-Polarization Diagnostics: Differential Reflectivity (ZDR) & Correlation Coefficient (CC)",
      "Zero-Velocity Ground Clutter Filtering & Notch Filters",
      "Distinguishing Anomalous Propagation (AP) from Severe Mesoscale Storms"
    ],
    operationalTakeaway: "Mastery of radar artifacts prevents costly false alarms caused by non-meteorological return signals."
  },
  {
    id: "M19",
    title: "Lightning Location Networks (LLN) & Thunderstorm Early Warning",
    category: "Domain: Severe Weather",
    duration: "35 mins",
    level: "Intermediate",
    xpReward: 50,
    shortDesc: "VLF/LF electromagnetic sensors, cloud-to-ground vs intra-cloud strikes, Damini app, and lightning jumps.",
    overview: "Lightning causes thousands of rural casualties annually in India. Learn how IMD's Lightning Location Network detects strike currents and how rapid lightning jump algorithms signal tornadic storms.",
    competencyVector: "Domain: Severe Storms Dynamics",
    syllabus: [
      "Physics of Thundercloud Electrification & Charge Separation",
      "Time-of-Arrival (TOA) and Magnetic Direction Finding (MDF) Systems",
      "The 'Lightning Jump' Algorithm: Precursor to Hail and Microbursts",
      "Integration with Damini App & Panchayati Raj Early Warning Broadcasts"
    ],
    operationalTakeaway: "A detected lightning jump gives a 15-25 minute jump-start on severe downdraft and hail touchdown alerts."
  },
  {
    id: "M20",
    title: "Coastal Storm Surge Modeling & Inundation Forecasting",
    category: "Domain: Cyclone Forecasting",
    duration: "50 mins",
    level: "Advanced",
    xpReward: 50,
    shortDesc: "INCOIS-IMD joint storm surge model, astronomical tides, coastal bathymetry, and evacuation zone mapping.",
    overview: "Most cyclone casualties historically stem from sea water inundation. Study shallow water equations, central pressure deficits, coastal shelf bathymetry, and total water level predictions.",
    competencyVector: "Domain: Cyclone Forecasting",
    syllabus: [
      "Storm Surge Physics: Inverse Barometer Effect & Wind Stress Setup",
      "Astronomical Tide Superposition: Astronomical High Tide vs Low Tide Timing",
      "IIT-D Storm Surge Model & INCOIS Coastal Inundation Predictions",
      "Demarcating District Evacuation Zones Based on Inundation Depth Contours"
    ],
    operationalTakeaway: "Accurate storm surge modeling identifies vulnerable coastal strips requiring pre-landfall mandatory evacuation."
  },
  {
    id: "M21",
    title: "Urban Micro-Climate & High-Density AWS Network Operations",
    category: "Functional: Observations",
    duration: "40 mins",
    level: "Foundational",
    xpReward: 50,
    shortDesc: "Urban Heat Island (UHI) effects, automated weather stations (AWS), tipping bucket rain gauges, and QC flags.",
    overview: "Metropolitan cities experience severe localized flash flooding and heat island extremes. Learn calibration, telemetry, and automated quality control flags for high-density municipal AWS networks.",
    competencyVector: "Functional: Surface Observations",
    syllabus: [
      "Urban Heat Island Phenomenon & Convective Precipitation Enhancement",
      "AWS Sensor Suites: Optical Rain Gauges, Sonic Anemometers, Humidity Probes",
      "Real-Time Data Quality Flags: Range, Step, Persistence, and Spatial Consistency Checks",
      "Integration with Municipal Urban Flood Management Systems"
    ],
    operationalTakeaway: "High-density AWS networks combined with radar SRI provide street-level waterlogging alerts for smart city emergency centers."
  },
  {
    id: "M22",
    title: "Operational Quality Management & WMO Technical Regulations Compliance",
    category: "Behavioural: Compliance",
    duration: "35 mins",
    level: "Foundational",
    xpReward: 50,
    shortDesc: "ISO 9001:2015 standards, WMO-No. 49 guidelines, competency verification, and post-event audit dossiers.",
    overview: "Ensure operational adherence to international World Meteorological Organization (WMO) benchmarks and national quality standards for meteorological services.",
    competencyVector: "Behavioural: Compliance & Standards",
    syllabus: [
      "WMO-No. 49 Technical Regulations & WMO Competency Frameworks",
      "ISO 9001:2015 Quality Management Systems in Aviation Weather Stations",
      "Post-Event Verification Metrics: CSI, POD, FAR, and Brier Score",
      "Preparation of Official Departmental Audit Dossiers and Continuous Improvement"
    ],
    operationalTakeaway: "Standardized quality management ensures institutional accountability, audit readiness, and consistent operational excellence."
  }
];
