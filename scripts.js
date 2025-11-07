// Fetch planetary data from an external API (could be NASA Horizons API)
function fetchPlanetData() {
  // For demo purposes, we'll mock the planet data
  return [
    { name: "Earth", R: 8.2, z: 0.02, Plife: 1.0 },
    { name: "Mars", R: 1.5, z: 0.1, Plife: 0.75 },
    { name: "Proxima b", R: 4.2, z: 0.05, Plife: 0.8 },
    // Add more planets as needed
  ];
}

// Plot the life finder map using Plotly
function plotMap(planetData) {
  const x = planetData.map(p => p.R);
  const y = planetData.map(p => p.z);
  const colors = planetData.map(p => p.Plife); // Color by life probability

  const trace = {
    x: x,
    y: y,
    mode: 'markers',
    marker: {
      color: colors,
      colorscale: 'Viridis',
      size: 12,
      opacity: 0.7
    }
  };

  const layout = {
    title: 'Life Finder Map',
    xaxis: { title: 'Radial Distance (kpc)' },
    yaxis: { title: 'Vertical Distance (kpc)' },
    showlegend: false
  };

  Plotly.newPlot('lifeFinderMap', [trace], layout);
}

// Filter planets based on the threshold from the slider
function updateMapWithThreshold(threshold) {
  const planetData = fetchPlanetData();
  const filteredData = planetData.filter(p => p.Plife >= threshold);
  plotMap(filteredData);
}

// Initialize the map with the threshold value
document.getElementById('lifeThresholdSlider').addEventListener('input', function(event) {
  const threshold = event.target.value;
  document.getElementById('lifeThresholdValue').innerText = threshold;
  updateMapWithThreshold(threshold);
});

// Initial plot on page load
updateMapWithThreshold(0.5);
