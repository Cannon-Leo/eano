// All site copy lives here. DUMMY: specs, case studies, commitments, company facts and contacts are stand-in content until Eano supplies real figures.
export const segments = [
  { id: 'homes', num: '01', name: 'Homes', img: '/media/home.jpg', alt: 'A modern house at dusk with lit windows and solar on the roof',
    title: 'Backup that you stop thinking about.',
    body: 'Rooftop solar and an Eano Cell battery, with an Eano Hub deciding when to charge, when to draw and when to use the grid.',
    points: [['sun', 'Solar sized from your real usage, not a package size'], ['battery-charging', 'Battery backup for the circuits you choose'], ['smartphone', 'Live view of your system in the Eano app'], ['wrench', 'Installation and aftercare by Eano technicians']],
    who: 'Homeowners and residential developers' },
  { id: 'business', num: '02', name: 'Business', img: '/media/business.jpg', alt: 'A warehouse with a solar roof at dusk',
    title: 'Lower running costs, fewer generator hours.',
    body: 'Rooftop and carport solar with commercial storage, designed around your load profile and the tariff you actually pay.',
    points: [['chart-line', 'Load study and savings model before you commit'], ['battery', 'Storage for peak shaving and backup'], ['plug-zap', 'Integration with existing generators and switchgear'], ['file-text', 'Financing and supply structures to suit your balance sheet']],
    who: 'Factories, offices, hotels, hospitals, retail and agriculture' },
  { id: 'offgrid', num: '03', name: 'Off grid', img: '/media/node.jpg', alt: 'An Eano Node container with a solar canopy at dusk',
    title: 'A power station that arrives on a truck.',
    body: 'Eano Node packs solar, batteries, inverters and controls into a shipping container, ready to energise a mini grid or a remote site.',
    points: [['truck', 'Factory built and tested, then shipped to site'], ['radio-tower', 'Remote monitoring over cellular or satellite'], ['users', 'Metering and customer management for mini grid operators'], ['shield-check', 'Built for heat, dust and long service intervals']],
    who: 'Communities, clinics, schools, telecom sites, mines and farms' },
  { id: 'utility', num: '04', name: 'Utility', img: '/media/utility.jpg', alt: 'Aerial view of a solar plant and battery yard at dusk',
    title: 'Plants that are bankable from day one.',
    body: 'Eano develops, builds and operates solar and battery storage plants, alone or with partners, from land and permits to long term operation.',
    points: [['map', 'Site selection, permits and grid connection studies'], ['hard-hat', 'EPC delivery with our own engineering team'], ['zap', 'Battery storage for firming and grid services'], ['activity', 'Operations and maintenance with performance reporting']],
    who: 'Utilities, independent power producers and investors' },
];

export const index = [
  { num: '01', name: 'Eano Cell', kind: 'Wall mounted battery', line: 'Backup for the circuits you choose', href: '/products#cell', img: '/media/tt-cell.jpg' },
  { num: '02', name: 'Eano Hub', kind: 'Hybrid inverter and controller', line: 'Decides when to charge, draw and export', href: '/products#hub', img: '/media/hubmacro.jpg' },
  { num: '03', name: 'Eano Node', kind: 'Containerised mini grid', line: 'A power station that arrives on a truck', href: '/products#node', img: '/media/node.jpg' },
  { num: '04', name: 'Eano Console', kind: 'Monitoring software', line: 'Every system reports to one place', href: '/platform', img: '/media/macro.jpg' },
  { num: '05', name: 'Homes', kind: 'Residential solar and storage', line: 'Sized from how your household uses power', href: '/solutions#homes', img: '/media/home.jpg' },
  { num: '06', name: 'Business', kind: 'Commercial and industrial', line: 'Built around your load profile', href: '/solutions#business', img: '/media/business.jpg' },
  { num: '07', name: 'Off grid', kind: 'Mini grids and remote sites', line: 'Power where the grid does not reach', href: '/solutions#offgrid', img: '/media/node.jpg' },
  { num: '08', name: 'Utility', kind: 'Grid scale solar and storage', line: 'Development, EPC and operation', href: '/solutions#utility', img: '/media/utility.jpg' },
];

