const form = document.getElementById('footprint-form');
const scoreValue = document.getElementById('score-value');
const savingsValue = document.getElementById('savings-value');
const statusText = document.getElementById('status-text');
const actionsList = document.getElementById('actions-list');
const activitySelect = document.getElementById('activitySelect');
const trackButton = document.getElementById('trackButton');
const historyContainer = document.getElementById('history');
const progressFill = document.getElementById('progress-fill');
const progressLabel = document.getElementById('progress-label');
const breakdownDetails = document.getElementById('breakdown-details');

let breakdownChart = null;

const actionOptions = [
  {
    id: 'publicTransport',
    title: 'Take public transport',
    description: 'Switch one car trip to public transit.',
    savings: 4.2,
    category: 'transport',
  },
  {
    id: 'reduceMeat',
    title: 'Eat one plant-based meal',
    description: 'Replace a meat meal with plant-based food.',
    savings: 2.5,
    category: 'diet',
  },
  {
    id: 'saveElectricity',
    title: 'Lower thermostat by 2°C',
    description: 'Reduce home electricity and heating usage.',
    savings: 3.1,
    category: 'energy',
  },
  {
    id: 'recycle',
    title: 'Recycle more waste',
    description: 'Recycle plastics, paper, and metal regularly.',
    savings: 1.8,
    category: 'waste',
  },
  {
    id: 'bikeCommute',
    title: 'Bike instead of drive',
    description: 'Replace short car trips with cycling.',
    savings: 5.6,
    category: 'transport',
  },
];

const initialState = {
  lastScore: null,
  history: [],
  baseline: {
    carMiles: 40,
    electricity: 25,
    flights: 0,
    diet: 'mixed',
  },
};

const savedState = JSON.parse(localStorage.getItem('carbonAppState') || 'null');
const state = savedState || initialState;

// Enhanced CO2 emission factors (kg CO2e)
const emissionFactors = {
  car: {
    co2_per_mile: 0.41, // Average car emissions
  },
  electricity: {
    co2_per_kwh: 0.385, // US average grid
  },
  flight: {
    co2_per_mile: 0.255, // Per person, economy
  },
  diet: {
    meat: 22.5,
    mixed: 15.8,
    plant: 9.5,
  },
};

function calculateFootprintBreakdown(baseline) {
  const carEmissions = baseline.carMiles * emissionFactors.car.co2_per_mile;
  const electricityEmissions = baseline.electricity * 7 * emissionFactors.electricity.co2_per_kwh; // 7 days
  const flightMiles = baseline.flights * 2000; // Average round trip
  const flightEmissions = flightMiles * emissionFactors.flight.co2_per_mile;
  const dietEmissions = emissionFactors.diet[baseline.diet] || 15.8;

  return {
    transport: Math.round(carEmissions * 10) / 10,
    energy: Math.round(electricityEmissions * 10) / 10,
    flights: Math.round(flightEmissions * 10) / 10,
    diet: Math.round(dietEmissions * 10) / 10,
  };
}

function calculateTotalFootprint(breakdown) {
  return Math.round((breakdown.transport + breakdown.energy + breakdown.flights + breakdown.diet) * 10) / 10;
}

function calculatePotentialSavings(breakdown) {
  return Math.round(
    actionOptions.reduce((sum, action) => sum + action.savings, 0) * 10
  ) / 10;
}

function getStatusMessage(score) {
  if (score > 350) {
    return '🔴 Very high footprint - prioritize transport and dietary changes';
  }
  if (score > 250) {
    return '🟠 High footprint - focus on flights and energy use';
  }
  if (score > 150) {
    return '🟡 Moderate footprint - small actions add up';
  }
  return '🟢 Great footprint - keep up the sustainable practices!';
}

function updateDashboard() {
  const breakdown = calculateFootprintBreakdown(state.baseline);
  const total = calculateTotalFootprint(breakdown);
  const savings = calculatePotentialSavings(breakdown);

  state.lastScore = total;
  persistState();

  scoreValue.textContent = total.toFixed(1);
  savingsValue.textContent = savings.toFixed(1);
  statusText.textContent = getStatusMessage(total);

  // Update progress bar
  const maxScore = 400;
  const percentage = Math.min((total / maxScore) * 100, 100);
  progressFill.style.width = percentage + '%';
  progressLabel.textContent = `${percentage.toFixed(0)}% of typical high footprint`;

  // Update breakdown details
  renderBreakdownDetails(breakdown);

  // Update pie chart
  updateBreakdownChart(breakdown);

  updateActions();
  renderHistory();
}

