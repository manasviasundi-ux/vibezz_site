const moods = {
  happy: {
    label: "Happy",
    // Add as many songs as you like here (10–20+)
    playlistPool: [
      { title: "Good Life", artist: "OneRepublic", tag: "feel-good pop" },
      { title: "Happy", artist: "Pharrell Williams", tag: "instant mood boost" },
      { title: "Blinding Lights", artist: "The Weeknd", tag: "retro vibes" },
      { title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", tag: "party starter" },
      { title: "Can’t Stop the Feeling!", artist: "Justin Timberlake", tag: "dance it out" },
      { title: "Shake It Off", artist: "Taylor Swift", tag: "shake the stress" },
      { title: "On Top of the World", artist: "Imagine Dragons", tag: "victory mood" },
      { title: "Good as Hell", artist: "Lizzo", tag: "confidence boost" }
    ],
    colorPool: [
      { from: "#ffdd55", to: "#ff7b72", label: "Sunrise energy" },
      { from: "#ff9a9e", to: "#fecfef", label: "Cotton candy skies" },
      { from: "#f6d365", to: "#fda085", label: "Warm glow" },
      { from: "#fbc2eb", to: "#a6c1ee", label: "Soft pastel joy" },
      { from: "#fad0c4", to: "#ffd1ff", label: "Peachy smile" }
    ],
    quotes: [
      "“Happiness often sneaks in through a door you didn’t know you left open.” – John Barrymore",
      "“The purpose of our lives is to be happy.” – Dalai Lama",
      "“Enjoy the little things, for one day you may look back and realize they were the big things.” – Robert Brault",
      "“Wherever you go, no matter what the weather, always bring your own sunshine.” – Anthony J. D’Angelo"
    ]
  },
  calm: {
    label: "Calm",
    playlistPool: [
      { title: "Weightless", artist: "Marconi Union", tag: "deep relaxation" },
      { title: "Night Owl", artist: "Galimatias", tag: "chill electronic" },
      { title: "River Flows in You", artist: "Yiruma", tag: "soft piano" },
      { title: "Holocene", artist: "Bon Iver", tag: "gentle indie" },
      { title: "Sunset Lover", artist: "Petit Biscuit", tag: "sunset calm" },
      { title: "Bloom", artist: "Odesza", tag: "floaty vibes" }
    ],
    colorPool: [
      { from: "#0f2027", to: "#203a43", label: "Deep ocean" },
      { from: "#a1c4fd", to: "#c2e9fb", label: "Soft daylight" },
      { from: "#5f72bd", to: "#9b23ea", label: "Dreamy dusk" },
      { from: "#355c7d", to: "#c06c84", label: "Muted horizon" },
      { from: "#09203f", to: "#537895", label: "Midnight blue" }
    ],
    quotes: [
      "“Within you there is a stillness and a sanctuary to which you can retreat at any time.” – Hermann Hesse",
      "“Almost everything will work again if you unplug it for a few minutes, including you.” – Anne Lamott",
      "“Peace comes from within. Do not seek it without.” – Buddha",
      "“Calm mind brings inner strength and self-confidence.” – Dalai Lama"
    ]
  },
  angry: {
    label: "Angry",
    playlistPool: [
      { title: "Numb", artist: "Linkin Park", tag: "let it out" },
      { title: "Stronger", artist: "Kanye West", tag: "turn it into power" },
      { title: "Believer", artist: "Imagine Dragons", tag: "fire & focus" },
      { title: "Smells Like Teen Spirit", artist: "Nirvana", tag: "raw grunge" },
      { title: "Lose Yourself", artist: "Eminem", tag: "channel the energy" },
      { title: "Radioactive", artist: "Imagine Dragons", tag: "apocalyptic hype" }
    ],
    colorPool: [
      { from: "#ff4b2b", to: "#ff416c", label: "Electric heat" },
      { from: "#8e0e00", to: "#1f1c18", label: "Controlled burn" },
      { from: "#f00000", to: "#dc281e", label: "Raw energy" },
      { from: "#780206", to: "#061161", label: "Stormy red" },
      { from: "#f85032", to: "#e73827", label: "Molten core" }
    ],
    quotes: [
      "“Anger is energy. Use it to build, not destroy.”",
      "“For every minute you are angry you lose sixty seconds of happiness.” – Ralph Waldo Emerson",
      "“Speak when you are angry and you will make the best speech you will ever regret.” – Ambrose Bierce",
      "“Don’t let anger control you; let it inform you.”"
    ]
  },
  excited: {
    label: "Excited",
    playlistPool: [
      { title: "Can’t Stop the Feeling!", artist: "Justin Timberlake", tag: "dance it out" },
      { title: "Levitating", artist: "Dua Lipa", tag: "pop spark" },
      { title: "Titanium", artist: "David Guetta ft. Sia", tag: "anthem mode" },
      { title: "Don’t Start Now", artist: "Dua Lipa", tag: "dance floor ready" },
      { title: "Wake Me Up", artist: "Avicii", tag: "festival rush" },
      { title: "Pompeii", artist: "Bastille", tag: "sing-along hype" }
    ],
    colorPool: [
      { from: "#ff6a88", to: "#ff99ac", label: "Neon rush" },
      { from: "#7f00ff", to: "#e100ff", label: "Festival glow" },
      { from: "#00c3ff", to: "#ffff1c", label: "High voltage" },
      { from: "#f7971e", to: "#ffd200", label: "Spotlight gold" },
      { from: "#00b09b", to: "#96c93d", label: "Electric lime" }
    ],
    quotes: [
      "“Your energy introduces you before you even speak. Let it be loud today.”",
      "“Enthusiasm moves the world.” – Arthur Balfour",
      "“Do more things that make you forget to check your phone.”",
      "“The future depends on what you do today.” – Mahatma Gandhi"
    ]
  }
};

const moodButtons = document.querySelectorAll(".mood-btn");
const moodTag = document.getElementById("moodTag");
const playlistList = document.getElementById("playlistList");
const colorSwatches = document.getElementById("colorSwatches");
const quoteText = document.getElementById("quoteText");

function getRandomItems(array, count) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

function getRandomItem(array) {
  if (!array.length) return null;
  const index = Math.floor(Math.random() * array.length);
  return array[index];
}

function clearActiveButtons() {
  moodButtons.forEach((btn) => btn.classList.remove("active"));
}

function renderPlaylist(items) {
  playlistList.innerHTML = "";

  items.forEach((item) => {
    const li = document.createElement("li");

    const title = document.createElement("div");
    title.className = "playlist-item-title";
    title.textContent = item.title;

    const artist = document.createElement("div");
    artist.className = "playlist-item-artist";
    artist.textContent = item.artist;

    const tag = document.createElement("div");
    tag.className = "playlist-item-tag";
    tag.textContent = item.tag;

    li.appendChild(title);
    li.appendChild(artist);
    li.appendChild(tag);
    playlistList.appendChild(li);
  });
}

function renderColors(colors) {
  colorSwatches.innerHTML = "";

  colors.forEach((c) => {
    const swatch = document.createElement("div");
    swatch.className = "swatch";
    swatch.style.background = `linear-gradient(135deg, ${c.from}, ${c.to})`;

    const label = document.createElement("div");
    label.className = "swatch-label";
    label.textContent = c.label;

    swatch.appendChild(label);
    colorSwatches.appendChild(swatch);
  });
}

function setMood(moodKey) {
  const mood = moods[moodKey];
  if (!mood) return;

  // Highlight active button
  clearActiveButtons();
  const activeButton = document.querySelector(`.mood-btn[data-mood="${moodKey}"]`);
  if (activeButton) {
    activeButton.classList.add("active");
  }

  moodTag.textContent = `${mood.label} mood • curated for you`;

  const songsToShow = getRandomItems(mood.playlistPool, 4);
  const colorsToShow = getRandomItems(mood.colorPool, 3);
  const quoteToShow = getRandomItem(mood.quotes);

  renderPlaylist(songsToShow);
  renderColors(colorsToShow);
  quoteText.textContent = quoteToShow || "";
}

moodButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const moodKey = btn.dataset.mood;
    setMood(moodKey);
  });
});


