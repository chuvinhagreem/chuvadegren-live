const API_KEY = "live_d4a552ff78c5d1e66d99e3ea172414";
const API_URL = `https://api.chuvadegren.com/live?apikey=${API_KEY}`; // Substitua pela URL correta da API

const gamesContainer = document.getElementById("games-container");
const loading = document.getElementById("loading");

async function fetchGames() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    if (!data.games || data.games.length === 0) {
      loading.innerText = "Nenhum jogo ao vivo no momento.";
      return;
    }

    loading.style.display = "none";
    gamesContainer.innerHTML = "";

    data.games.forEach(game => {
      const card = document.createElement("div");
      card.className = "game-card";

      const cornerProbClass = getProbabilityClass(game.corner_probability);
      const yellowProbClass = getProbabilityClass(game.yellow_card_probability);

      card.innerHTML = `
        <div class="game-info">
          <strong>${game.home_team} vs ${game.away_team}</strong>
          <p>Campeonato: ${game.league}</p>
          <p>Tempo: ${game.match_time}'</p>
        </div>
        <div>
          <span class="probability ${cornerProbClass}">Escanteios: ${game.corner_probability}%</span>
          <span class="probability ${yellowProbClass}">Cartões: ${game.yellow_card_probability}%</span>
        </div>
      `;

      gamesContainer.appendChild(card);
    });

  } catch (err) {
    loading.innerText = "Erro ao carregar os jogos. Tente novamente mais tarde.";
    console.error(err);
  }
}

function getProbabilityClass(value) {
  if (value >= 70) return "high";
  if (value >= 40) return "medium";
  return "low";
}

fetchGames();
setInterval(fetchGames, 30000);
