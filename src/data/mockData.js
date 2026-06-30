export const MONITORED_PLATFORMS = [
  { id: 'custom-html', name: 'Custom HTML Portals', count: 650, status: 'healthy', description: 'Direct proprietary scraping on custom agency websites' },
  { id: 'opengov', name: 'OpenGov', count: 90, status: 'healthy', description: 'Modern cloud-based government procurement network' },
  { id: 'oregonbuys', name: 'OregonBuys', count: 40, status: 'healthy', description: 'State of Oregon e-procurement portal' },
  { id: 'demandstar', name: 'DemandStar', count: 35, status: 'checking', description: 'National government procurement portal' },
  { id: 'bonfire', name: 'Bonfire', count: 25, status: 'healthy', description: 'Structured bid management platform' },
  { id: 'bidlocker', name: 'BidLocker', count: 30, status: 'healthy', description: 'Secure digital bid submission platform' },
  { id: 'civicengage', name: 'CivicEngage', count: 45, status: 'healthy', description: 'Local municipal web portal network' },
  { id: 'biddingo', name: 'Biddingo', count: 15, status: 'checking', description: 'State/Provincial construction bid portal' }
];

export const STATES_LIST = [
  { code: 'OR', name: 'Oregon' },
  { code: 'WA', name: 'Washington' },
  { code: 'ID', name: 'Idaho' },
  { code: 'CA-N', name: 'Northern California' },
  { code: 'CA-CV', name: 'Central Valley California' },
  { code: 'CA-S', name: 'Southern California' },
  { code: 'NV', name: 'Nevada' },
  { code: 'UT', name: 'Utah' },
  { code: 'MT', name: 'Montana' },
  { code: 'AZ', name: 'Arizona' },
  { code: 'NM', name: 'New Mexico' },
  { code: 'CO', name: 'Colorado' }
];

export const INITIAL_LISTINGS = [
  {
    id: 'list-1',
    agency: 'City of Bend',
    state: 'OR',
    title: 'Water Treatment Plant Upgrade - Phase II',
    platform: 'Custom HTML Portals',
    time: '2 min ago',
    timestamp: '10:58 AM PT',
    estValue: '$4.2M - $4.8M',
    category: 'Water/Wastewater',
    details: 'Project includes installation of new pre-sedimentation basin, chemical feed system modifications, electrical upgrades, and SCADA integration. Bid bonds of 10% required.',
    link: 'https://bendoregon.gov/bids'
  },
  {
    id: 'list-2',
    agency: 'King County Dept of Transportation',
    state: 'WA',
    title: 'Seismic Retrofit - Cedar River Bridge #42',
    platform: 'OpenGov',
    time: '5 min ago',
    timestamp: '10:55 AM PT',
    estValue: '$7.5M',
    category: 'Bridge/Highway',
    details: 'Seismic strengthening of concrete columns, replacement of rocker bearings with elastomeric bearing pads, and installation of deck expansion joints.',
    link: 'https://procurement.kingcounty.gov'
  },
  {
    id: 'list-3',
    agency: 'Denver International Airport',
    state: 'CO',
    title: 'Runway 16L/34R Taxiway Expansion & Joint Rehab',
    platform: 'DemandStar',
    time: '12 min ago',
    timestamp: '10:48 AM PT',
    estValue: '$12.0M',
    category: 'Airport/Paving',
    details: 'Removal and replacement of 18,000 sq yards of concrete runway paving, under-slab stabilization, and installation of LED centerline lighting systems.',
    link: 'https://www.demandstar.com'
  },
  {
    id: 'list-4',
    agency: 'City of Phoenix Water Services',
    state: 'AZ',
    title: 'Zone 3D Transmission Main Installation (24-inch)',
    platform: 'CivicEngage',
    time: '24 min ago',
    timestamp: '10:36 AM PT',
    estValue: '$3.1M',
    category: 'Utilities',
    details: 'Installation of 8,500 linear feet of 24-inch ductile iron pipe, gate valves, blow-off assemblies, air release valves, and asphalt trench restoration.',
    link: 'https://phoenix.gov/solicitations'
  },
  {
    id: 'list-5',
    agency: 'Nevada Department of Transportation',
    state: 'NV',
    title: 'US-95 Asphalt Concrete Overlay - Clark County',
    platform: 'Custom HTML Portals',
    time: '41 min ago',
    timestamp: '10:19 AM PT',
    estValue: '$6.8M',
    category: 'Roadways',
    details: 'Cold milling asphalt concrete pavement and placing 2-inch plantmix bituminous surface with open-graded asphalt rubber wear course.',
    link: 'https://nevadadot.com/bids'
  },
  {
    id: 'list-6',
    agency: 'State of Oregon - DAS',
    state: 'OR',
    title: 'State Capitol Wing Mechanical Upgrade',
    platform: 'OregonBuys',
    time: '1 hour ago',
    timestamp: '9:45 AM PT',
    estValue: '$5.5M',
    category: 'HVAC/Mechanical',
    details: 'Complete decommissioning and replacement of dual absorption chillers and air handling units with low-GWP refrigerant heat pump chillers.',
    link: 'https://oregonbuys.gov'
  }
];