export const work = [
  { name: 'Clinics', img: '/media/node.jpg', line: 'Cold chain and theatre lights that keep running through outages.', case: '24 bed health centre, Rovaniemi: 30 kWp, 90 kWh, no outage since install' },
  { name: 'Telecom sites', img: '/media/utility.jpg', line: 'Towers that stop burning diesel between refuelling trips.', case: '18 tower sites, Lapland: generator hours down 82%' },
  { name: 'Estates', img: '/media/home.jpg', line: 'Shared solar and storage for a whole development.', case: '64 home estate, Espoo: 220 kWp shared array' },
  { name: 'Factories', img: '/media/business.jpg', line: 'Rooftop arrays and storage sized to the production shift.', case: 'Packaging plant, Tampere: 1.2 MWp roof, 38% lower power bill' },
  { name: 'Farms', img: '/media/hero.jpg', line: 'Irrigation and cold rooms on power the farm produces.', case: 'Dairy farm, Seinäjoki: 2 Nodes running the milking parlour and a cold room' },
];

export const products = [
  { id: 'cell', name: 'Eano Cell', kind: 'Wall mounted battery', series: '01 · Battery', still: '/media/cell.jpg', tt: 'tt-cell',
    line: 'Backup for the circuits you choose.',
    body: 'A slim battery for homes and small businesses. Stack units for more capacity; the amber strip shows state of charge at a glance.',
    statement: 'The Cell sits quietly on a wall for years. The only thing it asks of you is to glance at the amber strip.',
    specs: [['Usable capacity', '10.2 kWh per unit'], ['Continuous power', '5 kW'], ['Chemistry', 'LiFePO4'], ['Warranty', '10 years'], ['Mounting', 'Wall or floor']] },
  { id: 'hub', name: 'Eano Hub', kind: 'Hybrid inverter and site controller', series: '02 · Controller', still: '/media/hubmacro.jpg', tt: 'tt-hub',
    line: 'The brain of every Eano system.',
    body: 'It converts solar and battery power, manages the grid and generator, and reports every reading to Eano Console.',
    statement: 'Every decision about where power comes from and where it goes is made here, many times a second.',
    specs: [['Rated output', '8 kW'], ['Solar inputs', '2 MPPT'], ['Phases', 'Single or three'], ['Connectivity', 'Wi‑Fi, Ethernet, 4G'], ['Warranty', '10 years']] },
  { id: 'node', name: 'Eano Node', kind: 'Containerised mini grid', series: '03 · Mini grid', still: '/media/node.jpg', tt: 'tt-node',
    line: 'A power station that arrives on a truck.',
    body: 'Solar, storage, inverters and controls in a 20 foot container, factory tested and shipped ready to connect.',
    statement: 'Built and tested in the factory, so the site work is a foundation, a crane and a connection.',
    specs: [['Solar array', '60 kWp'], ['Storage', '200 kWh'], ['Output', '50 kVA'], ['Monitoring', '4G or satellite'], ['Footprint', '20 ft container']] },
];

export const commitments = [
  { id: 'overview', name: 'Overview', img: '/media/macro.jpg', body: 'Eano designs, builds and runs solar and battery systems for homes, businesses, off grid communities and the grid, and stays responsible for them after the install.' },
  { id: 'safety', name: 'Health and Safety', img: '/media/business.jpg', body: 'Every crew works to a written method statement, with fall protection on every roof and lock out on every live circuit. We report every incident and near miss, and review each one within a week.' },
  { id: 'quality', name: 'Quality', img: '/media/family.jpg', body: 'Every system is commissioned against a 120 point checklist and signed off by a second engineer. Our processes follow ISO 9001, and every installer is certified on the equipment they fit.' },
  { id: 'environment', name: 'Environment', img: '/media/hero.jpg', body: 'We take back every battery we install at the end of its life and send it to licensed recyclers. Sites are left as we found them, with packaging and cable offcuts removed the same day.' },
  { id: 'governance', name: 'Governance', img: '/media/utility.jpg', body: 'An independent board oversees the company, and accounts are audited every year. We publish a yearly report on installed capacity, uptime and the diesel our systems replaced.' },
];
