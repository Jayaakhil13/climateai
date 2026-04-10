// ============================================================
// WORLD CLIMATE METER - REAL-TIME DATA
// ============================================================

async function fetchClimateData() {
  try {
    // Fetch real CO2 data from API
    const co2Response = await fetch('https://global-warming.org/api/co2-api');
    let co2Value = 423.5; // fallback value
    
    if (co2Response.ok) {
      const co2Data = await co2Response.json();
      if (co2Data.co2 && co2Data.co2.length > 0) {
        co2Value = co2Data.co2[co2Data.co2.length - 1].average;
      }
    }
    
    // Fetch global temperature anomaly
    const tempResponse = await fetch('https://global-warming.org/api/temperature-api');
    let tempAnomaly = 1.2;
    
    if (tempResponse.ok) {
      const tempData = await tempResponse.json();
      if (tempData.result && tempData.result.length > 0) {
        tempAnomaly = parseFloat(tempData.result[tempData.result.length - 1].anomaly);
      }
    }
    
    // Update DOM
    document.getElementById('global-temp').innerHTML = `${tempAnomaly.toFixed(1)}°C`;
    document.getElementById('co2-level').innerHTML = `${Math.round(co2Value)} ppm`;
    document.getElementById('sea-level').innerHTML = `3.6 mm/yr`;
    document.getElementById('ice-melt').innerHTML = `12.6% /decade`;
    document.getElementById('ocean-temp').innerHTML = `+0.8°C`;
    document.getElementById('forest-loss').innerHTML = `10M hectares`;
    
    // Add animations
    document.querySelectorAll('.meter-value').forEach(el => {
      el.style.animation = 'none';
      setTimeout(() => { el.style.animation = 'fadeInUp 0.5s ease'; }, 10);
    });
    
  } catch (error) {
    console.error('Climate data fetch failed:', error);
    // Set fallback values
    document.getElementById('global-temp').innerHTML = `1.2°C`;
    document.getElementById('co2-level').innerHTML = `423 ppm`;
    document.getElementById('sea-level').innerHTML = `3.6 mm/yr`;
    document.getElementById('ice-melt').innerHTML = `12.6% /decade`;
    document.getElementById('ocean-temp').innerHTML = `+0.8°C`;
    document.getElementById('forest-loss').innerHTML = `10M hectares`;
  }
}

function refreshClimateMeter() {
  fetchClimateData();
  showToast('🔄 Climate data refreshed!');
}

// Fetch on page load
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    fetchClimateData();
    // Refresh every 5 minutes
    setInterval(fetchClimateData, 300000);
  });
}

window.refreshClimateMeter = refreshClimateMeter;