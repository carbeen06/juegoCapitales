import { loadCountries } from './countries.js';
import { setupGame } from './game.js';
import { setupPractice } from './practice.js';

const $ = selector => document.querySelector(selector);
const screens = ['menu', 'game', 'practice', 'end'];

function showScreen(id) {
  screens.forEach(screen => {
    $('#' + screen).hidden = screen !== id;
  });
  $('#home').hidden = id === 'menu';
}

async function init() {
  const countries = await loadCountries();
  setupGame(countries, showScreen);
  setupPractice(countries, showScreen);
  $('#home').addEventListener('click', () => showScreen('menu'));
}

init();
