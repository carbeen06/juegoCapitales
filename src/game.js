import { flagUrl } from './countries.js';

const $ = selector => document.querySelector(selector);
const normalize = value => value.toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ')
  .replace(/\s+/g, ' ').trim();
const shuffle = values => {
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
};
const flagImage = country =>
  `<img src="${flagUrl(country)}" alt="Bandera de ${country.name}">`;

export function setupGame(countries, showScreen) {
  let state;
  $('#start').addEventListener('click', start);
  $('#next').addEventListener('click', () => {
    state.index++;
    ask();
  });
  $('#num').addEventListener('input', () => {
    $('input[name=scope][value=n]').checked = true;
  });

  function start() {
    const mode = $('input[name=mode]:checked').value;
    const continent = $('#cont').value;
    let pool = shuffle(countries.filter(country =>
      continent === 'all' || country.continent === continent
    ));
    if ($('input[name=scope]:checked').value === 'n') {
      pool = pool.slice(0, Math.max(1, +$('#num').value || 30));
    }
    state = { mode, pool, index: 0, correct: 0, failed: [], round: 1, total: pool.length, firstCorrect: 0 };
    showScreen('game');
    ask();
  }

  function ask() {
    const country = state.pool[state.index];
    if (!country) return finishRound();

    $('#prog').textContent =
      `Ronda ${state.round} · ${state.index + 1} / ${state.pool.length} · Aciertos: ${state.correct}`;
    $('#fb').textContent = '';
    $('#fb').className = '';
    $('#next').hidden = true;
    const answers = $('#ans');
    answers.innerHTML = '';

    if (state.mode === 'c2p') {
      $('#q').innerHTML = `<p>¿De qué país es capital…?</p><h2>${country.capital}</h2>`;
    } else {
      $('#q').innerHTML =
        `${flagImage(country)}<h2>${country.name}</h2><p>¿Cuál es su capital?</p>`;
    }

    if (state.mode === 'mc') {
      const sameContinent = shuffle(countries.filter(item =>
        item.continent === country.continent && item.code !== country.code
      ));
      const otherContinents = shuffle(countries.filter(item =>
        item.continent !== country.continent
      ));
      const options = shuffle([country, ...[...sameContinent, ...otherContinents].slice(0, 3)]);
      options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'opt';
        button.textContent = option.capital;
        button.addEventListener('click', () => {
          answers.querySelectorAll('button').forEach(answer => {
            answer.disabled = true;
            if (answer.textContent === country.capital) answer.classList.add('ok');
          });
          if (option !== country) button.classList.add('bad');
          showResult(option === country, country);
        });
        answers.appendChild(button);
      });
      return;
    }

    answers.innerHTML =
      '<form id="f"><input type="text" id="t" autocomplete="off" autocapitalize="off" placeholder="Escribe tu respuesta"><button>Comprobar</button></form>';
    $('#t').focus();
    $('#f').addEventListener('submit', event => {
      event.preventDefault();
      const value = normalize($('#t').value);
      if (!value) return;
      const validAnswers = (state.mode === 'c2p' ? country.countryNames : country.capitals)
        .map(normalize);
      $('#t').disabled = true;
      $('#f button').hidden = true;
      showResult(validAnswers.includes(value), country);
    });
  }

  function showResult(correct, country) {
    if (correct) state.correct++;
    else state.failed.push(country);
    const feedback = $('#fb');
    const answer = state.mode === 'c2p' ? country.name : country.capital;
    feedback.className = correct ? 'ok' : 'bad';
    feedback.innerHTML = (correct ? '¡Correcto!' : `Era: ${answer}`) +
      (state.mode === 'c2p' ? `<br>${flagImage(country)}` : '');
    $('#next').hidden = false;
    $('#next').focus();
  }

  function finishRound() {
    const end = $('#end');
    if (state.round === 1) state.firstCorrect = state.correct;

    if (!state.failed.length) {
      end.innerHTML = `<h2>¡Completado!</h2>
        <p>Has acertado los ${state.total} en ${state.round} ${state.round === 1 ? 'ronda' : 'rondas'}.</p>
        <p>Aciertos a la primera: ${state.firstCorrect} de ${state.total}</p>`;
      showScreen('end');
      return;
    }

    const items = state.failed.map(country => state.mode === 'c2p'
      ? `<li>${flagImage(country)}<span><b>${country.capital}</b> → ${country.name}</span></li>`
      : `<li>${flagImage(country)}<span>${country.name} → <b>${country.capital}</b></span></li>`
    ).join('');
    end.innerHTML = `<h2>Ronda ${state.round} terminada</h2>
      <p>${state.correct} de ${state.pool.length} aciertos. Repasa los ${state.failed.length} fallos:</p>
      <ul class="rev">${items}</ul>
      <button id="again">Siguiente ronda (${state.failed.length})</button>`;
    showScreen('end');
    $('#again').addEventListener('click', () => {
      state.round++;
      state.pool = shuffle([...state.failed]);
      state.index = 0;
      state.correct = 0;
      state.failed = [];
      showScreen('game');
      ask();
    });
  }
}
