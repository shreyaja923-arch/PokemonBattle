const API = 'https://pokeapi.co/api/v2/pokemon/';
const MAX_ID = 898;

let leftData = null;
let rightData = null;
let selected = null;
let selectedStat = 'attack';
let wins = 0, losses = 0, ties = 0;

function randomId() {
  return Math.floor(Math.random() * MAX_ID) + 1;
}

async function fetchPokemon(id) {
  try {
    const res = await fetch(API + id);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const p = await res.json();

    const img = p?.sprites?.other?.['official-artwork']?.front_default
              ?? p?.sprites?.front_default
              ?? p?.sprites?.front_shiny
              ?? '';

    const getStat = (name) => p?.stats?.find(s => s?.stat?.name === name)?.base_stat ?? 0;
    const abilities = p?.abilities?.map(a => a.ability.name).join(', ') ?? '';

    return {
      id: p?.id ?? id,
      name: p?.name ?? 'unknown',
      image: img,
      attack: getStat('attack'),
      defense: getStat('defense'),
      speed: getStat('speed'),
      abilities
    };
  } catch {
    return { id, name: 'unknown', image: '', attack: 0, defense: 0, speed: 0, abilities: '' };
  }
}

function renderCard(cardEl, p) {
  if (!cardEl) return;
  cardEl.querySelector('.name').textContent = p.name;
  const imgEl = cardEl.querySelector('.pic');
  imgEl.src = p.image || '';
  imgEl.style.display = p.image ? 'block' : 'none';
  cardEl.querySelector('[data-stat="attack"]').textContent = p.attack;
  cardEl.querySelector('[data-stat="defense"]').textContent = p.defense;
  cardEl.querySelector('[data-stat="speed"]').textContent = p.speed;
  cardEl.querySelector('.abilities').textContent = p.abilities;
}

async function newBattle() {
  const leftCard = document.getElementById('leftCard');
  const rightCard = document.getElementById('rightCard');
  const btn = document.getElementById('newBattle');
  const messageEl = document.getElementById('battleMessage');

  if (!leftCard || !rightCard || !btn || !messageEl) return;

  leftCard.querySelector('.name').textContent = 'Loading…';
  rightCard.querySelector('.name').textContent = 'Loading…';
  messageEl.textContent = '';
  selected = null;
  leftCard.className = 'card';
  rightCard.className = 'card';

  let id1 = randomId(), id2 = randomId();
  while (id2 === id1) id2 = randomId();
  btn.disabled = true;

  [leftData, rightData] = await Promise.all([fetchPokemon(id1), fetchPokemon(id2)]);
  renderCard(leftCard, leftData);
  renderCard(rightCard, rightData);

  btn.disabled = false;
}

