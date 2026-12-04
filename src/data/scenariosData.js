// 4 Interactive Meteorological Operational Scenarios
export const WEATHER_SCENARIOS = [
  {
    id: "scen_1",
    title: "Severe Thunderstorm & Hailstorm Tracking",
    threatType: "Supercell Convective Cell with Mesocyclone",
    sector: "Sector 4 - Delhi NCR & Western UP",
    productFocus: "PPI-Z (Reflectivity) & PPI-V (Radial Velocity)",
    timePressureSeconds: 60,
    radarCharacteristics: {
      maxReflectivity: "66 dBZ (Core aloft > 55 dBZ extending to 11 km)",
      radialVelocity: "+28 m/s (Outbound) adjacent to -26 m/s (Inbound)",
      spectrumWidth: "7.8 m/s (Severe Turbulence)",
      signature: "Pronounced Hook Echo on South-West Flank with Bounded Weak Echo Region (BWER)"
    },
    context: "A rapidly intensifying convective cell has developed 45 km SW of the primary urban center, moving ENE at 55 km/h. Reflectivity at 1.5° elevation has jumped from 42 dBZ to 66 dBZ in the last two volume scans (10 minutes). Aircraft inbound to Sector 4 airport report severe moderate-to-severe chop.",
    questions: [
      {
        id: "q1",
        stage: "Stage 1: Signature Diagnosis",
        prompt: "You observe a 66 dBZ reflectivity core penetrating above the 0°C freezing level (4.5 km) alongside a tight velocity couplet and hook echo. What is your diagnosis?",
        options: [
          { text: "A routine pre-monsoon heat thunderstorm with no severe hail risk.", isCorrect: false },
          { text: "A severe supercell thunderstorm capable of generating large damaging hail (> 2.5 cm) and destructive straight-line downdrafts.", isCorrect: true },
          { text: "Anomalous propagation ground clutter caused by nocturnal inversion.", isCorrect: false }
        ],
        rationale: "Reflectivity > 55-60 dBZ penetrating deep above the melting level with a hook echo is the hallmark of a severe supercell with large hail."
      },
      {
        id: "q2",
        stage: "Stage 2: Operational Action Escalation",
        prompt: "With the supercell 35 km away and advancing at 55 km/h toward high-density suburban areas, what is your immediate operational warning action under IMD SOP?",
        options: [
          { text: "Wait for 2 more radar volume scans (12 minutes) to confirm whether reflectivity decays.", isCorrect: false },
          { text: "Issue an immediate RED ALERT Nowcast bulletin with 3-hour validity; trigger NDMA CAP cell broadcast for hailstorm and 80+ km/h squalls; advise airport traffic management.", isCorrect: true },
          { text: "Issue a routine green bulletin advising farmers to resume field spraying.", isCorrect: false }
        ],
        rationale: "IMD Nowcast SOP mandates immediate Red Alert escalation when radar reflectivity > 55 dBZ exhibits rotational velocity signatures within 45 minutes of urban impact."
      }
    ],
    technicalCitation: "India Meteorological Department (IMD) - SOP for Severe Weather Forecasting and Warning Services",
    xpReward: 100
  },
  {
    id: "scen_2",
    title: "Category 4 Cyclonic Storm Landfall Simulation",
    threatType: "Very Severe Cyclonic Storm (VSCS) with Eyewall Replacement",
    sector: "East Coast - Odisha / North Andhra Coastal Corridor",
    productFocus: "PPI-Z, PPI-V, and PAC (Precipitation Accumulation)",
    timePressureSeconds: 75,
    radarCharacteristics: {
      maxReflectivity: "58 dBZ in Inner Eyewall, 48 dBZ in Concentric Outer Band",
      radialVelocity: "+46 m/s / -48 m/s (Gale-force maximum sustained winds 175 km/h)",
      signature: "Double Eyewall Signature with 28 km Inner Eye Diameter and Asymmetric Rainbands"
    },
    context: "A Very Severe Cyclonic Storm has moved within 180 km of the Gopalpur radar site. Coastal AWS stations report pressure drops of 3.2 hPa/hr. Radar scans reveal a concentric double eye-wall replacement cycle underway, which will temporarily modulate core wind radius and peak gust distribution.",
    questions: [
      {
        id: "q1",
        stage: "Stage 1: Center-Fixing & Structure",
        prompt: "On the 0.5° PPI-Z product, how do you locate the meteorological center of the cyclone when the inner eyewall is partially eroded during replacement?",
        options: [
          { text: "Assume the center is at the point of highest rainfall accumulation on land.", isCorrect: false },
          { text: "Fit logarithmic spirals to primary rainbands and identify the geometric centroid of the wind-circulation zero-velocity line on PPI-V.", isCorrect: true },
          { text: "Select the highest cloud top altitude detected on satellite IR.", isCorrect: false }
        ],
        rationale: "Combining spiral band geometry with the zero-velocity dipole axis on PPI-V allows radar center-fixes to within 5-10 km accuracy."
      },
      {
        id: "q2",
        stage: "Stage 2: Storm Surge & Evacuation Mandate",
        prompt: "Astronomical high tide occurs at 18:30 IST. Your projected landfall timing is 19:15 IST with central pressure deficit of 42 hPa. What storm surge directive must be coordinated with SDRF?",
        options: [
          { text: "Advise that astronomical tide and storm surge will cancel each other out.", isCorrect: false },
          { text: "Warn that surge peak (3.5 to 4.5 m) coincides dangerously with high astronomical tide, necessitating immediate mandatory evacuation of low-lying coastal belts within 25 km of landfall point.", isCorrect: true },
          { text: "Delay evacuation until coastal sea walls show first signs of overtopping.", isCorrect: false }
        ],
        rationale: "Superposition of peak storm surge onto astronomical high tide produces extreme total water levels, requiring completed evacuations 6 hours before landfall."
      }
    ],
    technicalCitation: "India Meteorological Department (IMD) - SOP for Cyclone Warning Services in India",
    xpReward: 100
  },
  {
    id: "scen_3",
    title: "Aviation Wind Shear & Runway Couplet Alert",
    threatType: "Terminal Microburst & Low-Level Wind Shear (LLWAS)",
    sector: "International Airport Runway 27 Approach Path",
    productFocus: "PPI-V (Radial Velocity) & Spectrum Width (SW)",
    timePressureSeconds: 45,
    radarCharacteristics: {
      maxReflectivity: "38 dBZ (Moderate rain shaft directly over touchdown zone)",
      radialVelocity: "-18 m/s (Inbound) shifting to +22 m/s (Outbound) over a 2.2 km distance",
      spectrumWidth: "6.5 m/s",
      signature: "Symmetric Divergent Outflow Couplet centered 1.2 nautical miles from runway threshold"
    },
    context: "A commercial jet is on 3-mile final approach for Runway 27. Terminal radar reveals a rapid downdraft hitting ground level, generating a 40-knot total wind velocity differential across the runway threshold glide path.",
    questions: [
      {
        id: "q1",
        stage: "Stage 1: Velocity Differential Assessment",
        prompt: "The radial velocity jump is ΔV = 40 knots across 2.2 km (approx 1.2 nautical miles) within 800 ft AGL. Does this meet the ICAO criteria for Microburst Wind Shear?",
        options: [
          { text: "No, wind shear requires at least 80 knots differential.", isCorrect: false },
          { text: "Yes, any horizontal velocity differential >= 30 knots across <= 4 km qualifies as a dangerous Microburst.", isCorrect: true },
          { text: "No, because the reflectivity is only 38 dBZ, meaning it is harmless rain.", isCorrect: false }
        ],
        rationale: "ICAO and IMD define a microburst as a divergent wind shear with differential >= 30 knots across a distance of 4 km or less near aerodromes."
      },
      {
        id: "q2",
        stage: "Stage 2: ATC Warning Execution",
        prompt: "What is your immediate mandatory action via the direct hotline to Aerodrome Control Tower (TWR)?",
        options: [
          { text: "Transmit immediate Microburst Alert with gain-then-loss airspeed warning for Runway 27 approach, recommending immediate go-around / missed approach.", isCorrect: true },
          { text: "Wait for the approaching aircraft to land and ask the captain if they experienced turbulence.", isCorrect: false },
          { text: "Send an email to the airline scheduling department for review next morning.", isCorrect: false }
        ],
        rationale: "Low-level microbursts cause catastrophic loss of lift during flare; immediate tower transmission enables pilots to execute a go-around before entering downdraft."
      }
    ],
    technicalCitation: "India Meteorological Department (IMD) - SOP for Aviation Meteorological Services & ICAO Annex 3",
    xpReward: 100
  },
  {
    id: "scen_4",
    title: "Flash Flood Heavy Rainfall Intensity (SRI)",
    threatType: "Urban Flash Flooding & Cloudburst Rain Rates",
    sector: "Metro Catchment Basin & Sloped River Sub-basin",
    productFocus: "SRI (Surface Rainfall Intensity) & PAC (Precipitation Accumulation)",
    timePressureSeconds: 50,
    radarCharacteristics: {
      maxReflectivity: "52 dBZ quasi-stationary convective cluster",
      sriValue: "88 mm/hr over urban river catchment",
      pacValue: "112 mm accumulated in past 90 minutes",
      signature: "Training convective cells (Echo training along stationary convergence line)"
    },
    context: "A stationary convergence line has locked multiple intense rain cores over an urban metropolitan basin with high soil saturation (92% antecedent soil moisture). The municipal stormwater drainage system capacity is rated at 25 mm/hr.",
    questions: [
      {
        id: "q1",
        stage: "Stage 1: Flash Flood Guidance (FFG) Exceedance",
        prompt: "The 3-hour Flash Flood Guidance (FFG) threshold for this basin is 45 mm. Cumulative radar PAC has reached 112 mm in 90 minutes with SRI at 88 mm/hr. What does this hydrologic deficit indicate?",
        options: [
          { text: "The soil has ample capacity to absorb additional runoff.", isCorrect: false },
          { text: "Rainfall has exceeded the bankfull threshold by over 240%, guaranteeing rapid inundation of low-lying urban sectors and flash flooding of storm drains.", isCorrect: true },
          { text: "Infiltration rates will increase proportionally to eliminate surface water.", isCorrect: false }
        ],
        rationale: "When radar precipitation significantly exceeds FFG, surface runoff ratio approaches 100%, causing severe flash floods in paved urban catchments."
      },
      {
        id: "q2",
        stage: "Stage 2: Municipal & Disaster Alert Routing",
        prompt: "How should this warning be framed to Municipal Disaster Management & State Police under IMD SOP?",
        options: [
          { text: "Send a standard bulletin that light-to-moderate showers are occurring.", isCorrect: false },
          { text: "Issue Flash Flood Red Alert with specific catchment inundation zones, advising closure of underpasses, evacuation of riverbank settlements, and traffic diversions.", isCorrect: true },
          { text: "Wait until the river gauge confirms water levels have breached danger level before alerting civil authorities.", isCorrect: false }
        ],
        rationale: "Radar SRI provides 1-2 hours of advance lead time before downstream river gauge response; early action prevents underpass drownings and urban transit gridlock."
      }
    ],
    technicalCitation: "India Meteorological Department (IMD) - SOP for Hydrometeorological Services and Flash Flood Warning",
    xpReward: 100
  }
];
