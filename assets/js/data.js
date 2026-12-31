/* Content for the Projects and Certificates pages.
   To add a project: copy one line, put the picture in assets/projects/thumb (small)
   and assets/projects/full (large) under the same file name, and list that name in imgs.
   t = heading shown under the picture, c = category key, note = small grey line (optional),
   fit: 'contain' shows the whole picture (use it for maps and posters). */

window.PORTFOLIO = {
  projectCategories: [
    { key: 'gis', label: 'GIS and remote sensing' },
    { key: 'kazipur', label: 'Kazipur flood risk mapping' },
    { key: 'field', label: 'Research and fieldwork' },
    { key: 'training', label: 'Training and workshops' },
    { key: 'leadership', label: 'Leadership and events' }
  ],

  projects: [
    /* ---- GIS and remote sensing ---- */
    { c: 'gis', fit: 'contain', t: 'Land-Use and Land-Cover Change in Mymensingh District, 2000–2025', note: 'Six classified land-cover maps', imgs: ['mymensingh-lulc-2000-2025'] },
    { c: 'gis', fit: 'contain', t: 'Vegetation Dynamics in Dhaka: NDVI Comparison, 2000 vs 2024', note: 'Satellite-derived vegetation comparison', imgs: ['dhaka-ndvi'] },
    { c: 'gis', fit: 'contain', t: 'Stream Network and Watershed Analysis of the Dhaka Region', note: 'Stream order and watershed mapping', imgs: ['stream-network-analysis'] },
    { c: 'gis', fit: 'contain', t: 'Riverine Displacement Exposure Hotspots in Bangladesh', note: 'District-level exposure hotspots', imgs: ['riverine-displacement-exposure-bangladesh'] },
    { c: 'gis', fit: 'contain', t: 'Tracking Cyclone Aila, May 2009', note: 'Storm track and intensity stages', imgs: ['cyclone-aila-tracking'] },
    { c: 'gis', fit: 'contain', t: 'Vegetation Condition Index (VCI) of Dhaka, October–December 2024', imgs: ['vci-map'] },
    { c: 'gis', fit: 'contain', t: 'NDVI Vegetation Map of Hatiya Upazila', imgs: ['hatiya-ndvi-map'] },
    { c: 'gis', fit: 'contain', t: 'Distance-to-River Analysis of Noakhali', imgs: ['distance-to-river'] },
    { c: 'gis', fit: 'contain', t: 'Distance-to-Road Analysis of Kafrul, Dhaka', imgs: ['distance-to-road-kafrul'] },
    { c: 'gis', fit: 'contain', t: 'District-Wise Population Variation Across Bangladesh', imgs: ['bangladesh-population-variation'] },
    { c: 'gis', fit: 'contain', t: 'Thana Map of Magura', imgs: ['magura-thana-map'] },
    { c: 'gis', fit: 'contain', t: 'Campus Map of Patuakhali Science and Technology University', imgs: ['pstu-map'] },

    /* ---- Kazipur flood risk mapping ---- */
    { c: 'kazipur', fit: 'contain', t: 'Union Boundaries and Major Water Features of Kazipur Upazila', note: 'Client project, Brilliancy Research Limited', imgs: ['kazipur-union-boundaries-water-features'] },
    { c: 'kazipur', fit: 'contain', t: 'Elevation Map of Kazipur Upazila (SRTM-Derived DEM)', note: 'Base layer', imgs: ['elevation-map-of-kazipur-upazila-srtm-derived-dem'] },
    { c: 'kazipur', fit: 'contain', t: 'Slope Map of Kazipur Upazila', note: 'Base layer', imgs: ['kazipur-slope-map'] },
    { c: 'kazipur', fit: 'contain', t: 'Drainage Network and Flow Accumulation Map of Kazipur Upazila', note: 'Base layer', imgs: ['drainage-network-and-flow-accumulation-map-of-kazipur-upazila'] },
    { c: 'kazipur', fit: 'contain', t: 'Distance to Drainage Map of Kazipur Upazila', note: 'Base layer', imgs: ['drainage-proximity-distance-to-drainage-map'] },
    { c: 'kazipur', fit: 'contain', t: 'Annual Rainfall Distribution of Kazipur Upazila (2016)', note: 'Base layer', imgs: ['annual-rainfall-distribution-of-kazipur-upazila-2016'] },
    { c: 'kazipur', fit: 'contain', t: 'Surface Geology Map of Kazipur Upazila', note: 'Base layer', imgs: ['surface-geology-map-fig-12'] },
    { c: 'kazipur', fit: 'contain', t: 'Land-Use and Land-Cover Map of Kazipur Upazila (HRLULC 2023)', note: 'Base layer', imgs: ['hrlulc-2023-union'] },
    { c: 'kazipur', fit: 'contain', t: 'Population Density Map of Kazipur Upazila (WorldPop 2020)', note: 'Base layer', imgs: ['worldpop-2020-population-density'] },
    { c: 'kazipur', fit: 'contain', t: 'Elevation Hazard Index Map of Kazipur Upazila', note: 'Hazard', imgs: ['elevation-hazard-index-of-kazipur-upazila-map3'] },
    { c: 'kazipur', fit: 'contain', t: 'Slope Hazard Index Map of Kazipur Upazila', note: 'Hazard', imgs: ['slope-hazard-index-map'] },
    { c: 'kazipur', fit: 'contain', t: 'Distance-to-Water Hazard Index Map of Kazipur Upazila', note: 'Hazard', imgs: ['distance-to-water-hazard-index-map-fig-8'] },
    { c: 'kazipur', fit: 'contain', t: 'Flow-Accumulation Hazard Index Map of Kazipur Upazila', note: 'Hazard', imgs: ['flow-accumulation-hazard-index-map-fig-10'] },
    { c: 'kazipur', fit: 'contain', t: 'Surface-Geology Hazard Index Map of Kazipur Upazila', note: 'Hazard', imgs: ['surface-geology-hazard-index'] },
    { c: 'kazipur', fit: 'contain', t: 'Flood Hazard Classification of Kazipur Upazila: Baseline Equal-Weight Model', note: 'Hazard', imgs: ['flood-hazard-classification-of-kazipur-upazila'] },
    { c: 'kazipur', fit: 'contain', t: 'Final Continuous Flood Hazard Index (FHI) Map of Kazipur Upazila', note: 'Hazard', imgs: ['continuous-fhi'] },
    { c: 'kazipur', fit: 'contain', t: 'Final Flood Hazard Classification Map of Kazipur Upazila', note: 'Hazard', imgs: ['flood-hazard-classification-union'] },
    { c: 'kazipur', fit: 'contain', t: 'Population Exposure Index (PEI) Map of Kazipur Upazila', note: 'Exposure', imgs: ['population-exposure-index'] },
    { c: 'kazipur', fit: 'contain', t: 'Land-Cover Physical Sensitivity Index Map of Kazipur Upazila', note: 'Vulnerability', imgs: ['landcover-physical-sensitivity-final'] },
    { c: 'kazipur', fit: 'contain', t: 'Sensitivity Analysis Map of Kazipur Upazila', note: 'Vulnerability', imgs: ['sensitivity-analysis'] },
    { c: 'kazipur', fit: 'contain', t: 'Union-Level Social Vulnerability Index (SVI) Map of Kazipur Upazila', note: 'Vulnerability', imgs: ['union-level-svi-supervisor-ready'] },
    { c: 'kazipur', fit: 'contain', t: 'Continuous Flood Vulnerability Index (FVI) Map of Kazipur Upazila', note: 'Vulnerability', imgs: ['continuous-fvi'] },
    { c: 'kazipur', fit: 'contain', t: 'Flood Vulnerability Classification Map of Kazipur Upazila', note: 'Vulnerability', imgs: ['fvi-classification-union'] },
    { c: 'kazipur', fit: 'contain', t: 'Continuous Flood Risk Index (FRI) Map of Kazipur Upazila', note: 'Risk', imgs: ['continuous-fri'] },
    { c: 'kazipur', fit: 'contain', t: 'Flood Risk Classification Map of Kazipur Upazila', note: 'Risk', imgs: ['risk-classification-union'] },
    { c: 'kazipur', fit: 'contain', t: 'Union-Level Flood Risk Ranking of Kazipur Upazila', note: 'Risk', imgs: ['union-level-risk-ranking'] },
    { c: 'kazipur', fit: 'contain', t: 'Hazard, Exposure, Vulnerability and Risk (H–E–V–R) Distribution of Kazipur Upazila', note: 'Summary figure', imgs: ['h-e-v-r-distribution-figure'] },

    /* ---- Research and fieldwork ---- */
    { c: 'field', t: 'Undergraduate Thesis Presentation', note: 'Drinking water quality and health risks in tea stalls of Mirpur, Dhaka', imgs: ['thesis-presentation'] },
    { c: 'field', fit: 'contain', t: 'Research Poster: Enhancing Flood Risk Reduction in Sylhet Through a Multi-Hazard Early Warning System', note: 'Best Project Presentation, PSTU', imgs: ['sylhet-flood-mhews-poster'] },
    { c: 'field', t: 'Poster Presentation on Flood Risk Reduction in Sylhet', note: 'Group research project, PSTU', imgs: ['poster-presentation'] },
    { c: 'field', t: 'Field Survey for the Sundarban Project, 2022', imgs: ['sundarban-project-2022', 'sundarban-project-2022-2'] },
    { c: 'field', t: 'Focus Group Discussion for the Sundarban Project, 2022', imgs: ['fgd-sundarban-project-2022'] },
    { c: 'field', t: 'Transect Walk with Community Members', note: 'Field survey', imgs: ['transect-walk-2', 'transect-walk', 'transect-walk-3'] },
    { c: 'field', t: 'Field Visit to the River Research Institute', imgs: ['field-tour-to-river-research-institute'] },
    { c: 'field', t: 'Hydro-Electric Power Plant Working Model', note: 'Built and presented as a team', imgs: ['hydro-electric-power-plant-2', 'hydro-electric-power-plant', 'hydro-electric-power-plant-3'] },
    { c: 'field', t: 'Fire and Hazard Management Group Project', imgs: ['fire-and-hazard-management-group-8'] },
    { c: 'field', t: 'Group Project Presentation Team', imgs: ['group-presentation-team'] },
    { c: 'field', t: 'Campus Waste Collection and Clean-Up Drive', imgs: ['waste-collection-3', 'waste-collection', 'waste-collection-2'] },

    /* ---- Training and workshops ---- */
    { c: 'training', t: 'Emergency Risk Management Practical Course', imgs: ['emergency-risk-management-practical-course'] },
    { c: 'training', t: 'EIA Essentials: Tools and Techniques Training', note: 'Organized by the School of Earth and Environment (SEE)', imgs: ['eia-essentials-tools-and-techniques-training-organized-by-see'] },
    { c: 'training', t: 'Life Cycle Assessment (LCA) Workshop', imgs: ['lca-workshop'] },
    { c: 'training', t: 'OpenStreetMap Workshop', note: 'PSTU YouthMappers', imgs: ['workshop-on-openstreetmap'] },
    { c: 'training', t: 'Mappers Talk: Discussion and Mapathon Workshop', note: 'PSTU YouthMappers', imgs: ['mapathon-youthmappers', 'mappers-talk-discussion-mapathon-workshop'] },
    { c: 'training', t: 'YouthMappers Seminar and Hands-On Mapping Session', imgs: ['seminar-youthmappers-2', 'seminar-youthmappers'] },
    { c: 'training', t: 'International Research Symposium', note: 'PSTU ESDM Club', imgs: ['research-symposium-seminar'] },

    /* ---- Leadership and events ---- */
    { c: 'leadership', t: 'Champion, Wall Magazine Competition', note: 'Conference on Anticipatory Action, JAGO NARI', imgs: ['wall-magazine-2', 'wall-magazine', 'wall-magazine-3'] },
    { c: 'leadership', t: 'SDG Wall Map Project', note: 'Organized by the School of Earth and Environment (SEE)', imgs: ['sdg-wall-map-organized-by-see', 'sdg-wall-map-preparation', 'sdg-wall-map-preparation-2'] },
    { c: 'leadership', t: 'World Environment Day Programme', note: 'Organized by the School of Earth and Environment (SEE)', imgs: ['world-environmental-day-organized-by-see'] },
    { c: 'leadership', t: 'YouthMappers Youth Summit at Eastern University', imgs: ['youth-summit-youthmappers-2', 'youth-summit-youthmappers'] },
    { c: 'leadership', t: 'Career Fest 2025', imgs: ['career-fest'] },
    { c: 'leadership', t: 'Women and e-Commerce Forum (WE) Summit 2022', imgs: ['women-and-e-commerce-forum-seminar'] },
    { c: 'leadership', t: 'ESDMPL 2025 Champions with Team Geo Falcons', imgs: ['geo-department-champion'] },
    { c: 'leadership', t: 'Singing Competition Award, Victory Day 2025', imgs: ['award-given-for-16th-dec-2025-singing-competition'] },
    { c: 'leadership', t: 'Tournament Celebration with Batchmates', imgs: ['group-photo-batchmates'] }
  ],

  certificateCategories: [
    { key: 'award', label: 'Awards and recognition' },
    { key: 'course', label: 'Courses and certifications' },
    { key: 'training', label: 'Training and workshops' },
    { key: 'leadership', label: 'Leadership and service' }
  ],

  certificates: [
    { c: 'award', img: 'best-project-presentation', t: 'Best Project Presentation', d: 'Enhancing Flood Risk Reduction in Sylhet Through a Multi-Hazard Early Warning System', by: 'Department of Disaster Resilience and Engineering, PSTU, June 2026' },
    { c: 'award', img: 'wall-magazine-winner', t: 'Winner, Wall Magazine Exhibition', d: 'Bridging Youth and Opportunity: Conference on Anticipatory Action', by: 'JAGO NARI, 2026' },
    { c: 'course', img: 'techgeo-geospatial-certification', t: 'TechGeo Geospatial Certification Exam', d: 'GIS, remote sensing, web mapping, spatial analysis, GeoAI, photogrammetry and cartography', by: 'TechGeo Mapping Academy, July 2026' },
    { c: 'course', img: 'net-zero-101', t: 'Net Zero 101: What, Why and How', d: 'E-learning course', by: 'United Nations University, Institute for the Advanced Study of Sustainability, September 2025' },
    { c: 'course', img: 'environmental-management-and-organisations', t: 'Environmental Management and Organisations', d: '15-hour course', by: 'OpenLearn, The Open University, December 2025' },
    { c: 'course', img: 'climate-change-transitions-to-sustainability', t: 'Climate Change: Transitions to Sustainability', d: '5-hour course', by: 'OpenLearn, The Open University, July 2025' },
    { c: 'course', img: 'life-cycle-assessment', t: 'Life Cycle Assessment (LCA)', d: 'Passing certificate for the LCA course taught at PSTU', by: 'Patuakhali Science and Technology University, 2025' },
    { c: 'course', img: 'coshh-risk-assessor', t: 'COSHH Risk Assessor Certification', d: 'Control of substances hazardous to health', by: 'Knights of Safety Academy, July 2025' },
    { c: 'course', img: 'python-workshop', t: 'From Beginner to Python Pro in 4 Classes', d: 'Online workshop, 3 to 11 October 2025', by: 'Research and Skill Development Society, October 2025' },
    { c: 'training', img: 'geotech-arcgis-essentials-training', t: 'GeoTech: ArcGIS Essentials Training', d: 'Technical session, 13 March to 11 April 2025', by: 'ESDM Club, PSTU, 2025' },
    { c: 'training', img: 'air-noise-pollution-training', t: 'Air and Noise Pollution Data Collection and Instrument Operation Training', d: 'Hands-on field collection of noise, air quality and particulate matter data', by: 'School of Earth and Environment and Center for Atmospheric Pollution Studies, September 2024' },
    { c: 'training', img: 'international-research-symposium', t: 'International Research Symposium', d: 'Technical session participant', by: 'ESDM Club, PSTU, February 2025' },
    { c: 'training', img: 'edge-video-production-training', t: 'Video Production and Editing', d: 'Training under the EDGE Project of the Bangladesh Computer Council', by: 'Department of CSIT, PSTU, February to March 2024' },
    { c: 'leadership', img: 'see-general-secretary', t: 'General Secretary, 1st Executive Committee (2024)', d: 'Certificate of appreciation for service and leadership', by: 'School of Earth and Environment (SEE), January 2025' },
    { c: 'leadership', img: 'pstu-youthmappers', t: 'Executive Committee Member', d: 'Certificate of recognition for dedicated service', by: 'PSTU YouthMappers' }
  ]
};