export const INITIAL_AMENDMENTS = [
  {
    id: 'amend-1',
    agency: 'Clark County Water Reclamation',
    state: 'NV',
    title: 'Outfall Pipeline System Expansion (Addendum #3)',
    platform: 'Custom HTML Portals',
    time: '4 min ago',
    timestamp: '10:56 AM PT',
    changeType: 'Schedule Change',
    changeDescription: 'Proposal submission deadline extended from July 8, 2026, to July 22, 2026. Pre-bid meeting minutes appended as Exhibit D.',
    details: 'Amends bid packet to clarify geotechnical bore reports for soil stability in Section 4. Contractor questions and official answers are uploaded.',
    link: 'https://clarkcountynv.gov/bids'
  },
  {
    id: 'amend-2',
    agency: 'City of Boise Purchasing',
    state: 'ID',
    title: 'Boise River Trail Reconstruction (Addendum #1)',
    platform: 'BidLocker',
    time: '18 min ago',
    timestamp: '10:42 AM PT',
    changeType: 'Scope Modification',
    changeDescription: 'Deleted Sheet C-104 (Retaining Wall Details) and replaced with Sheet C-104A. Added specification section for architectural concrete staining.',
    details: 'The concrete staining specification was omitted in the initial solicitation. Bidders must sign and return this addendum with their final bid packet.',
    link: 'https://bidlocker.us/a/boise'
  },
  {
    id: 'amend-3',
    agency: 'Utah Department of Transportation',
    state: 'UT',
    title: 'I-15 Corridor Pavement Preservation (Addendum #2)',
    platform: 'Custom HTML Portals',
    time: '35 min ago',
    timestamp: '10:25 AM PT',
    changeType: 'Wage Rate Updates',
    changeDescription: 'Updated Davis-Bacon Prevailing Wage Decision UT20260018 Modification 3 incorporated. Replaces original wage table.',
    details: 'Increases labor rates for heavy equipment operators and concrete finishers working on public highway infrastructure under state jurisdiction.',
    link: 'https://udot.utah.gov/contracts'
  },
  {
    id: 'amend-4',
    agency: 'Northern California Transit District',
    state: 'CA-N',
    title: 'Downtown Depot Seismic Upgrade (Clarification #1)',
    platform: 'Bonfire',
    time: '52 min ago',
    timestamp: '10:08 AM PT',
    changeType: 'Material Change',
    changeDescription: 'Clarified that structural steel members must be sourced domestically under Buy America Act. Substitutions rejected.',
    details: 'Answers bidder inquiries regarding steel fabrication and sourcing requirements. Certified steel mill test reports must be provided upon delivery.',
    link: 'https://nctd.bonfirehub.com'
  },
  {
    id: 'amend-5',
    agency: 'City of Boulder Public Works',
    state: 'CO',
    title: 'Boulder Creek Flood Mitigation (Addendum #4)',
    platform: 'Biddingo',
    time: '1 hour ago',
    timestamp: '9:50 AM PT',
    changeType: 'Bid Quantities',
    changeDescription: 'Adjusted Estimated Quantity for Item 203-01 (Common Excavation) from 4,500 CY to 5,250 CY. Added riprap specs.',
    details: 'Updated schedule of bid items in Excel spreadsheet. Contractors must download version 2.1 of the bid proposal form.',
    link: 'https://biddingo.com/boulder'
  }
];