function renderBreakdownDetails(breakdown) {
  breakdownDetails.innerHTML = '';
  const items = [
    { label: 'Transport', value: breakdown.transport, color: '#0f766e' },
    { label: 'Energy', value: breakdown.energy, color: '#0ea5e9' },
    { label: 'Flights', value: breakdown.flights, color: '#8b5cf6' },
    { label: 'Diet', value: breakdown.diet, color: '#f59e0b' },
  ];

  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'breakdown-item';
    div.innerHTML = `
      <h4>${item.label}</h4>
      <p><span class="breakdown-value">${item.value.toFixed(1)}</span> kg CO₂e</p>
    `;
    div.style.borderLeftColor = item.color;
    breakdownDetails.appendChild(div);
  });
}

function updateBreakdownChart(breakdown) {
  const ctx = document.getElementById('breakdownChart').getContext('2d');
  const data = [breakdown.transport, breakdown.energy, breakdown.flights, breakdown.diet];

  if (breakdownChart) {
    breakdownChart.data.datasets[0].data = data;
    breakdownChart.update();
  } else {
    breakdownChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Transport', 'Energy', 'Flights', 'Diet'],
        datasets: [
          {
            data: data,
            backgroundColor: ['#0f766e', '#0ea5e9', '#8b5cf6', '#f59e0b'],
            borderColor: '#ffffff',
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: { size: 13 },
              padding: 16,
              usePointStyle: true,
            },
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return context.label + ': ' + context.parsed.toFixed(1) + ' kg CO₂e';
              },
            },
          },
        },
      },
    });
  }
}

function updateActions() {
  actionsList.innerHTML = '';
  actionOptions.forEach(action => {
    const card = document.createElement('div');
    card.className = 'action-card';
    card.innerHTML = `
      <div>
        <h4>${action.title}</h4>
        <p>${action.description}</p>
      </div>
      <span class="action-score">-${action.savings.toFixed(1)}</span>
    `;
    actionsList.appendChild(card);
  });
}

function renderActivityOptions() {
  activitySelect.innerHTML = '';
  actionOptions.forEach(option => {
    const element = document.createElement('option');
    element.value = option.id;
    element.textContent = option.title;
    activitySelect.appendChild(element);
  });
}

function renderHistory() {
  historyContainer.innerHTML = '';
  if (!state.history.length) {
    historyContainer.textContent = 'No tracked actions yet. Log an action to see personal progress.';
    return;
  }

  state.history.slice().reverse().forEach(entry => {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.textContent = `${entry.date}: ${entry.title} (-${entry.savings.toFixed(1)} kg CO₂e)`;
    historyContainer.appendChild(item);
  });
}

function persistState() {
  localStorage.setItem('carbonAppState', JSON.stringify(state));
}

form.addEventListener('submit', event => {
  event.preventDefault();

  state.baseline = {
    carMiles: Number(document.getElementById('carMiles').value),
    electricity: Number(document.getElementById('electricity').value),
    flights: Number(document.getElementById('flights').value),
    diet: document.getElementById('diet').value,
  };

  updateDashboard();
});

trackButton.addEventListener('click', () => {
  const actionId = activitySelect.value;
  const action = actionOptions.find(item => item.id === actionId);
  if (!action) return;

  const date = new Date().toLocaleDateString();
  state.history.push({
    id: actionId,
    title: action.title,
    savings: action.savings,
    date,
  });
  persistState();
  renderHistory();
});

function initializeForm() {
  document.getElementById('carMiles').value = state.baseline.carMiles;
  document.getElementById('electricity').value = state.baseline.electricity;
  document.getElementById('flights').value = state.baseline.flights;
  document.getElementById('diet').value = state.baseline.diet;
}

renderActivityOptions();
initializeForm();
updateDashboard();

