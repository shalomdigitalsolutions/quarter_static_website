/* ============================================================================
   Bharat Properties - Static Indian Real Estate Demonstration Data
   All listings, prices, RERA references, and agent profiles below are
   fictional demonstration data for static website presentation.
   ============================================================================ */

(function (window) {
  "use strict";

  var BHARAT_COMPANY = {
    name: "Bharat Properties",
    tagline: "Find Your Dream Home Across India.",
    address: "Hitech City, Hyderabad, Telangana, India",
    shortAddress: "Hitech City, Hyderabad",
    phone: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    email: "info@bharatproperties.in",
    hours: "Monday \u2013 Saturday, 9:30 AM \u2013 6:30 PM",
    currency: "\u20B9",
    mapEmbedUrl:
      "https://www.google.com/maps?q=HITEC+City+Hyderabad+Telangana+India&output=embed"
  };

  var BHARAT_AGENTS = [
    {
      id: "arjun-nair",
      name: "Arjun Nair",
      designation: "Managing Director & Principal Advisor",
      city: "Hyderabad, Telangana",
      experience: "14+ Years",
      specialization: "Luxury Villas & Gated Communities",
      phone: "+91 98765 43210",
      email: "arjun.nair@bharatproperties.in",
      image: "img/indian/team-1.jpg",
      bio: "Arjun leads Bharat Properties across South and West India, advising families and institutional buyers on RERA-compliant residential developments and prime villa enclaves in Hyderabad and Bengaluru."
    },
    {
      id: "ananya-rao",
      name: "Ananya Rao",
      designation: "Senior Residential Advisor",
      city: "Bengaluru, Karnataka",
      experience: "9+ Years",
      specialization: "High-Rise Apartments & IT Corridor Homes",
      phone: "+91 98450 22119",
      email: "ananya.rao@bharatproperties.in",
      image: "img/indian/team-2.jpg",
      bio: "Based in Bengaluru, Ananya specializes in Whitefield, Indiranagar, and Sarjapur residential communities, guiding first-time homebuyers and NRI investors through transparent title checks."
    },
    {
      id: "vikram-deshmukh",
      name: "Vikram Deshmukh",
      designation: "Head of Commercial & Investment Advisory",
      city: "Pune, Maharashtra",
      experience: "16+ Years",
      specialization: "Commercial Towers & IT Parks",
      phone: "+91 98220 77341",
      email: "vikram.deshmukh@bharatproperties.in",
      image: "img/indian/team-3.jpg",
      bio: "Vikram oversees commercial leasing, Grade-A office acquisitions, and pre-leased investment properties across Pune, Mumbai, and Gurgaon."
    },
    {
      id: "meera-krishnan",
      name: "Meera Krishnan",
      designation: "Luxury Coastal & Villa Specialist",
      city: "Chennai, Tamil Nadu",
      experience: "8+ Years",
      specialization: "Coastal Villas & Independent Bungalows",
      phone: "+91 98401 66420",
      email: "meera.krishnan@bharatproperties.in",
      image: "img/indian/team-4.jpg",
      bio: "Meera helps families relocate to Chennai ECR, Kochi, and coastal Andhra Pradesh with curated villa walkthroughs, home-loan coordination, and registration support."
    },
    {
      id: "kavya-reddy",
      name: "Kavya Reddy",
      designation: "Plot & Villa Community Advisor",
      city: "Vijayawada, Andhra Pradesh",
      experience: "7+ Years",
      specialization: "Approved Open Plots & Villa Layouts",
      phone: "+91 98480 55912",
      email: "kavya.reddy@bharatproperties.in",
      image: "img/indian/team-5.jpg",
      bio: "Kavya advises buyers on CRDA-approved open plots and gated residential layouts across Vijayawada, Visakhapatnam, and West Hyderabad."
    }
  ];

  var BHARAT_PROPERTIES = [
    {
      id: "bp-101",
      name: "Jubilee Hills Serenity Villa",
      location: "Jubilee Hills, Road No. 45",
      city: "Hyderabad, Telangana",
      priceDisplay: "\u20B93.2 Crores",
      priceSuffix: "",
      priceLakhs: 320,
      category: "Luxury Villas",
      bhk: "4 BHK",
      areaSqFt: 4200,
      bedrooms: 4,
      bathrooms: 4,
      parking: "3 Covered Cars",
      status: "For Sale",
      featured: true,
      facing: "East Facing",
      possession: "Ready to Move",
      yearBuilt: "2024",
      reraId: "TS-DEMO-021045",
      agentId: "arjun-nair",
      image: "img/indian/prop-villa-hyd.jpg",
      gallery: [
        "img/indian/prop-villa-hyd.jpg",
        "img/indian/interior-living.jpg",
        "img/indian/interior-kitchen.jpg",
        "img/indian/interior-bedroom.jpg",
        "img/indian/interior-dining.jpg"
      ],
      shortDesc:
        "Contemporary 4 BHK limestone and teakwood villa with landscaped private lawn in Jubilee Hills.",
      description:
        "Positioned on a quiet tree-lined avenue off Road No. 45 in Jubilee Hills, this bespoke 4 BHK luxury villa combines warm natural limestone cladding with Burma teak louvers and expansive glass sliders. Designed for multi-generational Indian living, the ground floor features an airy double-height living room, pooja alcove, modular dry-and-wet kitchen, and guest suite opening to a manicured private lawn.",
      amenities: [
        "Private Landscaped Lawn",
        "100% DG Power Backup",
        "Modular Kitchen & Utility",
        "Home Theatre Lounge",
        "Solar Water Heating",
        "24/7 CCTV & Security",
        "Rainwater Harvesting",
        "EV Charging Point",
        "Servant Quarter"
      ],
      mapQuery: "Jubilee+Hills+Hyderabad+Telangana+India"
    },
    {
      id: "bp-102",
      name: "Gachibowli Skyline Residences",
      location: "Financial District, Gachibowli",
      city: "Hyderabad, Telangana",
      priceDisplay: "\u20B985 Lakhs",
      priceSuffix: "",
      priceLakhs: 85,
      category: "Residential Apartments",
      bhk: "3 BHK",
      areaSqFt: 1850,
      bedrooms: 3,
      bathrooms: 3,
      parking: "2 Covered Cars",
      status: "For Sale",
      featured: true,
      facing: "North Facing",
      possession: "Ready to Move",
      yearBuilt: "2025",
      reraId: "TS-DEMO-022189",
      agentId: "arjun-nair",
      image: "img/indian/prop-apt-hyd.jpg",
      gallery: [
        "img/indian/prop-apt-hyd.jpg",
        "img/indian/interior-living.jpg",
        "img/indian/interior-kitchen.jpg",
        "img/indian/interior-bedroom.jpg",
        "img/indian/interior-dining.jpg"
      ],
      shortDesc:
        "Spacious 3 BHK apartment overlooking landscaped podium greens near Outer Ring Road, Gachibowli.",
      description:
        "Located five minutes from major IT campuses and international schools in Gachibowli, this 3 BHK corner residence offers cross-ventilated rooms, a wide sit-out balcony, and vitrified marble-finish flooring. Residents enjoy a 35,000 Sq. Ft. clubhouse, swimming pool, indoor badminton courts, and traffic-free podium walkways.",
      amenities: [
        "Clubhouse & Banquet Hall",
        "Swimming Pool & Kids Pool",
        "24/7 Gated Security",
        "Covered Stilt Parking",
        "Children's Play Park",
        "Gymnasium & Yoga Deck",
        "Piped Cooking Gas",
        "Power Backup",
        "Intercom & Video Door"
      ],
      mapQuery: "Gachibowli+Hyderabad+Telangana+India"
    },
    {
      id: "bp-103",
      name: "Kokapet Palm Grove Villa",
      location: "Neopolis Corridor, Kokapet",
      city: "Hyderabad, Telangana",
      priceDisplay: "\u20B92.4 Crores",
      priceSuffix: "",
      priceLakhs: 240,
      category: "Gated Community Villas",
      bhk: "4 BHK",
      areaSqFt: 3450,
      bedrooms: 4,
      bathrooms: 4,
      parking: "2 Covered Cars",
      status: "For Sale",
      featured: true,
      facing: "East Facing",
      possession: "Ready to Move",
      yearBuilt: "2025",
      reraId: "TS-DEMO-023410",
      agentId: "arjun-nair",
      image: "img/indian/prop-gated-hyd.jpg",
      gallery: [
        "img/indian/prop-gated-hyd.jpg",
        "img/indian/interior-dining.jpg",
        "img/indian/interior-living.jpg",
        "img/indian/interior-kitchen.jpg",
        "img/indian/interior-bedroom.jpg"
      ],
      shortDesc:
        "Triplex gated community villa in Kokapet with palm-lined internal avenues and clubhouse access.",
      description:
        "Set inside a low-density 28-acre gated villa enclave in Kokapet, this 4 BHK triplex villa balances modern privacy with warm neighbourhood living. Enjoy cobbled avenues, a dedicated home-office terrace lounge, landscaped backyard deck, and direct connectivity to ORR Exit 1 and Financial District.",
      amenities: [
        "Palm-Lined Cobbled Avenues",
        "Grand Residents Clubhouse",
        "Temperature-Controlled Pool",
        "Private Terrace Sit-Out",
        "Underground Utilities",
        "24/7 Boom Barrier Security",
        "Jogging & Cycling Track",
        "EV Charging Bay",
        "Rainwater Harvesting"
      ],
      mapQuery: "Kokapet+Hyderabad+Telangana+India"
    },
    {
      id: "bp-104",
      name: "Whitefield Azure Heights",
      location: "ITPL Main Road, Whitefield",
      city: "Bengaluru, Karnataka",
      priceDisplay: "\u20B955 Lakhs",
      priceSuffix: "",
      priceLakhs: 55,
      category: "Residential Apartments",
      bhk: "2 BHK",
      areaSqFt: 1260,
      bedrooms: 2,
      bathrooms: 2,
      parking: "1 Covered Car",
      status: "For Sale",
      featured: true,
      facing: "East Facing",
      possession: "Ready to Move",
      yearBuilt: "2024",
      reraId: "KA-DEMO-108934",
      agentId: "ananya-rao",
      image: "img/indian/prop-apt-blr.jpg",
      gallery: [
        "img/indian/prop-apt-blr.jpg",
        "img/indian/interior-kitchen.jpg",
        "img/indian/interior-bedroom.jpg",
        "img/indian/interior-living.jpg"
      ],
      shortDesc:
        "Well-lit 2 BHK apartment surrounded by rain trees, walking distance from Whitefield Metro Station.",
      description:
        "Ideal for working professionals and young families in Bengaluru, Whitefield Azure Heights offers smart space planning with zero wasted corridor area. The 2 BHK home features a sunlit balcony overlooking mature rain trees, modular kitchen fittings, and quick access to ITPL, hospitals, and metro transit.",
      amenities: [
        "Walking Distance to Metro",
        "Landscaped Rain-Tree Garden",
        "Co-Working Resident Lounge",
        "Covered Car Parking",
        "Gym & Multipurpose Hall",
        "24/7 Security & Intercom",
        "Solar Common Lighting",
        "Waste Composting Unit"
      ],
      mapQuery: "Whitefield+Bengaluru+Karnataka+India"
    },
    {
      id: "bp-105",
      name: "Indiranagar Heritage Duplex",
      location: "100 Feet Road Enclave, Indiranagar",
      city: "Bengaluru, Karnataka",
      priceDisplay: "\u20B91.95 Crores",
      priceSuffix: "",
      priceLakhs: 195,
      category: "Premium Duplex Houses",
      bhk: "4 BHK",
      areaSqFt: 2900,
      bedrooms: 4,
      bathrooms: 4,
      parking: "2 Covered Cars",
      status: "For Sale",
      featured: true,
      facing: "North Facing",
      possession: "Ready to Move",
      yearBuilt: "2024",
      reraId: "KA-DEMO-112008",
      agentId: "ananya-rao",
      image: "img/indian/prop-duplex-blr.jpg",
      gallery: [
        "img/indian/prop-duplex-blr.jpg",
        "img/indian/interior-living.jpg",
        "img/indian/interior-dining.jpg",
        "img/indian/interior-bedroom.jpg"
      ],
      shortDesc:
        "Architectural 4 BHK duplex house with terracotta brick facade and private courtyard in Indiranagar.",
      description:
        "Crafted in one of Bengaluru's most sought-after residential pockets, this 4 BHK duplex pairs exposed terracotta brickwork and cantilevered balconies with lush indoor-outdoor courtyards. Walking distance to boutique cafes, Indiranagar Club, and metro stations while tucked inside a quiet residential lane.",
      amenities: [
        "Double-Height Courtyard",
        "Terracotta & Teak Finishes",
        "Modular Kitchen with Island",
        "Private Lift Provision",
        "Rooftop Terrace Garden",
        "2 Covered Parking Bays",
        "Solar Inverter Ready",
        "CCTV Perimeter Security"
      ],
      mapQuery: "Indiranagar+Bengaluru+Karnataka+India"
    },
    {
      id: "bp-106",
      name: "ECR Sea-Breeze Villa",
      location: "Neelankarai, East Coast Road",
      city: "Chennai, Tamil Nadu",
      priceDisplay: "\u20B91.8 Crores",
      priceSuffix: "",
      priceLakhs: 180,
      category: "Luxury Villas",
      bhk: "4 BHK",
      areaSqFt: 3200,
      bedrooms: 4,
      bathrooms: 4,
      parking: "2 Covered Cars",
      status: "For Sale",
      featured: true,
      facing: "East Facing",
      possession: "Ready to Move",
      yearBuilt: "2024",
      reraId: "TN-DEMO-041290",
      agentId: "meera-krishnan",
      image: "img/indian/prop-villa-chn.jpg",
      gallery: [
        "img/indian/prop-villa-chn.jpg",
        "img/indian/interior-living.jpg",
        "img/indian/interior-bedroom.jpg",
        "img/indian/interior-kitchen.jpg"
      ],
      shortDesc:
        "Sunlit 4 BHK coastal villa with courtyard plunge pool and wooden pergola along ECR, Chennai.",
      description:
        "Just minutes from the Bay of Bengal shoreline in Neelankarai, this serene 4 BHK coastal villa celebrates natural ventilation, lime-washed walls, and a sheltered courtyard pool shaded by coconut palms. Built with coastal-grade finishes and generous verandah seating for evening gatherings.",
      amenities: [
        "Private Courtyard Pool",
        "Teak Pergola Verandah",
        "24/7 Gated Security",
        "Covered Car Porch",
        "RO & Rainwater System",
        "Full Power Backup",
        "Modular Kitchen",
        "Staff Room & Store"
      ],
      mapQuery: "Neelankarai+Chennai+Tamil+Nadu+India"
    },
    {
      id: "bp-107",
      name: "Bandra West Seafront Flat",
      location: "Pali Hill & Carter Road Belt, Bandra West",
      city: "Mumbai, Maharashtra",
      priceDisplay: "\u20B91.25 Lakhs",
      priceSuffix: "/Month",
      priceLakhs: 1.25,
      category: "Residential Apartments",
      bhk: "3 BHK",
      areaSqFt: 1680,
      bedrooms: 3,
      bathrooms: 3,
      parking: "2 Covered Cars",
      status: "For Rent",
      featured: false,
      facing: "West Facing",
      possession: "Immediate Lease",
      yearBuilt: "2022",
      reraId: "MH-DEMO-055821",
      agentId: "vikram-deshmukh",
      image: "img/indian/prop-apt-mum.jpg",
      gallery: [
        "img/indian/prop-apt-mum.jpg",
        "img/indian/interior-living.jpg",
        "img/indian/interior-bedroom.jpg",
        "img/indian/interior-dining.jpg"
      ],
      shortDesc:
        "Bright sea-facing 3 BHK apartment for corporate or family lease near Carter Road, Bandra West.",
      description:
        "Offering uninterrupted Arabian Sea breezes from a high floor in Bandra West, this semi-furnished 3 BHK apartment features floor-to-ceiling windows, wardrobes in all bedrooms, a sleek modular kitchen, and two dedicated podium parking spaces. Close to Bandra-Kurla Complex (BKC) and international schools.",
      amenities: [
        "Arabian Sea View Balcony",
        "2 Podium Car Parks",
        "High-Speed Elevators",
        "24/7 Concierge & Security",
        "Fitness Centre",
        "Backup Generator",
        "Modular Kitchen Appliances",
        "Pet-Friendly Society"
      ],
      mapQuery: "Bandra+West+Mumbai+Maharashtra+India"
    },
    {
      id: "bp-108",
      name: "Hinjewadi Tech Park Plaza",
      location: "Rajiv Gandhi Infotech Park, Phase 2",
      city: "Pune, Maharashtra",
      priceDisplay: "\u20B92.5 Crores",
      priceSuffix: "",
      priceLakhs: 250,
      category: "Commercial Buildings",
      bhk: "Commercial",
      areaSqFt: 4800,
      bedrooms: 0,
      bathrooms: 4,
      parking: "8 Reserved Bays",
      status: "For Sale",
      featured: true,
      facing: "North-East Facing",
      possession: "Ready for Fit-Out",
      yearBuilt: "2025",
      reraId: "MH-DEMO-062304",
      agentId: "vikram-deshmukh",
      image: "img/indian/prop-comm-pune.jpg",
      gallery: [
        "img/indian/prop-comm-pune.jpg",
        "img/indian/prop-comm-ggn.jpg",
        "img/indian/interior-dining.jpg"
      ],
      shortDesc:
        "Grade-A commercial office floor plate in Hinjewadi Phase 2 ideal for IT firms and clinics.",
      description:
        "A high-visibility 4,800 Sq. Ft. Grade-A commercial office space inside an IGBC-certified glass tower in Hinjewadi Phase 2, Pune. Includes double-glazed energy-efficient facade, dedicated server room provision, executive washrooms, 100% power backup, and 8 reserved basement car parks.",
      amenities: [
        "100% DG Power Backup",
        "High-Speed Passenger Lifts",
        "8 Basement Car Parks",
        "Central HVAC Provision",
        "Fire Safety & Sprinklers",
        "24/7 Access Control",
        "Cafeteria Podium",
        "Visitor Parking Plaza"
      ],
      mapQuery: "Hinjewadi+Phase+2+Pune+Maharashtra+India"
    },
    {
      id: "bp-109",
      name: "Koregaon Park Courtyard Home",
      location: "Lane 6, Koregaon Park",
      city: "Pune, Maharashtra",
      priceDisplay: "\u20B995 Lakhs",
      priceSuffix: "",
      priceLakhs: 95,
      category: "Independent Houses",
      bhk: "3 BHK",
      areaSqFt: 2200,
      bedrooms: 3,
      bathrooms: 3,
      parking: "2 Covered Cars",
      status: "For Sale",
      featured: false,
      facing: "East Facing",
      possession: "Ready to Move",
      yearBuilt: "2021",
      reraId: "MH-DEMO-064119",
      agentId: "vikram-deshmukh",
      image: "img/indian/prop-house-pune.jpg",
      gallery: [
        "img/indian/prop-house-pune.jpg",
        "img/indian/interior-living.jpg",
        "img/indian/interior-kitchen.jpg",
        "img/indian/interior-bedroom.jpg"
      ],
      shortDesc:
        "Well-maintained 3 BHK independent residence with landscaped garden deck in Koregaon Park.",
      description:
        "Nestled under mature canopy trees in Koregaon Park, this 3 BHK independent home offers rare freehold plot ownership in central Pune. Features sunlit glass sliders, an outdoor sit-out deck, upgraded modular cabinetry, and private gated driveway parking for two cars.",
      amenities: [
        "Private Gated Plot",
        "Landscaped Sit-Out Lawn",
        "Solar Water Heater",
        "2 Covered Parking Spaces",
        "Modular Kitchen",
        "Inverter & Backup Ready",
        "CCTV Surveillance",
        "Rainwater Recharge Pit"
      ],
      mapQuery: "Koregaon+Park+Pune+Maharashtra+India"
    },
    {
      id: "bp-110",
      name: "Benz Circle Enclave Plots",
      location: "NH-16 Growth Corridor, near Benz Circle",
      city: "Vijayawada, Andhra Pradesh",
      priceDisplay: "\u20B935 Lakhs",
      priceSuffix: "",
      priceLakhs: 35,
      category: "Open Plots",
      bhk: "Residential Plot",
      areaSqFt: 2400,
      bedrooms: 0,
      bathrooms: 0,
      parking: "Open Driveway",
      status: "For Sale",
      featured: true,
      facing: "East & North Corners",
      possession: "Immediate Registration",
      yearBuilt: "2025",
      reraId: "AP-DEMO-031877",
      agentId: "kavya-reddy",
      image: "img/indian/prop-plot-vja.jpg",
      gallery: [
        "img/indian/prop-plot-vja.jpg",
        "img/indian/prop-gated-hyd.jpg"
      ],
      shortDesc:
        "CRDA-approved 267 Sq. Yards (2,400 Sq. Ft.) gated residential open plot with 40-ft blacktop roads.",
      description:
        "Clear-title residential open plots inside a compound-walled gated layout off the Vijayawada NH-16 corridor. Developed with 40-ft and 33-ft BT roads, avenue plantations, underground drainage, LED streetlights, overhead water tank, and landscaped children's park ready for immediate home construction.",
      amenities: [
        "40-Ft Blacktop Roads",
        "Entrance Arch & Security",
        "Underground Drainage",
        "Avenue Tree Plantation",
        "LED Streetlights",
        "Landscaped Community Park",
        "Overhead Water Tank",
        "100% Vaastu Layout"
      ],
      mapQuery: "Benz+Circle+Vijayawada+Andhra+Pradesh+India"
    },
    {
      id: "bp-111",
      name: "Beach Road Bayview Apartment",
      location: "Pandurangapuram, Beach Road",
      city: "Visakhapatnam, Andhra Pradesh",
      priceDisplay: "\u20B972 Lakhs",
      priceSuffix: "",
      priceLakhs: 72,
      category: "Residential Apartments",
      bhk: "3 BHK",
      areaSqFt: 1620,
      bedrooms: 3,
      bathrooms: 2,
      parking: "1 Covered Car",
      status: "For Sale",
      featured: false,
      facing: "East Facing",
      possession: "Ready to Move",
      yearBuilt: "2024",
      reraId: "AP-DEMO-034512",
      agentId: "kavya-reddy",
      image: "img/indian/prop-apt-vizag.jpg",
      gallery: [
        "img/indian/prop-apt-vizag.jpg",
        "img/indian/interior-living.jpg",
        "img/indian/interior-bedroom.jpg",
        "img/indian/interior-kitchen.jpg"
      ],
      shortDesc:
        "Sea-breeze 3 BHK apartment a short walk from RK Beach Road in Visakhapatnam.",
      description:
        "Experience coastal living in Visakhapatnam with this well-proportioned 3 BHK residence in Pandurangapuram. Featuring wide wooden-louvred balconies, cross ventilation, branded sanitary ware, and effortless access to schools, hospitals, and the RK Beach promenade.",
      amenities: [
        "Near RK Beach Promenade",
        "Sea-Breeze Balconies",
        "Covered Stilt Parking",
        "Lift with Power Backup",
        "CCTV & Security Cabin",
        "Rainwater Harvesting",
        "Terrace Walking Track",
        "24-Hour Municipal Water"
      ],
      mapQuery: "Beach+Road+Visakhapatnam+Andhra+Pradesh+India"
    },
    {
      id: "bp-112",
      name: "Vasant Kunj Independent Bungalow",
      location: "Sector B, Vasant Kunj",
      city: "Delhi NCR",
      priceDisplay: "\u20B948,000",
      priceSuffix: "/Month",
      priceLakhs: 0.48,
      category: "Independent Houses",
      bhk: "3 BHK",
      areaSqFt: 2150,
      bedrooms: 3,
      bathrooms: 3,
      parking: "2 Covered Cars",
      status: "For Rent",
      featured: false,
      facing: "South-East Facing",
      possession: "Immediate Lease",
      yearBuilt: "2023",
      reraId: "DL-DEMO-019204",
      agentId: "arjun-nair",
      image: "img/indian/prop-house-del.jpg",
      gallery: [
        "img/indian/prop-house-del.jpg",
        "img/indian/interior-dining.jpg",
        "img/indian/interior-living.jpg",
        "img/indian/interior-bedroom.jpg"
      ],
      shortDesc:
        "Spacious 3 BHK independent residence for rent near Diplomatic Enclave & IGI Airport, Vasant Kunj.",
      description:
        "Designed for diplomats, senior executives, and families seeking greenery in South Delhi, this 3 BHK independent floor/bungalow unit in Vasant Kunj features warm teak ceilings, expansive sliding doors, modular kitchen, and two dedicated driveway parking bays.",
      amenities: [
        "20 Mins to IGI Airport",
        "Gated Colony Security",
        "Teak Ceilings & Wardrobes",
        "2 Driveway Car Parks",
        "Split ACs Installed",
        "100% Inverter Backup",
        "Park-Facing Frontage",
        "Modular Kitchen"
      ],
      mapQuery: "Vasant+Kunj+New+Delhi+India"
    },
    {
      id: "bp-113",
      name: "Golf Course Road Cyber Tower",
      location: "Sector 54, Golf Course Road",
      city: "Gurgaon, Haryana",
      priceDisplay: "\u20B93.6 Crores",
      priceSuffix: "",
      priceLakhs: 360,
      category: "Commercial Buildings",
      bhk: "Commercial",
      areaSqFt: 6200,
      bedrooms: 0,
      bathrooms: 6,
      parking: "12 Reserved Bays",
      status: "For Sale",
      featured: false,
      facing: "North Facing",
      possession: "Ready to Move",
      yearBuilt: "2024",
      reraId: "HR-DEMO-077190",
      agentId: "vikram-deshmukh",
      image: "img/indian/prop-comm-ggn.jpg",
      gallery: [
        "img/indian/prop-comm-ggn.jpg",
        "img/indian/prop-comm-pune.jpg",
        "img/indian/interior-dining.jpg"
      ],
      shortDesc:
        "Prime 6,200 Sq. Ft. corporate office suite on Golf Course Road, steps from Rapid Metro.",
      description:
        "Positioned along Gurgaon's premier corporate address on Golf Course Road, this 6,200 Sq. Ft. bare-shell/warm-shell office suite offers column-free floor efficiency, triple-height reception lobby access, Rapid Metro connectivity, and 12 multi-level basement parking slots.",
      amenities: [
        "Rapid Metro Adjacent",
        "Triple-Height Atrium Lobby",
        "12 Basement Car Parks",
        "100% Power & Chiller HVAC",
        "24/7 Biometric Security",
        "LEED Gold Certified Tower",
        "Food Court & Coffee Lounge",
        "High-Speed Destination Lifts"
      ],
      mapQuery: "Golf+Course+Road+Gurgaon+Haryana+India"
    },
    {
      id: "bp-114",
      name: "Edappally Emerald Farmhouse",
      location: "Kakkanad \u2013 Edappally Green Belt",
      city: "Kochi, Kerala",
      priceDisplay: "\u20B91.35 Crores",
      priceSuffix: "",
      priceLakhs: 135,
      category: "Farmhouses",
      bhk: "3 BHK",
      areaSqFt: 2800,
      bedrooms: 3,
      bathrooms: 3,
      parking: "4 Cars",
      status: "For Sale",
      featured: false,
      facing: "East Facing",
      possession: "Ready to Move",
      yearBuilt: "2023",
      reraId: "KL-DEMO-088431",
      agentId: "meera-krishnan",
      image: "img/indian/prop-farm-kochi.jpg",
      gallery: [
        "img/indian/prop-farm-kochi.jpg",
        "img/indian/interior-living.jpg",
        "img/indian/interior-kitchen.jpg",
        "img/indian/interior-bedroom.jpg"
      ],
      shortDesc:
        "Traditional-meets-modern 3 BHK Kerala courtyard farmhouse on half-acre coconut grove near Kochi.",
      description:
        "Set amidst a lush half-acre coconut and spice grove near Edappally and Kakkanad InfoPark, this Mangalore-tiled 3 BHK farmhouse blends classic Kerala charupadi verandah craftsmanship with modern bathrooms, borewell + rainwater storage, and wide manicured lawns.",
      amenities: [
        "Half-Acre Landscaped Plot",
        "Mangalore Tile & Teak Verandah",
        "Open Well & Rainwater Tank",
        "Solar Rooftop Backup",
        "Gated Compound Wall",
        "Caretaker Outhouse",
        "Organic Kitchen Garden",
        "4-Car Gravel Forecourt"
      ],
      mapQuery: "Edappally+Kochi+Kerala+India"
    },
    {
      id: "bp-115",
      name: "Madhapur IT Corridor Flat",
      location: "Ayyappa Society, Madhapur",
      city: "Hyderabad, Telangana",
      priceDisplay: "\u20B932,000",
      priceSuffix: "/Month",
      priceLakhs: 0.32,
      category: "Residential Apartments",
      bhk: "2 BHK",
      areaSqFt: 1180,
      bedrooms: 2,
      bathrooms: 2,
      parking: "1 Covered Car",
      status: "For Rent",
      featured: false,
      facing: "West Facing",
      possession: "Immediate Lease",
      yearBuilt: "2023",
      reraId: "TS-DEMO-029901",
      agentId: "arjun-nair",
      image: "img/indian/prop-apt-madhapur.jpg",
      gallery: [
        "img/indian/prop-apt-madhapur.jpg",
        "img/indian/interior-kitchen.jpg",
        "img/indian/interior-bedroom.jpg",
        "img/indian/interior-living.jpg"
      ],
      shortDesc:
        "Modern 2 BHK semi-furnished apartment for rent within 1.5 km of Hitech City & Mindspace.",
      description:
        "Ideally positioned for tech professionals working in Hitech City and Mindspace, this airy 2 BHK apartment in Madhapur includes modular kitchen cabinets, wardrobes, geysers, power backup, lift, and dedicated covered car parking.",
      amenities: [
        "1.5 km from Mindspace",
        "Covered Stilt Car Park",
        "24/7 Watchman & CCTV",
        "Lift with DG Backup",
        "Modular Kitchen & Chimneys",
        "Wardrobes in Bedrooms",
        "Manjeera Water Connection",
        "Near Madhapur Metro"
      ],
      mapQuery: "Madhapur+Hyderabad+Telangana+India"
    }
  ];

  var BHARAT_BLOGS = [
    {
      id: "best-places-hyderabad",
      title: "Best Places to Buy Property in Hyderabad",
      category: "Hyderabad Market",
      author: "Arjun Nair",
      date: "November 18, 2026",
      image: "img/indian/prop-apt-hyd.jpg",
      excerpt:
        "From Gachibowli and Kokapet Neopolis to Jubilee Hills and Kompally, discover where homebuyers and investors are finding the strongest infrastructure growth in Hyderabad.",
      paragraphs: [
        "Hyderabad remains one of India's most balanced residential real estate markets, combining modern expressway connectivity via the Outer Ring Road (ORR) with relatively spacious apartment and villa configurations compared to other metro hubs.",
        "West Hyderabad corridors such as Gachibowli, Financial District, Kokapet, and Tellapur continue to attract tech professionals seeking 2 BHK and 3 BHK gated communities close to Mindspace, Waverock, and Nanakramguda. Meanwhile, Jubilee Hills and Banjara Hills remain flagship destinations for bespoke luxury villas.",
        "Before finalizing any flat or open plot in Telangana, always verify TS-RERA registration, HMDA or GHMC layout sanctions, link documents for the past 30 years, and actual carpet-to-super-built-up ratio."
      ],
      highlights: [
        "Gachibowli & Financial District: High rental demand from IT and global capability centres.",
        "Kokapet & Neopolis: Emerging luxury high-rise and gated villa belt along ORR Exit 1.",
        "Madhapur & Kondapur: Strong resale liquidity and Metro Rail connectivity.",
        "East & North Corridors (Uppal, Kompally): Value-focused family apartments and independent homes."
      ],
      quote:
        "Smart Hyderabad buyers look beyond launch brochures—prioritizing ORR connectivity, water security, and RERA-verified delivery track records."
    },
    {
      id: "real-estate-investment-india",
      title: "Real Estate Investment Opportunities in India",
      category: "Investment Guide",
      author: "Vikram Deshmukh",
      date: "November 04, 2026",
      image: "img/indian/prop-comm-ggn.jpg",
      excerpt:
        "How residential apartments, Grade-A commercial offices, and approved plotted developments compare across India's top 10 growth corridors.",
      paragraphs: [
        "Across India, urban infrastructure upgrades—metro rail extensions, expressways, airport corridors, and Global Capability Centres (GCCs)—are reshaping real estate demand beyond traditional city centres.",
        "Residential apartments in Tier-1 IT hubs such as Hyderabad, Bengaluru, and Pune offer steady 3% to 4.5% gross rental yields alongside long-term end-user demand, while Grade-A commercial spaces in Gurgaon and Pune deliver stronger commercial lease yields for larger capital outlays.",
        "For investors preferring lower entry budgets and custom construction flexibility, HMDA/CRDA/DTCP-approved open plots near emerging industrial and ring-road corridors remain popular, provided clear title and encumbrance certificates are thoroughly audited."
      ],
      highlights: [
        "Evaluate net rental yield after society maintenance, property tax, and vacancy.",
        "Prefer RERA-registered projects with escrow compliance and clear occupancy certificates.",
        "Diversify between ready-to-move income properties and approved growth-corridor plots."
      ],
      quote:
        "In Indian real estate, legal clarity and micro-market infrastructure matter far more than short-term speculative hype."
    },
    {
      id: "gated-community-advantages",
      title: "Advantages of Buying a Property in Gated Communities",
      category: "Lifestyle & Living",
      author: "Ananya Rao",
      date: "October 22, 2026",
      image: "img/indian/prop-gated-hyd.jpg",
      excerpt:
        "Why Indian families increasingly prefer integrated gated apartment and villa communities for security, amenities, and community living.",
      paragraphs: [
        "Over the past decade, homebuyer preferences across Hyderabad, Bengaluru, Chennai, and Pune have shifted decisively toward integrated gated communities—both high-rise townships and plotted villa enclaves.",
        "Round-the-clock manned gates, CCTV coverage, visitor management apps, and traffic-free podium gardens give children and senior citizens genuine peace of mind. Equally important are shared lifestyle amenities such as clubhouses, backup power, piped gas, and dedicated maintenance teams.",
        "When evaluating a gated community, check the monthly maintenance charge per Sq. Ft., builder track record for corpus-fund handover to the Residents' Welfare Association (RWA), and open green space percentage."
      ],
      highlights: [
        "24/7 perimeter security, intercom integration, and controlled visitor entry.",
        "Uninterrupted power backup, treated water supply, and managed waste recycling.",
        "Better long-term resale appeal and consistent community upkeep through an active RWA."
      ],
      quote:
        "A well-managed gated community protects both your family's daily comfort and your property's long-term resale value."
    },
    {
      id: "indian-home-buying-process",
      title: "Understanding the Indian Home Buying Process",
      category: "Buyer Checklist",
      author: "Meera Krishnan",
      date: "October 09, 2026",
      image: "img/indian/interior-living.jpg",
      excerpt:
        "A step-by-step walkthrough covering budget planning, RERA verification, home loan sanction, sale agreement, and sub-registrar registration.",
      paragraphs: [
        "Buying a home in India involves several legal and financial checkpoints that protect your ownership rights for decades. Starting with a clear budget—accounting for stamp duty, registration fees, GST (for under-construction units), and interior fit-out—prevents last-minute cash-flow stress.",
        "Always inspect the RERA registration number on the respective state portal, review the approved building plan and Occupancy Certificate (OC) for ready homes, and obtain an independent legal opinion on the Encumbrance Certificate (EC) and Mother Deed.",
        "Once your home loan is sanctioned by a scheduled bank or housing finance company, execute the Agreement of Sale carefully and complete stamp duty payment and registration at the local Sub-Registrar Office."
      ],
      highlights: [
        "Step 1: Shortlist RERA-approved projects and compare carpet area vs super built-up area.",
        "Step 2: Complete legal title due diligence (EC, Sale Deed chain, Occupancy Certificate).",
        "Step 3: Secure bank home loan pre-approval and verify all-inclusive cost sheet.",
        "Step 4: Execute Sale Deed registration, mutation, and utility name transfer."
      ],
      quote:
        "Never rush token payments before reviewing the draft Sale Agreement and verifying RERA and title documents."
    },
    {
      id: "top-residential-areas-bengaluru",
      title: "Top Residential Areas in Bengaluru",
      category: "Bengaluru Guide",
      author: "Ananya Rao",
      date: "September 26, 2026",
      image: "img/indian/prop-apt-blr.jpg",
      excerpt:
        "Comparing Whitefield, Indiranagar, Sarjapur Road, Hebbal, and Devanahalli for families, metro commuters, and villa seekers.",
      paragraphs: [
        "Bengaluru's Namma Metro Purple Line expansion has dramatically improved commute times between Whitefield, Indiranagar, MG Road, and West Bengaluru, boosting residential demand in neighbourhoods along the metro corridor.",
        "Whitefield and Sarjapur Road remain favourites for tech families seeking modern 2 BHK and 3 BHK gated apartments close to international schools and IT parks, whereas Indiranagar and Koramangala command enduring prestige for boutique duplexes and independent homes.",
        "Meanwhile, North Bengaluru—anchored by Hebbal, Yelahanka, and the Kempegowda International Airport belt—continues to draw villa buyers and long-term investors looking for wider roads and upcoming business parks."
      ],
      highlights: [
        "Whitefield: Strong metro connectivity, ITPL employment hub, and family-friendly apartments.",
        "Indiranagar: Walkable tree-lined avenues, boutique duplexes, and top dining & lifestyle access.",
        "Hebbal & North Bengaluru: Airport expressway access and spacious gated villa projects."
      ],
      quote:
        "In Bengaluru, proximity to an operational Metro station is quickly becoming the single biggest driver of rental and resale demand."
    }
  ];

  window.BHARAT_COMPANY = BHARAT_COMPANY;
  window.BHARAT_AGENTS = BHARAT_AGENTS;
  window.BHARAT_PROPERTIES = BHARAT_PROPERTIES;
  window.BHARAT_BLOGS = BHARAT_BLOGS;
})(window);
