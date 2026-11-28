import { flagUrl } from './countries.js';

const $ = selector => document.querySelector(selector);

export function setupPractice(countries, showScreen) {
  const continent = $('#practice-cont');
  const list = $('#study-list');

  $('#open-practice').addEventListener('click', () => {
    renderCountries();
    showScreen('practice');
  });
  continent.addEventListener('change', renderCountries);
  renderCountries();

  function renderCountries() {
    const selection = continent.value;
    const matching = countries
      .filter(country => selection === 'all' || country.continent === selection)
      .sort((a, b) => a.name.localeCompare(b.name, 'es'));
    const fragment = document.createDocumentFragment();

    matching.forEach(country => {
      const item = document.createElement('li');
      const flag = document.createElement('img');
      const details = document.createElement('span');
      const name = document.createElement('strong');
      const capital = document.createElement('span');

      flag.src = flagUrl(country);
      flag.alt = `Bandera de ${country.name}`;
      name.textContent = country.name;
      capital.textContent = country.capital;
      details.append(name, capital);
      item.append(flag, details);
      fragment.appendChild(item);
    });

    list.replaceChildren(fragment);
    const label = matching.length === 1 ? 'país' : 'países';
    $('#practice-count').textContent = `${matching.length} ${label}`;
  }
}