function selectPokemon(side) {
  if (!leftData || !rightData) return;

  const leftCard = document.getElementById('leftCard');
  const rightCard = document.getElementById('rightCard');
  const messageEl = document.getElementById('battleMessage');

  selected = side;
  leftCard.classList.remove('win', 'lose', 'tie', 'selected');
  rightCard.classList.remove('win', 'lose', 'tie', 'selected');
  if (side === 'left') leftCard.classList.add('selected');
  else rightCard.classList.add('selected');

  const leftValue = leftData[selectedStat];
  const rightValue = rightData[selectedStat];

  if (leftValue > rightValue) {
    leftCard.classList.add('win');
    rightCard.classList.add('lose');
    side === 'left' ? wins++ : losses++;
    messageEl.textContent = side === 'left' ? 'You won!' : 'You lost!';
  } else if (rightValue > leftValue) {
    rightCard.classList.add('win');
    leftCard.classList.add('lose');
    side === 'right' ? wins++ : losses++;
    messageEl.textContent = side === 'right' ? 'You won!' : 'You lost!';
  } else {
    leftCard.classList.add('tie');
    rightCard.classList.add('tie');
    ties++;
    messageEl.textContent = "It's a tie!";
  }

  // Update scoreboard
  document.getElementById('wins').textContent = wins;
  document.getElementById('losses').textContent = losses;
  document.getElementById('ties').textContent = ties;
  function selectPokemon(side) {
    if (!leftData || !rightData) return;
  
    const leftCard = document.getElementById('leftCard');
    const rightCard = document.getElementById('rightCard');
    const messageEl = document.getElementById('battleMessage');
  
    selected = side;
    leftCard.classList.remove('win', 'lose', 'tie', 'selected');
    rightCard.classList.remove('win', 'lose', 'tie', 'selected');
    if (side === 'left') leftCard.classList.add('selected');
    else rightCard.classList.add('selected');
  
    const leftValue = leftData[selectedStat];
    const rightValue = rightData[selectedStat];
  
    let resultMessage = '';
  
    if (leftValue > rightValue) {
      leftCard.classList.add('win');
      rightCard.classList.add('lose');
      side === 'left' ? wins++ : losses++;
      resultMessage = side === 'left' ? 'You won!' : 'You lost!';
    } else if (rightValue > leftValue) {
      rightCard.classList.add('win');
      leftCard.classList.add('lose');
      side === 'right' ? wins++ : losses++;
      resultMessage = side === 'right' ? 'You won!' : 'You lost!';
    } else {
      leftCard.classList.add('tie');
      rightCard.classList.add('tie');
      ties++;
      resultMessage = "It's a tie!";
    }
  
    // Update scoreboard
    document.getElementById('wins').textContent = wins;
    document.getElementById('losses').textContent = losses;
    document.getElementById('ties').textContent = ties;
  
    // Show message with selected stat
    messageEl.textContent = `Battling with ${selectedStat.toUpperCase()} – ${resultMessage}`;
  }
  function selectPokemon(side) {
    if (!leftData || !rightData) return;
  
    const leftCard = document.getElementById('leftCard');
    const rightCard = document.getElementById('rightCard');
    const messageEl = document.getElementById('battleMessage');
  
    selected = side;
    leftCard.classList.remove('win', 'lose', 'tie', 'selected');
    rightCard.classList.remove('win', 'lose', 'tie', 'selected');
    if (side === 'left') leftCard.classList.add('selected');
    else rightCard.classList.add('selected');
  
    const leftValue = leftData[selectedStat];
    const rightValue = rightData[selectedStat];
  
    let resultMessage = '';
  
    if (leftValue > rightValue) {
      leftCard.classList.add('win');
      rightCard.classList.add('lose');
      side === 'left' ? wins++ : losses++;
      resultMessage = side === 'left' ? 'You won!' : 'You lost!';
    } else if (rightValue > leftValue) {
      rightCard.classList.add('win');
      leftCard.classList.add('lose');
      side === 'right' ? wins++ : losses++;
      resultMessage = side === 'right' ? 'You won!' : 'You lost!';
    } else {
      leftCard.classList.add('tie');
      rightCard.classList.add('tie');
      ties++;
      resultMessage = "It's a tie!";
    }
  
    // Update scoreboard
    document.getElementById('wins').textContent = wins;
    document.getElementById('losses').textContent = losses;
    document.getElementById('ties').textContent = ties;
  
    // Show message with selected stat
    messageEl.textContent = `Battling with ${selectedStat.toUpperCase()} – ${resultMessage}`;
  }
  
  
}

// Stat selection
document.querySelectorAll('#statSelection button').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedStat = btn.getAttribute('data-stat');
    document.querySelectorAll('#statSelection button').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

// DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('newBattle').addEventListener('click', newBattle);
  document.getElementById('leftCard').addEventListener('click', () => selectPokemon('left'));
  document.getElementById('rightCard').addEventListener('click', () => selectPokemon('right'));
  document.getElementById('reset').addEventListener('click', () => {
    wins = losses = ties = 0;
    document.getElementById('wins').textContent = 0;
    document.getElementById('losses').textContent = 0;
    document.getElementById('ties').textContent = 0;
    document.getElementById('battleMessage').textContent = '';
    newBattle();
  });

  newBattle(); // start first battle
});
