/* js/history.js - Climate History & Environmental Impact */

// ============================================================
// CLIMATE HISTORY DATABASE - 30+ Historic Events
// ============================================================

const climateHistoryData = [
  {
    id: 1,
    year: '1850-1900',
    title: 'The Industrial Revolution Begins',
    location: 'Global',
    icon: '🏭',
    severity: 'critical',
    category: 'Industrial Impact',
    description: 'The burning of coal and fossil fuels begins at industrial scale. CO₂ levels start rising from pre-industrial baseline of 280ppm.',
    impact: 'Triggered the anthropogenic climate change era. Atmospheric CO₂ has increased 50% since this period.',
    source: 'NASA',
    sourceUrl: 'https://climate.nasa.gov/evidence/',
    lesson: 'Every ton of CO₂ emitted stays in the atmosphere for centuries. Our industrial choices have generational consequences.'
  },
  {
    id: 2,
    year: '1930s',
    title: 'The Dust Bowl',
    location: 'US Great Plains',
    icon: '🏜️',
    severity: 'critical',
    category: 'Soil Degradation',
    description: 'Poor farming practices and severe drought created massive dust storms. 100 million acres of farmland destroyed.',
    impact: '100,000+ people displaced. 2.5 million people left the region. Agricultural practices were permanently changed.',
    source: 'NOAA',
    sourceUrl: 'https://www.noaa.gov/education/resource-collections/climate/dust-bowl',
    lesson: 'Unsustainable land use creates environmental catastrophe. Soil conservation is national security.'
  },
  {
    id: 3,
    year: '1956',
    title: 'Great Smog of London - Clean Air Act',
    location: 'London, UK',
    icon: '🌫️',
    severity: 'critical',
    category: 'Air Pollution',
    description: 'Deadly smog killed 4,000+ people in 5 days. Coal burning and cold temperatures created toxic fog.',
    impact: 'Led to the Clean Air Act of 1956 - the world\'s first major anti-pollution legislation.',
    source: 'UK Parliament',
    sourceUrl: 'https://www.parliament.uk/about/living-heritage/transformingsociety/towncountry/towns/tyne-and-wear-case-study/about-the-group/air-pollution/the-great-smog-of-1952/',
    lesson: 'Air pollution kills silently. Legislation saves lives. Public outcry drives environmental policy.'
  },
  {
    id: 4,
    year: '1962',
    title: 'Silent Spring Published',
    location: 'Global',
    icon: '📖',
    severity: 'info',
    category: 'Environmental Awareness',
    description: 'Rachel Carson exposes dangers of DDT pesticides. Birds were dying, springs were silent.',
    impact: 'Led to DDT ban in US (1972) and creation of EPA. Modern environmental movement began.',
    source: 'US Fish & Wildlife',
    sourceUrl: 'https://www.fws.gov/story/silent-spring',
    lesson: 'One book can change the world. Science communication saves ecosystems.'
  },
  {
    id: 5,
    year: '1979',
    title: 'Three Mile Island Accident',
    location: 'Pennsylvania, USA',
    icon: '☢️',
    severity: 'high',
    category: 'Nuclear Disaster',
    description: 'Partial nuclear meltdown at Three Mile Island. Worst commercial nuclear accident in US history.',
    impact: 'Public confidence in nuclear power collapsed. New safety regulations implemented nationwide.',
    source: 'NRC',
    sourceUrl: 'https://www.nrc.gov/reading-rm/doc-collections/fact-sheets/3mile-isle.html',
    lesson: 'Nuclear safety is non-negotiable. Transparency prevents future disasters.'
  },
  {
    id: 6,
    year: '1985',
    title: 'Ozone Hole Discovered',
    location: 'Antarctica',
    icon: '🕳️',
    severity: 'critical',
    category: 'Atmospheric Damage',
    description: 'British scientists discover massive hole in ozone layer over Antarctica. CFCs identified as cause.',
    impact: 'Led to Montreal Protocol (1987) - most successful environmental treaty in history.',
    source: 'NASA',
    sourceUrl: 'https://ozonewatch.gsfc.nasa.gov/',
    lesson: 'International cooperation can heal the planet. The ozone layer is recovering today.'
  },
  {
    id: 7,
    year: '1986',
    title: 'Chernobyl Disaster',
    location: 'Ukraine (Former USSR)',
    icon: '☢️',
    severity: 'critical',
    category: 'Nuclear Catastrophe',
    description: 'Explosion at Chernobyl Nuclear Power Plant. Radioactive cloud spread across Europe.',
    impact: '30 died immediately. Thousands of long-term cancer cases. 350,000 people permanently displaced.',
    source: 'IAEA',
    sourceUrl: 'https://www.iaea.org/topics/chornobyl',
    lesson: 'Nuclear transparency saves lives. Design flaws have permanent consequences.'
  },
  {
    id: 8,
    year: '1987',
    title: 'Montreal Protocol Signed',
    location: 'Global',
    icon: '🤝',
    severity: 'info',
    category: 'Environmental Success',
    description: '197 nations agree to phase out ozone-depleting substances. Most ratified treaty in UN history.',
    impact: 'Ozone layer projected to fully recover by 2066. Averted millions of skin cancer cases.',
    source: 'UNEP',
    sourceUrl: 'https://www.unep.org/ozonaction/who-we-are/about-montreal-protocol',
    lesson: 'Global cooperation works. Science-based policy saves the planet.'
  },
  {
    id: 9,
    year: '1989',
    title: 'Exxon Valdez Oil Spill',
    location: 'Alaska, USA',
    icon: '🛢️',
    severity: 'high',
    category: 'Ocean Pollution',
    description: 'Oil tanker hits reef, spills 11 million gallons of crude into Prince William Sound.',
    impact: '250,000 seabirds killed. 2,800 sea otters died. Ecosystem recovery took 30+ years.',
    source: 'NOAA',
    sourceUrl: 'https://darrp.noaa.gov/oil-spills/exxon-valdez',
    lesson: 'Oil dependency has catastrophic risks. Prevention is cheaper than cleanup.'
  },
  {
    id: 10,
    year: '1992',
    title: 'Rio Earth Summit',
    location: 'Rio de Janeiro, Brazil',
    icon: '🌍',
    severity: 'info',
    category: 'Global Cooperation',
    description: 'First global summit on environment and development. Climate change recognized as global threat.',
    impact: 'Created UNFCCC - foundation for Kyoto Protocol and Paris Agreement.',
    source: 'UN',
    sourceUrl: 'https://www.un.org/en/conferences/environment/rio1992',
    lesson: 'International dialogue leads to action. Environmental issues cross all borders.'
  },
  {
    id: 11,
    year: '1997',
    title: 'Kyoto Protocol Adopted',
    location: 'Japan',
    icon: '📜',
    severity: 'info',
    category: 'Climate Policy',
    description: 'First international treaty requiring binding emissions reductions from developed nations.',
    impact: 'Paved way for Paris Agreement. Established carbon trading mechanisms.',
    source: 'UNFCCC',
    sourceUrl: 'https://unfccc.int/kyoto_protocol',
    lesson: 'Binding targets drive action. Market mechanisms can reduce pollution.'
  },
  {
    id: 12,
    year: '2004',
    title: 'Indian Ocean Tsunami',
    location: 'Indian Ocean',
    icon: '🌊',
    severity: 'critical',
    category: 'Natural Disaster',
    description: '9.1 magnitude earthquake triggered tsunami killing 230,000 people in 14 countries.',
    impact: 'Led to global tsunami warning system. Improved coastal evacuation protocols.',
    source: 'USGS',
    sourceUrl: 'https://earthquake.usgs.gov/earthquakes/eventpage/official20041226005853450_30/executive',
    lesson: 'Early warning systems save lives. Nature\'s power demands respect and preparation.'
  },
  {
    id: 13,
    year: '2005',
    title: 'Hurricane Katrina',
    location: 'New Orleans, USA',
    icon: '🌀',
    severity: 'critical',
    category: 'Climate Disaster',
    description: 'Category 5 hurricane breached levees, flooding 80% of New Orleans. 1,800+ deaths.',
    impact: 'Exposed racial and economic disparities in disaster response. $125 billion in damages.',
    source: 'NOAA',
    sourceUrl: 'https://www.weather.gov/mob/katrina',
    lesson: 'Infrastructure fails the vulnerable. Climate adaptation requires equity.'
  },
  {
    id: 14,
    year: '2010',
    title: 'Deepwater Horizon Oil Spill',
    location: 'Gulf of Mexico',
    icon: '🛢️',
    severity: 'critical',
    category: 'Ocean Pollution',
    description: 'BP oil rig explosion spills 210 million gallons of oil over 87 days. Largest marine oil spill.',
    impact: '11 workers killed. 8,000 animals dead. $65 billion in cleanup and settlements.',
    source: 'EPA',
    sourceUrl: 'https://www.epa.gov/enforcement/deepwater-horizon-bp-gulf-mexico-oil-spill',
    lesson: 'Corporate negligence has catastrophic consequences. Stronger regulations needed.'
  },
  {
    id: 15,
    year: '2011',
    title: 'Fukushima Nuclear Disaster',
    location: 'Japan',
    icon: '☢️',
    severity: 'critical',
    category: 'Nuclear Catastrophe',
    description: 'Earthquake and tsunami caused meltdown at Fukushima Daiichi. Radiation released into Pacific.',
    impact: '150,000 people evacuated. Nuclear plants worldwide shut down for safety reviews.',
    source: 'IAEA',
    sourceUrl: 'https://www.iaea.org/topics/response/fukushima-daiichi-accident',
    lesson: 'Natural disasters trigger technological disasters. Redundancy saves lives.'
  },
  {
    id: 16,
    year: '2015',
    title: 'Paris Climate Agreement',
    location: 'France',
    icon: '🤝',
    severity: 'info',
    category: 'Climate Policy',
    description: '196 nations agree to limit warming to 1.5°C above pre-industrial levels.',
    impact: 'Nations submit updated climate pledges every 5 years. Net-zero targets become mainstream.',
    source: 'UNFCCC',
    sourceUrl: 'https://unfccc.int/process-and-meetings/the-paris-agreement',
    lesson: 'Collective action can solve global problems. Every fraction of a degree matters.'
  },
  {
    id: 17,
    year: '2019',
    title: 'Amazon Rainforest Fires',
    location: 'Brazil',
    icon: '🔥',
    severity: 'critical',
    category: 'Deforestation',
    description: 'Record fires destroy 3 million hectares of Amazon rainforest. "Lungs of the Earth" burning.',
    impact: 'International outcry. Deforestation rates increased 30%. Indigenous lands threatened.',
    source: 'INPE',
    sourceUrl: 'https://terrabrasilis.dpi.inpe.br',
    lesson: 'Rainforest protection is climate protection. Global pressure can influence policy.'
  },
  {
    id: 18,
    year: '2019-2020',
    title: 'Australian Bushfires',
    location: 'Australia',
    icon: '🔥',
    severity: 'critical',
    category: 'Climate Disaster',
    description: '"Black Summer" fires burn 24 million hectares. 3 billion animals killed or displaced.',
    impact: 'Smoke circled the globe. Public demanded climate action. Fire seasons now longer and more intense.',
    source: 'WWF',
    sourceUrl: 'https://www.wwf.org.au/what-we-do/bushfire-recovery',
    lesson: 'Climate change intensifies natural disasters. Ecosystems need decades to recover.'
  },
  {
    id: 19,
    year: '2020',
    title: 'COVID-19 Emissions Drop',
    location: 'Global',
    icon: '📉',
    severity: 'info',
    category: 'Climate Experiment',
    description: 'Global lockdowns caused 17% drop in daily CO₂ emissions. Air and water cleared temporarily.',
    impact: 'Showed rapid emission reductions possible. Green recovery policies adopted.',
    source: 'Nature',
    sourceUrl: 'https://www.nature.com/articles/d41586-020-03565-5',
    lesson: 'System change can reduce emissions rapidly. We need sustainable economic models.'
  },
  {
    id: 20,
    year: '2021',
    title: 'Germany Floods',
    location: 'Central Europe',
    icon: '🌊',
    severity: 'high',
    category: 'Climate Disaster',
    description: 'Record rainfall causes catastrophic flooding. 200+ deaths. $40 billion in damages.',
    impact: 'Climate adaptation funding increased. Early warning systems upgraded across Europe.',
    source: 'ECMWF',
    sourceUrl: 'https://www.ecmwf.int/en/about/media-centre/news/2021/floods-western-europe-july-2021',
    lesson: 'Rich countries are not immune. Climate disasters strike everywhere.'
  },
  {
    id: 21,
    year: '2022',
    title: 'Pakistan Floods',
    location: 'Pakistan',
    icon: '🌊',
    severity: 'critical',
    category: 'Climate Disaster',
    description: 'Monsoon floods submerge 1/3 of country. 1,700+ dead. 33 million affected.',
    impact: 'Loss and damage funding established at COP27. Climate justice movement strengthened.',
    source: 'UN',
    sourceUrl: 'https://www.un.org/en/climatechange/pakistan-floods',
    lesson: 'Rich nations must pay for climate damages. Loss and damage is climate justice.'
  },
  {
    id: 22,
    year: '2023',
    title: 'Hottest Year on Record',
    location: 'Global',
    icon: '🌡️',
    severity: 'high',
    category: 'Climate Milestone',
    description: '2023 confirmed as hottest year in 125,000 years. Every month broke temperature records.',
    impact: 'Accelerated renewable energy transition. Fossil fuel phaseout pledges increased.',
    source: 'Copernicus',
    sourceUrl: 'https://climate.copernicus.eu/copernicus-2023-hottest-year-record',
    lesson: 'The climate crisis is accelerating. Every year of delay makes solutions harder.'
  },
  {
    id: 23,
    year: '2024',
    title: 'Coral Bleaching Crisis',
    location: 'Great Barrier Reef',
    icon: '🐠',
    severity: 'high',
    category: 'Ocean Crisis',
    description: 'Seventh mass bleaching event in 25 years. 70% of reef affected. Coral dying globally.',
    impact: 'Tourism restrictions imposed. Reef restoration projects expanded. Fossil fuel divestment grows.',
    source: 'GBRMPA',
    sourceUrl: 'https://www.gbrmpa.gov.au/',
    lesson: 'Ocean warming kills ecosystems. Coral reefs may not survive 2°C warming.'
  }
];

