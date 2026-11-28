export async function loadCountries() {
  const response = await fetch('data/capitals.json');
  if (!response.ok) throw new Error(`No se pudieron cargar los países: ${response.status}`);
  const data = await response.json();
  const displayNames = new Intl.DisplayNames(['es'], { type: 'region' });
  const continents = {};

  for (const [continent, codes] of Object.entries(data.continentes)) {
    codes.split(' ').forEach(code => { continents[code] = continent; });
  }

  return Object.entries(data.capitales).map(([code, capitals]) => {
    const names = data.paises[code] || [];
    const localizedName = displayNames.of(code);
    return {
      code,
      continent: continents[code],
      name: names[0] || localizedName,
      countryNames: [localizedName, ...names],
      capital: capitals[0],
      capitals
    };
  });
}

export function flagUrl(country) {
  return `https://flagcdn.com/w160/${country.code.toLowerCase()}.png`;
}