export const INCOMING_LISTINGS = [
  {
    agency: 'Maricopa County DOT',
    state: 'AZ',
    title: 'Gilbert Road Bridge Substructure Repairs',
    platform: 'CivicEngage',
    time: 'Just now',
    timestamp: '11:00 AM PT',
    estValue: '$1.8M',
    category: 'Bridge/Highway',
    details: 'Drilled shaft repairs, concrete spall repair, epoxy crack injection, and cathodic protection installation at Pier 3 and Pier 4.',
    link: 'https://maricopa.gov/bids'
  },
  {
    agency: 'Central Valley Irrigation District',
    state: 'CA-CV',
    title: 'Canal Lateral 4 Lateral Pipe Conversion',
    platform: 'DemandStar',
    time: 'Just now',
    timestamp: '11:01 AM PT',
    estValue: '$5.2M',
    category: 'Water/Irrigation',
    details: 'Decommissioning of 4.5 miles of open earthen canal and replacement with 36-inch and 48-inch PVC piping, turnout flow meters, and concrete headwalls.',
    link: 'https://demandstar.com/cvid'
  },
  {
    agency: 'Southern California Water Authority',
    state: 'CA-S',
    title: 'Reservoir #3 Steel Tank Relining & Coating',
    platform: 'Bonfire',
    time: 'Just now',
    timestamp: '11:02 AM PT',
    estValue: '$2.9M',
    category: 'Water Systems',
    details: 'Sandblasting existing epoxy coating and applying high-solids polyurethane lining to internal surfaces of a 5-million gallon welded steel tank.',
    link: 'https://scwa.bonfirehub.com'
  },
  {
    agency: 'Montana Department of Transportation',
    state: 'MT',
    title: 'I-90 Guardrail Replacement - Missoula County',
    platform: 'Custom HTML Portals',
    time: 'Just now',
    timestamp: '11:03 AM PT',
    estValue: '$980K',
    category: 'Safety/Roadways',
    details: 'Removal and replacement of damaged steel w-beam guardrail and timber posts. Installation of MASH-compliant energy absorbing end terminals.',
    link: 'https://mdt.mt.gov/solicitations'
  },
  {
    agency: 'New Mexico DOT District 2',
    state: 'NM',
    title: 'US-70 Culvert Cleanout and Rehabilitation',
    platform: 'OregonBuys',
    time: 'Just now',
    timestamp: '11:04 AM PT',
    estValue: '$1.4M',
    category: 'Drainage',
    details: 'High-pressure cleaning of 42 corrugated metal pipe culverts and installation of centrifugally cast concrete pipe (CCCP) liner.',
    link: 'https://nmdot.gov/bids'
  }
];

export const INCOMING_AMENDMENTS = [
  {
    agency: 'City of Seattle Public Utilities',
    state: 'WA',
    title: 'Water Main Upgrades - Capitol Hill (Addendum #2)',
    platform: 'OpenGov',
    time: 'Just now',
    timestamp: '11:00 AM PT',
    changeType: 'Scope Modification',
    changeDescription: 'Relocated connection point at 15th Ave & E Harrison St. Added requirement for night work traffic control plan.',
    details: 'Bidders must include pricing for night shift shift-differentials in accordance with updated Schedule B in bid sheet.',
    link: 'https://seattle.gov/solicitations'
  },
  {
    agency: 'Colorado DOT Region 4',
    state: 'CO',
    title: 'I-25 Rest Area Paving & Lighting (Addendum #3)',
    platform: 'Custom HTML Portals',
    time: 'Just now',
    timestamp: '11:01 AM PT',
    changeType: 'Specification Change',
    changeDescription: 'Specified LED fixture manufacturer changed to Cree Lighting or approved equivalent. Deleted solar pole option.',
    details: 'Refers to section 613 of the project special provisions. Electronic submittals must incorporate electrical diagram rev 3.',
    link: 'https://codot.gov/bids'
  },
  {
    agency: 'City of Reno Public Works',
    state: 'NV',
    title: 'Downtown Drainage Improvements (Addendum #1)',
    platform: 'BidLocker',
    time: 'Just now',
    timestamp: '11:02 AM PT',
    changeType: 'Date Extension',
    changeDescription: 'Mandatory pre-bid conference date rescheduled to July 14, 2026. Bid opening moved to August 4, 2026.',
    details: 'Allows bidders extra time to complete site visits and request utilities locate maps. Signatures required on acknowledgment page.',
    link: 'https://bidlocker.us/reno'
  },
  {
    agency: 'Oregon Dept of Fish & Wildlife',
    state: 'OR',
    title: 'Fish Hatchery Intake Screen Rehab (Clarification #2)',
    platform: 'OregonBuys',
    time: 'Just now',
    timestamp: '11:03 AM PT',
    changeType: 'Design Change',
    changeDescription: 'Clarified that stainless steel screen mesh must be Grade 316. Grade 304 will be rejected.',
    details: 'Clarification issued in response to contractor query submitted June 28 regarding corrosion resistance in brackish conditions.',
    link: 'https://oregonbuys.gov'
  }
];

export function getStateName(code) {
  const state = STATES_LIST.find(s => s.code === code);
  return state ? state.name : code;
}