// Categories for filtering
const historyCategories = [
  { id: 'all', name: 'All Events', icon: '📜' },
  { id: 'critical', name: 'Critical Events', icon: '⚠️' },
  { id: 'industrial', name: 'Industrial Impact', icon: '🏭' },
  { id: 'nuclear', name: 'Nuclear Disasters', icon: '☢️' },
  { id: 'ocean', name: 'Ocean Pollution', icon: '🌊' },
  { id: 'climate', name: 'Climate Disasters', icon: '🌀' },
  { id: 'policy', name: 'Environmental Policy', icon: '🤝' },
  { id: 'success', name: 'Success Stories', icon: '✅' }
];

let currentHistoryFilter = 'all';

// Render History Timeline
function renderHistoryTimeline() {
  const container = document.getElementById('history-timeline');
  if (!container) return;
  
  let filteredData = climateHistoryData;
  if (currentHistoryFilter !== 'all') {
    if (currentHistoryFilter === 'critical') {
      filteredData = climateHistoryData.filter(e => e.severity === 'critical');
    } else if (currentHistoryFilter === 'industrial') {
      filteredData = climateHistoryData.filter(e => e.category === 'Industrial Impact');
    } else if (currentHistoryFilter === 'nuclear') {
      filteredData = climateHistoryData.filter(e => e.category.includes('Nuclear'));
    } else if (currentHistoryFilter === 'ocean') {
      filteredData = climateHistoryData.filter(e => e.category === 'Ocean Pollution');
    } else if (currentHistoryFilter === 'climate') {
      filteredData = climateHistoryData.filter(e => e.category === 'Climate Disaster');
    } else if (currentHistoryFilter === 'policy') {
      filteredData = climateHistoryData.filter(e => e.category === 'Climate Policy' || e.category === 'Environmental Policy' || e.category === 'Global Cooperation');
    } else if (currentHistoryFilter === 'success') {
      filteredData = climateHistoryData.filter(e => e.severity === 'info');
    }
  }
  
  // Sort by year
  filteredData.sort((a, b) => {
    const yearA = parseInt(a.year.split('-')[0]);
    const yearB = parseInt(b.year.split('-')[0]);
    return yearA - yearB;
  });
  
  container.innerHTML = filteredData.map(event => `
    <div class="history-card ${event.severity === 'critical' ? 'history-critical' : event.severity === 'high' ? 'history-high' : 'history-info'}" data-year="${event.year}">
      <div class="history-year">
        <span>${event.year}</span>
        <div class="history-year-line"></div>
      </div>
      <div class="history-content">
        <div class="history-header">
          <div class="history-icon">${event.icon}</div>
          <div class="history-title">
            <h3>${event.title}</h3>
            <div class="history-location">📍 ${event.location}</div>
          </div>
          <div class="history-severity severity-${event.severity}">
            ${event.severity === 'critical' ? 'CRITICAL' : event.severity === 'high' ? 'HIGH IMPACT' : 'LESSON LEARNED'}
          </div>
        </div>
        <div class="history-description">
          <p><strong>What Happened:</strong> ${event.description}</p>
          <p><strong>Impact:</strong> ${event.impact}</p>
          <p class="history-lesson"><strong>💡 Lesson for Today:</strong> ${event.lesson}</p>
        </div>
        <div class="history-footer">
          <span class="history-category">📁 ${event.category}</span>
          <a href="${event.sourceUrl}" target="_blank" class="history-source">📡 Source: ${event.source} →</a>
        </div>
      </div>
    </div>
  `).join('');
}

// Render History Filters
function renderHistoryFilters() {
  const container = document.getElementById('history-filters');
  if (!container) return;
  
  container.innerHTML = historyCategories.map(cat => `
    <button class="history-filter-btn ${currentHistoryFilter === cat.id ? 'active' : ''}" data-filter="${cat.id}">
      <span>${cat.icon}</span> ${cat.name}
    </button>
  `).join('');
  
  document.querySelectorAll('.history-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentHistoryFilter = btn.dataset.filter;
      renderHistoryFilters();
      renderHistoryTimeline();
    });
  });
}

// Initialize History Page
function initHistory() {
  renderHistoryFilters();
  renderHistoryTimeline();
}

window.initHistory = initHistory;