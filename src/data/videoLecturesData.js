// Curated Video Lectures for Capacity Connect Earth Sciences & Meteorological Modules
export const DEFAULT_VIDEO_LECTURES = [
  {
    id: "lec_01",
    moduleId: "M01",
    moduleTitle: "Synoptic Meteorology & Surface Chart Analysis",
    title: "Surface Isobaric Analysis & Trough Identification Masterclass",
    instructor: "Dr. Arvind Rao",
    instructorRole: "Senior Radar Trainer",
    duration: "24 mins",
    videoLengthSeconds: 1440,
    difficulty: "Foundational",
    views: 342,
    likes: 128,
    avgRating: 4.9,
    description: "Learn systematic MSLP chart plotting, isobaric geometry at 4 hPa intervals, and distinguishing monsoon troughs from synoptic depressions.",
    topics: ["MSLP Chart Reading", "Monsoon Trough Mechanics", "Thermal Wind & Steering Flows", "SOP Chart Citations"],
    feedbacks: [
      {
        id: "fb_101",
        author: "Officer Raghav Kumar",
        role: "trainee",
        station: "Delhi NCR Radar Command",
        rating: 5,
        date: "3 days ago",
        comment: "The practical chart walkthrough on identifying western disturbances gave me total clarity for the synoptic quiz."
      },
      {
        id: "fb_102",
        author: "Prof. Meera Kulkarni",
        role: "trainer",
        station: "Bay of Bengal Cyclone Centre",
        rating: 5,
        date: "1 week ago",
        comment: "Excellent pedagogical structure. Standard WMO guidelines strictly adhered to."
      }
    ]
  },
  {
    id: "lec_02",
    moduleId: "M02",
    moduleTitle: "Atmospheric Thermodynamics & Skew-T Log-P Analysis",
    title: "Sounding Diagnostics: CAPE, CIN & Severe Convective Triggers",
    instructor: "Prof. Meera Kulkarni",
    instructorRole: "Cyclone Operations Trainer",
    duration: "28 mins",
    videoLengthSeconds: 1680,
    difficulty: "Intermediate",
    views: 418,
    likes: 184,
    avgRating: 4.8,
    description: "Detailed dissection of Skew-T Log-P diagrams. Calculating CAPE exceeding 2500 J/kg, analyzing convective inhibition lids, and estimating severe hail probability.",
    topics: ["Skew-T Thermodynamics", "LFC & LCL Heights", "Severe Hail Sounding Signatures", "Radiational Inversion Break"],
    feedbacks: [
      {
        id: "fb_201",
        author: "Officer Sneha Deshmukh",
        role: "trainee",
        station: "Mumbai Coastal Radar",
        rating: 5,
        date: "5 days ago",
        comment: "The visual difference between capping inversion and free convection was explained brilliantly."
      }
    ]
  },
  {
    id: "lec_03",
    moduleId: "M03",
    moduleTitle: "Doppler Weather Radar (DWR) Operating Principles",
    title: "Doppler Dilemma: PRF, Velocity Aliasing & Nyquist De-Aliasing",
    instructor: "Dr. Arvind Rao",
    instructorRole: "Senior Radar Trainer",
    duration: "32 mins",
    videoLengthSeconds: 1920,
    difficulty: "Advanced",
    views: 520,
    likes: 240,
    avgRating: 5.0,
    description: "Deep dive into pulse repetition frequency (PRF), Doppler velocity folding, Nyquist limits, and staggered PRF algorithms used in IMD S-Band Doppler radars.",
    topics: ["Doppler Shift Equation", "Velocity Fold Geometry", "Dual-PRF Unfolding", "Rayleigh Scattering in Heavy Rain"],
    feedbacks: [
      {
        id: "fb_301",
        author: "Officer Raghav Kumar",
        role: "trainee",
        station: "Delhi NCR Radar Command",
        rating: 5,
        date: "Yesterday",
        comment: "This is hands-down the best Doppler radar lecture. The velocity dipole demo solved all my questions about TVS signatures."
      },
      {
        id: "fb_302",
        author: "Officer Alok Verma",
        role: "trainee",
        station: "Kolkata Doppler Radar",
        rating: 5,
        date: "2 days ago",
        comment: "Super clear explanation on how staggered PRF extends unambiguous velocity range!"
      }
    ]
  },
  {
    id: "lec_04",
    moduleId: "M05",
    moduleTitle: "Severe Convective Storms, Mesocyclones & Nowcasting",
    title: "Tactical Nowcasting: Hook Echoes, BWER & Tornado Vortex Signatures",
    instructor: "Dr. Ananya Sharma",
    instructorRole: "Senior Doppler Radar Trainer",
    duration: "26 mins",
    videoLengthSeconds: 1560,
    difficulty: "Advanced",
    views: 489,
    likes: 215,
    avgRating: 4.9,
    description: "Operational decision making under 15-minute lead times. Identifying Bounded Weak Echo Regions (BWER), hook echoes, and issuing high-impact nowcast alerts.",
    topics: ["Mesocyclone Rotation Core", "BWER Identification", "VIL Density Estimation", "CAP Emergency Protocol"],
    feedbacks: [
      {
        id: "fb_401",
        author: "Officer Priya Nair",
        role: "trainee",
        station: "Chennai Coastal Station",
        rating: 5,
        date: "4 days ago",
        comment: "The case study on the Odisha supercell nowcast was thrilling and full of tactical wisdom."
      }
    ]
  },
  {
    id: "lec_05",
    moduleId: "M07",
    moduleTitle: "Tropical Cyclone Structure, Eye Dynamics & Intensity",
    title: "Cyclone Eye Wall Replacement & Dvorak T-Number Estimation",
    instructor: "Prof. Meera Kulkarni",
    instructorRole: "Cyclone Operations Trainer",
    duration: "35 mins",
    videoLengthSeconds: 2100,
    difficulty: "Advanced",
    views: 610,
    likes: 310,
    avgRating: 4.9,
    description: "Comprehensive operational analysis of tropical cyclone vortex dynamics, double eye-wall replacement cycles, radar spiral rainband tracking, and Dvorak technique.",
    topics: ["Dvorak Satellite Curve Analysis", "Eye Wall Replacement Cycles", "Maximum Sustained Wind Radius", "Storm Surge Potential"],
    feedbacks: [
      {
        id: "fb_501",
        author: "Officer Raghav Kumar",
        role: "trainee",
        station: "Delhi NCR Radar Command",
        rating: 5,
        date: "6 days ago",
        comment: "Watching the radar sweep of Cyclone Fani while Prof. Kulkarni explained concentric eye walls was incredible."
      }
    ]
  },
  {
    id: "lec_06",
    moduleId: "M14",
    moduleTitle: "Hydrometeorology & Basin Flash Flood Guidance (FFGS)",
    title: "Radar Quantitative Precipitation Estimation (QPE) Calibration",
    instructor: "Dr. Arvind Rao",
    instructorRole: "Senior Radar Trainer",
    duration: "22 mins",
    videoLengthSeconds: 1320,
    difficulty: "Intermediate",
    views: 295,
    likes: 112,
    avgRating: 4.7,
    description: "Techniques for calibrating radar reflectivity Z-R relationships against automated rain gauge (ARG) telemetry to generate catchment-level flash flood guidance.",
    topics: ["Marshall-Palmer Z-R Equations", "Bright Band Contamination", "Rain Gauge Bias Adjustment", "CWC Joint Protocols"],
    feedbacks: [
      {
        id: "fb_601",
        author: "Officer Amit Patel",
        role: "trainee",
        station: "Ahmedabad Radar Station",
        rating: 5,
        date: "1 week ago",
        comment: "Great session on adjusting the Z-R coefficient for heavy monsoon convective rain."
      }
    ]
  }
];
