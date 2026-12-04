// 10 Central Government Schemes for Opportunity Hub
// STRICT COMPLIANCE: Source-First Badge Policy & Mandatory Informational Disclaimer

export const SCHEME_TABS = [
  { id: "all", label: "All Central Schemes (10)" },
  { id: "training", label: "Skill Training & Upskilling" },
  { id: "apprenticeship", label: "Apprenticeship & Stipends" },
  { id: "employment", label: "Employment & Career Fairs" },
  { id: "entrepreneurship", label: "Entrepreneurship & Self-Employment" }
];

export const GOVERNMENT_SCHEMES = [
  {
    id: "pmkvy",
    title: "Pradhan Mantri Kaushal Vikas Yojana (PMKVY 4.0)",
    shortName: "PMKVY 4.0",
    categoryTab: "training",
    tagline: "Short-term technical skill training, reskilling, and future-tech certifications.",
    ministry: "Ministry of Skill Development & Entrepreneurship (MSDE)",
    lastVerified: "15/08/2024",
    officialUrl: "https://www.pmkvyofficial.org",
    eligibilityCriteria: {
      minAge: 15,
      maxAge: 59,
      allowedEducation: ["10th", "12th", "Diploma", "B.Sc", "Graduate"],
      categories: ["General", "OBC", "SC", "ST", "EWS"],
      regions: ["Urban", "Rural"]
    },
    keyBenefits: [
      "100% Free of cost training in emerging tech (AI, IoT, Drone tech, GIS)",
      "NSQF-aligned certification recognized across public and private sectors",
      "Assessment fee coverage and post-placement assistance"
    ],
    stipendOrFunding: "Govt-Funded Training + Assessment Fee Reimbursement",
    relevanceToMeteo: "Provides foundational electronics, IoT telemetry, and GIS mapping certifications crucial for meteorological sensor station technicians.",
    mandatoryDisclaimer: "Based on profile data, you may meet criteria. Verify on official guidelines before applying."
  },
  {
    id: "naps",
    title: "National Apprenticeship Promotion Scheme (NAPS)",
    shortName: "NAPS",
    categoryTab: "apprenticeship",
    tagline: "On-the-job training in industrial and technical establishments with Direct Benefit Transfer (DBT) stipend.",
    ministry: "Ministry of Skill Development & Entrepreneurship (MSDE)",
    lastVerified: "20/07/2024",
    officialUrl: "https://www.apprenticeshipindia.gov.in",
    eligibilityCriteria: {
      minAge: 14,
      maxAge: 40,
      allowedEducation: ["10th", "12th", "ITI", "Diploma", "Graduate"],
      categories: ["General", "OBC", "SC", "ST", "EWS"],
      regions: ["Urban", "Rural"]
    },
    keyBenefits: [
      "Direct Benefit Transfer (DBT) up to ₹1,500/month by Govt of India directly to trainee bank account",
      "Hands-on shop floor and sensor instrumentation training",
      "National Apprenticeship Certificate (NAC) upon completion"
    ],
    stipendOrFunding: "Monthly Industry Stipend + up to ₹1,500/mo DBT Govt Support",
    relevanceToMeteo: "Apprenticeship placements available in electronics, radar hardware maintenance, and data telemetry firms.",
    mandatoryDisclaimer: "Based on profile data, you may meet criteria. Verify on official guidelines before applying."
  },
  {
    id: "nats",
    title: "National Apprenticeship Training Scheme (NATS)",
    shortName: "NATS 2.0",
    categoryTab: "apprenticeship",
    tagline: "Structured 1-year apprenticeship for Engineering, Science & Diploma graduates.",
    ministry: "Ministry of Education (MoE)",
    lastVerified: "10/08/2024",
    officialUrl: "https://nats.education.gov.in",
    eligibilityCriteria: {
      minAge: 18,
      maxAge: 35,
      allowedEducation: ["Diploma", "B.Sc", "Graduate", "B.Tech"],
      categories: ["General", "OBC", "SC", "ST", "EWS"],
      regions: ["Urban", "Rural"]
    },
    keyBenefits: [
      "Prescribed stipend of ₹9,000/month for Graduate Apprentices (B.Sc/B.Tech)",
      "Prescribed stipend of ₹8,000/month for Diploma Technician Apprentices",
      "50% stipend reimbursed by Government of India via DBT"
    ],
    stipendOrFunding: "₹9,000/mo (Graduates) | ₹8,000/mo (Diploma) Prescribed Rate",
    relevanceToMeteo: "Ideal for Earth Sciences, Physics, Electronics, and Computer Science graduates seeking institutional experience at research labs and radar stations.",
    mandatoryDisclaimer: "Based on profile data, you may meet criteria. Verify on official guidelines before applying."
  },
  {
    id: "futureskills",
    title: "FutureSkills PRIME (AI & Emerging Technology)",
    shortName: "FutureSkills PRIME",
    categoryTab: "training",
    tagline: "B2C re-skilling initiative for AI, Big Data, Cloud Computing, and Cybersecurity.",
    ministry: "Ministry of Electronics & Information Technology (MeitY) & NASSCOM",
    lastVerified: "01/08/2024",
    officialUrl: "https://futureskillsprime.in",
    eligibilityCriteria: {
      minAge: 18,
      maxAge: 45,
      allowedEducation: ["Diploma", "B.Sc", "Graduate", "B.Tech"],
      categories: ["General", "OBC", "SC", "ST", "EWS"],
      regions: ["Urban", "Rural"]
    },
    keyBenefits: [
      "Government-subsidized certification incentive up to 50% for eligible candidates",
      "Industry-recognized pathways in Big Data Analytics and Numerical Modeling",
      "Free foundational courses and self-paced diagnostic assessments"
    ],
    stipendOrFunding: "Up to 50% Course Fee Incentive / Govt Subsidy",
    relevanceToMeteo: "Directly bridges skills needed for Python meteorological data analytics, NetCDF/GRIB file processing, and machine learning nowcasting.",
    mandatoryDisclaimer: "Based on profile data, you may meet criteria. Verify on official guidelines before applying."
  },
  {
    id: "ncs",
    title: "National Career Service (NCS) Portal",
    shortName: "NCS Portal",
    categoryTab: "employment",
    tagline: "National digital gateway for job matching, online career fairs, and counselor bookings.",
    ministry: "Ministry of Labour & Employment",
    lastVerified: "25/08/2024",
    officialUrl: "https://www.ncs.gov.in",
    eligibilityCriteria: {
      minAge: 18,
      maxAge: 55,
      allowedEducation: ["10th", "12th", "Diploma", "B.Sc", "Graduate"],
      categories: ["General", "OBC", "SC", "ST", "EWS"],
      regions: ["Urban", "Rural"]
    },
    keyBenefits: [
      "Free access to over 3.5 million registered job vacancies across public and private sectors",
      "Participate in physical and virtual job fairs without registration fees",
      "Personalized career counseling and skill gap diagnostics via Model Career Centers"
    ],
    stipendOrFunding: "Free Public Career Matching & Placement Portal",
    relevanceToMeteo: "Direct matching with meteorological instrument manufacturers, renewable energy wind/solar forecasters, and airport ground ops.",
    mandatoryDisclaimer: "Based on profile data, you may meet criteria. Verify on official guidelines before applying."
  },
  {
    id: "pmdaksh",
    title: "Pradhan Mantri Dakshta Aur Kushalta Sampann Hitgrahi (PM-DAKSH)",
    shortName: "PM-DAKSH",
    categoryTab: "training",
    tagline: "Targeted free upskilling and long-term skill training for SC, OBC, EWS, DNT & Safai Karamcharis.",
    ministry: "Ministry of Social Justice & Empowerment",
    lastVerified: "05/07/2024",
    officialUrl: "https://pmdaksh.dosje.gov.in",
    eligibilityCriteria: {
      minAge: 18,
      maxAge: 45,
      allowedEducation: ["8th", "10th", "12th", "Graduate"],
      categories: ["SC", "OBC", "EWS"],
      regions: ["Urban", "Rural"]
    },
    keyBenefits: [
      "100% free skill training programs in modern vocational trades",
      "Wage compensation stipend of ₹1,000/month to trainees with 80%+ attendance",
      "Assessment and certification by Sector Skill Councils"
    ],
    stipendOrFunding: "₹1,000 to ₹1,500/month attendance stipend + Free Training",
    relevanceToMeteo: "Empowers youth from marginalized backgrounds to enter technical vocations including renewable energy and sensor maintenance.",
    mandatoryDisclaimer: "Based on profile data, you may meet criteria. Verify on official guidelines before applying."
  },
  {
    id: "jss",
    title: "Jan Shikshan Sansthan (JSS)",
    shortName: "JSS Scheme",
    categoryTab: "training",
    tagline: "Community-based vocational training at the doorstep of non-literate and neo-literate rural youth.",
    ministry: "Ministry of Skill Development & Entrepreneurship (MSDE)",
    lastVerified: "18/06/2024",
    officialUrl: "https://jss.gov.in",
    eligibilityCriteria: {
      minAge: 15,
      maxAge: 45,
      allowedEducation: ["Non-Formal", "8th", "10th", "12th"],
      categories: ["General", "OBC", "SC", "ST", "EWS"],
      regions: ["Rural"]
    },
    keyBenefits: [
      "Decentralized local vocational training without requiring formal degrees",
      "Focus on rural women, youth, and cottage cluster skills",
      "Nominal or zero course fees with localized curriculum"
    ],
    stipendOrFunding: "Community Funded / Near-Zero Fee Structure",
    relevanceToMeteo: "Enables rural grassroots volunteers to operate village automatic rain gauges and disseminate DAMU agro-advisories.",
    mandatoryDisclaimer: "Based on profile data, you may meet criteria. Verify on official guidelines before applying."
  },
  {
    id: "ddugky",
    title: "Deen Dayal Upadhyaya Grameen Kaushalya Yojana (DDU-GKY)",
    shortName: "DDU-GKY",
    categoryTab: "entrepreneurship",
    tagline: "Placement-linked skill program exclusively dedicated to rural poor youth with guaranteed minimum wage.",
    ministry: "Ministry of Rural Development (MoRD)",
    lastVerified: "12/07/2024",
    officialUrl: "https://ddugky.gov.in",
    eligibilityCriteria: {
      minAge: 15,
      maxAge: 35,
      allowedEducation: ["8th", "10th", "12th", "Diploma"],
      categories: ["General", "OBC", "SC", "ST", "EWS"],
      regions: ["Rural"]
    },
    keyBenefits: [
      "Mandatory minimum 70% placement commitment with formal appointment letters",
      "Free residential accommodation, uniforms, and learning materials",
      "Post-placement support allowance of ₹1,000 to ₹3,000/month for up to 6 months"
    ],
    stipendOrFunding: "Free Residential Training + Post-Placement Support Allowance",
    relevanceToMeteo: "Develops field technical workforce for rural telemetry towers, automated agro-AWS nodes, and soil moisture stations.",
    mandatoryDisclaimer: "Based on profile data, you may meet criteria. Verify on official guidelines before applying."
  },
  {
    id: "rseti",
    title: "Rural Self Employment Training Institutes (RSETI)",
    shortName: "RSETI",
    categoryTab: "entrepreneurship",
    tagline: "Bank-led entrepreneurship development training with direct credit linkage support.",
    ministry: "Ministry of Rural Development (MoRD) & Lead Banks",
    lastVerified: "22/08/2024",
    officialUrl: "https://naredco.in",
    eligibilityCriteria: {
      minAge: 18,
      maxAge: 50,
      allowedEducation: ["8th", "10th", "12th", "Graduate"],
      categories: ["General", "OBC", "SC", "ST", "EWS"],
      regions: ["Rural"]
    },
    keyBenefits: [
      "Intensive short-term self-employment entrepreneurship courses",
      "Direct bank credit linkage assistance under MUDRA and PMEGP loans",
      "2-year handholding support post-training to ensure business viability"
    ],
    stipendOrFunding: "Free Training + PMEGP / MUDRA Loan Facilitation",
    relevanceToMeteo: "Supports aspiring agri-tech entrepreneurs starting precision farming, drone crop-spraying, and micro-weather advisory startups.",
    mandatoryDisclaimer: "Based on profile data, you may meet criteria. Verify on official guidelines before applying."
  },
  {
    id: "daynulm",
    title: "Deendayal Antyodaya Yojana - National Urban Livelihoods Mission (DAY-NULM)",
    shortName: "DAY-NULM",
    categoryTab: "entrepreneurship",
    tagline: "Urban poverty alleviation via skill training and micro-enterprise financial interest subventions.",
    ministry: "Ministry of Housing & Urban Affairs (MoHUA)",
    lastVerified: "30/07/2024",
    officialUrl: "https://nulm.gov.in",
    eligibilityCriteria: {
      minAge: 18,
      maxAge: 45,
      allowedEducation: ["10th", "12th", "Diploma", "Graduate"],
      categories: ["General", "OBC", "SC", "ST", "EWS"],
      regions: ["Urban"]
    },
    keyBenefits: [
      "Interest subsidy (subvention over 7% rate of interest) on bank loans up to ₹2 Lakhs for individual micro-enterprises",
      "Employment through Skills Training & Placement (EST&P)",
      "Urban Self-Help Group (SHG) bank linkage support"
    ],
    stipendOrFunding: "Interest Subvention on Micro-Loans + Free EST&P Training",
    relevanceToMeteo: "Aids urban emergency volunteer groups and small tech enterprises providing smart city storm-drain monitoring services.",
    mandatoryDisclaimer: "Based on profile data, you may meet criteria. Verify on official guidelines before applying."
  }
];

export const WORKFLOW_PIPELINE_STEPS = [
  { step: 1, title: "Profile Creation", desc: "User inputs qualification, age, location, and role track preferences." },
  { step: 2, title: "Competency Mapping", desc: "FRAC 3-vector evaluation benchmarked against operational standards." },
  { step: 3, title: "Skill Gap Analysis", desc: "Dynamic radar spider chart isolates specific operational deficits." },
  { step: 4, title: "Recommended Courses", desc: "Personalized routing into 22 Capacity Connect micro-modules." },
  { step: 5, title: "Simulators & Scenarios", desc: "Hands-on DWR radar sweeps and emergency weather decision trees." },
  { step: 6, title: "IMD Verified Assessments", desc: "15 government-verified quiz modules with instant SOP citations." },
  { step: 7, title: "Certificate Record", desc: "Tamper-proof digital skill transcript generated for portfolio review." },
  { step: 8, title: "Scheme Matching", desc: "Engine matches profile to central schemes (PMKVY, NATS, FutureSkills)." },
  { step: 9, title: "Official Application", desc: "Seamless navigation to official ministry portals with verified links." },
  { step: 10, title: "NCS Employment Sync", desc: "Direct alignment with National Career Service and operational units." }
];
