const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

const snapshots = [
  {
    inning: '2nd Inning',
    awayScore: '96/5',
    awayOvers: '10.2 overs',
    status: 'CSK need 55 from 40 balls • 5 wickets remaining',
    batsmen: ['Rohit Sharma - 42 (28)', 'Faf du Plessis - 36 (21)', 'Devdutt Padikkal - 14 (8)'],
    bowlers: ['Jasprit Bumrah - 2/25 (4)', 'Ravindra Jadeja - 1/18 (3)', 'Trent Boult - 1/30 (4)'],
    highlight: 'The chase is on. CSK must keep wickets in hand to stay alive.'
  },
  {
    inning: '2nd Inning',
    awayScore: '110/6',
    awayOvers: '14.1 overs',
    status: 'CSK need 41 from 35 balls • 4 wickets remaining',
    batsmen: ['Rohit Sharma - 53 (34)', 'Faf du Plessis - 41 (24)', 'Devdutt Padikkal - 2 (3)'],
    bowlers: ['Jasprit Bumrah - 2/29 (4)', 'Ravindra Jadeja - 1/20 (4)', 'Trent Boult - 2/35 (4)'],
    highlight: 'Rohit and Faf are putting pressure back on MI with smart running between the wickets.'
  },
  {
    inning: '2nd Inning',
    awayScore: '127/7',
    awayOvers: '17.3 overs',
    status: 'CSK need 24 from 15 balls • 3 wickets remaining',
    batsmen: ['Rohit Sharma - 63 (40)', 'Faf du Plessis - 50 (29)', 'Dwayne Bravo - 2 (4)'],
    bowlers: ['Jasprit Bumrah - 2/32 (4)', 'Ravindra Jadeja - 2/24 (4)', 'Trent Boult - 2/38 (4)'],
    highlight: 'A tight finish is brewing. The next over could decide the match.'
  },
  {
    inning: '2nd Inning',
    awayScore: '139/8',
    awayOvers: '18.5 overs',
    status: 'CSK need 12 from 7 balls • 2 wickets remaining',
    batsmen: ['Rohit Sharma - 71 (44)', 'Faf du Plessis - 54 (31)', 'Dwayne Bravo - 4 (5)'],
    bowlers: ['Jasprit Bumrah - 2/33 (4)', 'Ravindra Jadeja - 3/26 (4)', 'Trent Boult - 2/41 (4)'],
    highlight: 'The finish is now in sight. MI are in control, but one big shot can change it.'
  }
];

let currentIndex = 0;

app.use(express.static(path.join(__dirname)));

app.get('/api/score', (req, res) => {
  const snapshot = snapshots[currentIndex];
  currentIndex = (currentIndex + 1) % snapshots.length;
  res.json({
    ...snapshot,
    timestamp: new Date().toISOString()
  });
});

app.listen(port, () => {
  console.log(`Live IPL server running at http://localhost:${port}`);
});
