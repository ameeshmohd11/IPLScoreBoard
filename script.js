const scoreNode = document.getElementById('chennaiScore');
const detailNode = document.getElementById('chennaiDetail');
const statusNode = document.getElementById('statusText');
const inningsNode = document.getElementById('inningsText');
const batsmenList = document.getElementById('batsmenList');
const bowlersList = document.getElementById('bowlersList');
const highlightText = document.getElementById('highlightText');
const connectionStatus = document.getElementById('connectionStatus');

function setConnectionStatus(status, type) {
  if (!connectionStatus) return;
  connectionStatus.textContent = status;
  connectionStatus.classList.remove('connected', 'error');
  if (type) connectionStatus.classList.add(type);
}

function renderMatch(data) {
  if (!scoreNode || !detailNode || !statusNode || !inningsNode || !batsmenList || !bowlersList || !highlightText) return;

  scoreNode.textContent = data.awayScore;
  detailNode.textContent = data.awayOvers;
  statusNode.textContent = data.status;
  inningsNode.textContent = data.inning;

  batsmenList.innerHTML = data.batsmen.map(item => `<li>${item}</li>`).join('');
  bowlersList.innerHTML = data.bowlers.map(item => `<li>${item}</li>`).join('');
  highlightText.textContent = data.highlight;
}

async function fetchLiveScore() {
  try {
    const response = await fetch('/api/score');
    if (!response.ok) throw new Error('Network response was not ok');

    const data = await response.json();
    renderMatch(data);
    setConnectionStatus('Live feed connected', 'connected');
  } catch (error) {
    setConnectionStatus('Unable to connect to live feed', 'error');
    console.error('Live score fetch failed:', error);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  setConnectionStatus('Connecting to live feed...');
  fetchLiveScore();
  setInterval(fetchLiveScore, 4000);
});
