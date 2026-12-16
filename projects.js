/*
 * Project data for the site.
 * This is the canonical source going forward (replaces projects.json for the
 * running site, since fetch() over file:// is unreliable on double-click).
 * Same structure as projects.json — edit this file to add/change projects.
 */
window.PROJECTS_DATA = {
  "topics": [
    "urban development",
    "mobility",
    "governance",
    "digitalisation & tools",
    "logistics",
    "economy"
  ],
  "skills": [
    "data science",
    "modelling & coding",
    "qualitative research",
    "transformation management & PMO",
    "workshops",
    "research",
    "teaching"
  ],
  "projects": [
    {
      "id": "001",
      "title": "Mobility concept for a student residence",
      "type": "work",
      "year": "2023",
      "topics": ["mobility", "urban development"],
      "skills": ["research"],
      "summary": "Concept development for sustainable mobility at a student residence in Berlin.",
      "description": [
        "The task was to develop a first mobility and parking concept for a new residence with 320 student apartments.",
        "I analysed the residents' travel behaviour, the infrastructure the landlord can provide and the surrounding public infrastructure, and refined the concept with the specialist planners.",
        "At its core is a social mobility hub with sharing services, secure bike parking and lockers, linked to nearby public transport, neighbouring car parks and a cycle superhighway."
      ],
      "link": ""
    },
    {
      "id": "002",
      "title": "Mobility concept for an urban quarter",
      "type": "work",
      "year": "2023",
      "topics": ["mobility", "urban development"],
      "skills": ["workshops", "transformation management & PMO"],
      "summary": "Workshop-based first mobility concept for a new urban quarter in Berlin, developed with multiple stakeholders.",
      "description": [
        "A new district with around 4,000 homes was poorly served by transport and was meant to become a low-car neighbourhood.",
        "In three workshops with the developer, the architects and numerous specialist planners, which I helped prepare and moderate, we drew up a first concept for mobility services and infrastructure.",
        "Its key elements are neighbourhood car parks, interim public transport services, social mobility hubs and generous cycle parking."
      ],
      "link": ""
    },
    {
      "id": "003",
      "title": "Regional mobility analysis and strategy",
      "type": "work",
      "year": "2023/24",
      "topics": ["mobility", "economy"],
      "skills": ["research", "data science"],
      "summary": "Analysis of mobility supply and demand and a strategy for sustainable mobility for a regional economic development agency in Baden-Württemberg.",
      "description": [
        "A region shaped by the automotive supply industry wanted a basis for a sustainable mobility economy as part of a publicly funded transformation programme.",
        "Together with a consultancy partner, I analysed mobility supply and demand across the region using data analysis and desk research.",
        "Based on this, we developed a strategy for sustainable mobility and supported its implementation and follow-up events."
      ],
      "link": ""
    },
    {
      "id": "004",
      "title": "Sustainable mobility through superblocks and mobility hubs?",
      "type": "uni",
      "year": "2024",
      "topics": ["mobility", "urban development", "governance"],
      "skills": ["qualitative research", "workshops", "research"],
      "summary": "European comparison of planning, legal frameworks and participation in superblocks and mobility hubs, based on expert interviews and a closing expert workshop. Published by FH Potsdam.",
      "description": [
        "Superblocks and mobility hubs both aim to reduce car traffic, but they are usually planned and researched separately.",
        "In a group project, we combined a literature review, twelve expert interviews in seven European cities and regions and an expert workshop.",
        "The combination works best when it is planned holistically, with superblocks as the spatial basis, mobility hubs as a complementary pull measure and local participation from the start."
      ],
      "link": "",
      "page": "projects/004.html"
    },
    {
      "id": "005",
      "title": "Simulating and modelling urban superblocks",
      "type": "uni",
      "year": "2024",
      "topics": ["mobility", "urban development"],
      "skills": ["modelling & coding", "data science"],
      "summary": "Graph-based network modelling and travel-time analysis of superblock structures using OpenStreetMap data and superblockify.",
      "description": [
        "Superblocks only reduce car traffic when they are planned as an area-wide structure, yet most cities test single pilot blocks.",
        "Using the Python package superblockify and OpenStreetMap data, I modelled district-wide superblock structures for four planning areas in Berlin, Vienna, Munich and Darmstadt and calculated how car travel times change.",
        "The model reproduced existing plans in all four areas, and in the Berlin reference case a district-wide structure made car trips only a few per cent longer."
      ],
      "link": "",
      "page": "projects/005.html"
    },
    {
      "id": "006",
      "title": "Mobility concept for a hotel",
      "type": "work",
      "year": "2024",
      "topics": ["mobility", "governance"],
      "skills": ["transformation management & PMO", "research"],
      "summary": "Mobility consulting for a hotel developer, including coordination with the city administration.",
      "description": [
        "For a planned hotel, the developer needed mobility documents to prepare its coordination with the district's urban planning and heritage authorities.",
        "I set out the expected mobility demand and its possible effects, such as parking pressure, prepared the documents and accompanied a meeting with the district.",
        "The result was a clear line of argument that eased the coordination and addressed questions on mobility impacts early."
      ],
      "link": ""
    },
    {
      "id": "007",
      "title": "Kick-off for a digital city centre strategy",
      "type": "work",
      "year": "2024",
      "topics": ["urban development", "governance"],
      "skills": ["workshops"],
      "summary": "Kick-off workshop for the digital city centre strategy of a city in North Rhine-Westphalia.",
      "description": [
        "A city in the Ruhr area wanted to start developing a digital strategy for its city centre.",
        "In a workshop with the city administration, economic development, universities and retail experts, I gave an input talk on current trends, followed by sparring and joint brainstorming.",
        "Together we sketched possible strategies on mobility and parking management, retail, public space and greening, which served as the starting point for the strategy process."
      ],
      "link": ""
    },
    {
      "id": "008",
      "title": "Corporate mobility",
      "type": "work",
      "year": "2024/25",
      "topics": ["mobility", "economy"],
      "skills": ["workshops", "transformation management & PMO"],
      "summary": "Talks, workshops and peer-to-peer concepts on sustainable corporate mobility.",
      "description": [
        "Many companies want to make their employees' mobility more sustainable but struggle with implementation, especially in rural areas.",
        "In workshops for a national association for corporate mobility and at a regional forum on rural corporate mobility, we discussed measures, obstacles and cooperative solutions such as shared mobility hubs.",
        "At an event of Zukunftsnetz Mobilität NRW, I gave a keynote on why a new kind of corporate mobility is feasible when companies, municipalities and networks tackle it together."
      ],
      "link": ""
    },
    {
      "id": "009",
      "title": "Mobility and real estate",
      "type": "work",
      "year": "2024/25",
      "topics": ["mobility", "economy"],
      "skills": ["workshops", "research"],
      "summary": "Talk and project sparring on mobility for a real estate developer.",
      "description": [
        "A real estate developer wanted to find out how mobility and urban development could make its properties on a large site near a central railway station more attractive and valuable.",
        "In a talk and a subsequent workshop, I worked through questions of mobility, accessibility and quality of public space with the team.",
        "The outcome was a set of starting points for developing the properties and making them more attractive for tenants and users."
      ],
      "link": ""
    },
    {
      "id": "010",
      "title": "Branch and city centre concept",
      "type": "work",
      "year": "2024/25",
      "topics": ["urban development", "economy"],
      "skills": ["workshops", "transformation management & PMO"],
      "summary": "Workshop-based co-development of a new branch and city centre concept for a bank in Lower Saxony.",
      "description": [
        "A bank wanted to reposition its flagship city centre branch as a future-proof location that combines personal advice, digital services and a contemporary use of space.",
        "In a three-phase process from analysis to target vision to implementation planning, I worked on the concept and service design and coordinated its spatial translation with the architects.",
        "The result is a target vision with café and event formats, a concierge role model and a digital guidance system, documented as the basis for implementation."
      ],
      "link": ""
    },
    {
      "id": "011",
      "title": "Utrecht Merwede and Barcelona's superblocks compared",
      "type": "uni",
      "year": "2025",
      "topics": ["urban development", "mobility"],
      "skills": ["research"],
      "summary": "Term paper comparing the planning and urban design of Utrecht's Merwede district and Barcelona's superblocks.",
      "description": [
        "In this term paper, I compared Barcelona's superblocks and Utrecht's new Merwede district as two approaches to car-reduced urban development.",
        "Drawing on literature and evaluations, I analysed planning, urban design, mobility measures and participation in both cases.",
        "Barcelona transforms its existing urban fabric step by step, while Merwede was planned holistically from the outset, and both offer transferable lessons for integrating spatial, social and health dimensions into transport planning."
      ],
      "link": ""
    },
    {
      "id": "012",
      "title": "Strategy for better urban governance",
      "type": "work",
      "year": "2025",
      "topics": ["governance", "urban development"],
      "skills": ["workshops", "qualitative research"],
      "summary": "Workshop-based analysis of the local governance structure of a city in Bavaria and co-development of improvements.",
      "description": [
        "A large city in Bavaria wanted to adapt its local governance structures to achieve better results in urban development.",
        "In sparring sessions and strategy workshops with representatives of the city administration, the chamber of commerce, local businesses and the city council, I analysed the existing governance design and worked on transformation designs.",
        "Together we developed a new, design-led form of economic development and a strategic approach to urban governance that moves towards collaborative governance."
      ],
      "link": ""
    },
    {
      "id": "014",
      "title": "Strategy for an urban XR hub",
      "type": "work",
      "year": "2025/26",
      "topics": ["urban development", "economy"],
      "skills": ["workshops", "transformation management & PMO"],
      "summary": "Workshop-based multi-stakeholder strategy development for an XR hub in a city in Baden-Württemberg.",
      "description": [
        "A city in Baden-Württemberg wanted to develop a municipal XR hub that uses regional mobility data to foster urban innovation and civic engagement, and to secure state funding for it.",
        "As sparring partner, moderator and network orchestrator, I helped build a network around XR technology, ran co-creation workshops with residents, institutions and businesses, and supported the governance model and the funding application.",
        "The concept secured state funding, and the hub now serves as a testing ground from which several follow-up projects and start-ups have emerged."
      ],
      "link": ""
    },
    {
      "id": "015",
      "title": "Urban governance and sustainable mobility: an empirical cluster analysis",
      "type": "uni",
      "year": "2026",
      "topics": ["governance", "mobility"],
      "skills": ["data science", "modelling & coding", "research"],
      "summary": "Master's thesis. Quantitative cluster analysis of governance and mobility indicators for 417 European cities, built in Python.",
      "description": [
        "Urban governance is seen as key to sustainable mobility, but existing city typologies treat it only marginally.",
        "For my master's thesis, I built a new data set of 25 governance and mobility indicators for all 417 EU cities with more than 100,000 inhabitants and grouped them with principal component and k-means cluster analysis in Python.",
        "The resulting eight city types show that resources and innovative governance matter more for sustainable mobility than the party-political make-up of city councils."
      ],
      "link": "",
      "page": "projects/015.html"
    },
    {
      "id": "016",
      "title": "Mobility concept for a property development",
      "type": "work",
      "year": "2026",
      "topics": ["mobility", "urban development"],
      "skills": ["research", "transformation management & PMO"],
      "summary": "Mobility concept for an inner-city neighbourhood development in Berlin.",
      "description": [
        "An international real estate developer is converting a former department store into an office campus with around 2,000 workstations and needed a mobility concept to match.",
        "I analysed commuting patterns, public transport capacity and access, and designed an indoor mobility hub with secure bike parking, charging, showers and lockers.",
        "The concept supported the letting of the first 1,000 workstations to the anchor tenant and enables employees to commute without a car."
      ],
      "link": ""
    },
    {
      "id": "017",
      "title": "Teaching: social science perspectives on mobility and logistics",
      "type": "uni",
      "year": "2026/27",
      "topics": ["mobility", "logistics", "governance"],
      "skills": ["teaching"],
      "summary": "Teaching assignment in the B.Sc. programme Mobility, Environment, Logistics at TH Wildau, covering social science and governance perspectives on mobility and logistics.",
      "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      "link": ""
    },
    {
      "id": "018",
      "title": "This website",
      "type": "private",
      "year": "2026",
      "topics": ["digitalisation & tools"],
      "skills": ["modelling & coding"],
      "summary": "This website.",
      "description": "",
      "link": "",
      "page": "index.html"
    },
    {
      "id": "019",
      "title": "Drone logistics planning tool",
      "type": "private",
      "year": "2026",
      "topics": ["digitalisation & tools"],
      "skills": ["modelling & coding"],
      "summary": "Browser-based planning MVP for drone logistics corridors at the urban edge of Berlin and Brandenburg, built from open data.",
      "description": [
        "Drone logistics for lab samples, medicines or shopping is mostly discussed in technical or aviation-law terms, while spatial planning is missing, especially at the urban edge where public services are weakest.",
        "I built a planning tool from open data (OpenStreetMap, the 2022 census and official geozones) that routes drones around restrictions on a hexagon grid, rates the ground risk with SORA 2.5 and shows who is flown over.",
        "Three example routes show that building heights are not the problem, that the hub location decides the risk class, and that optimal routes fly over fewer people but more often over low-rent areas."
      ],
      "link": "",
      "page": "projects/019.html",
      "tool": "https://paul972612.github.io/drone-logistics-planning-mvp/"
    },
    {
      "id": "020",
      "title": "Automated tender monitor",
      "type": "work",
      "year": "2026",
      "topics": ["digitalisation & tools"],
      "skills": ["modelling & coding"],
      "summary": "AI-supported monitor that screens new public tenders every working day and emails a scored shortlist.",
      "description": [
        "A consultancy wanted to spot relevant public tenders early, without someone reading through hundreds of notices every day.",
        "I built a Python pipeline on GitHub Actions that fetches new notices from the German and EU procurement databases each morning, pre-filters them by CPV codes, keywords, contract value and deadline, and has a language model score the rest against the firm's profile.",
        "Every working day, the team receives an email with scored matches and changes to known procedures, at a cost of a few cents per run."
      ],
      "link": "",
      "page": "projects/020.html"
    }
  ]
};
