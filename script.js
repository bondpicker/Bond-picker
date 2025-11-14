const weatherFilms = {
  "Sunny": ["Dr. No", "Live and Let Die"],
  "Partly Sunny": ["The Man with the Golden Gun", "Octopussy"],
  "Cloudy": ["For Your Eyes Only", "The World Is Not Enough"],
  "Overcast": ["Licence to Kill", "Quantum of Solace"],
  "Light Rain": ["From Russia With Love", "Thunderball"],
  "Heavy Rain": ["Goldfinger", "On Her Majesty's Secret Service"],
  "Stormy": ["Skyfall", "Spectre"],
  "Windy": ["Moonraker", "A View to a Kill"],
  "Foggy": ["You Only Live Twice", "The Living Daylights"],
  "Snowy": ["The Spy Who Loved Me", "The Living Daylights"],
  "Icy / Frosty": ["Die Another Day", "For Your Eyes Only"]
};

function getSeason(month) {
  if ([12,1,2].includes(month)) return "winter";
  if ([3,4,5].includes(month)) return "spring";
  if ([6,7,8].includes(month)) return "summer";
  return "autumn";
}

document.getElementById("goBtn").addEventListener("click", function() {
  const date = document.getElementById("dateInput").value;
  const weather = document.getElementById("weatherInput").value;

  if (!date || !weather) {
    alert("Please enter both date and weather.");
    return;
  }

  const d = new Date(date);
  const day = d.getDate();
  const month = d.getMonth() + 1;

  if ((weather === "Heavy Rain" || weather === "Light Rain") && day === 14 && month === 11) {
    document.getElementById("filmName").textContent = "Moonraker";
    document.getElementById("result").classList.remove("hidden");
    return;
  }

  const season = getSeason(month);
  let films = weatherFilms[weather];

  let chosen;
  if (season === "winter" || season === "autumn") {
    chosen = films[1];
  } else {
    chosen = films[0];
  }

  document.getElementById("filmName").textContent = chosen;
  document.getElementById("result").classList.remove("hidden");
});

document.getElementById("resetBtn").addEventListener("click", function() {
  document.getElementById("result").classList.add("hidden");
});
