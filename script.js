const games = ["All", "Gaming", "Live", "Minecraft", "Valorant", "Fortnite", "Speedruns", "Indie", "Esports", "Guides", "Music"];

const videos = [
  {title:"I Built a SECRET Base Under the Ocean",channel:"Crafted Chaos",game:"Minecraft",views:284000,duration:"18:42",age:"2 hours ago",image:"photo-1607513746994-51f730a44832",color:"#36a36a",videoId:"M7lc1UVf-VE",badge:"NEW"},
  {title:"VALORANT but every round gets faster...",channel:"JettLag",game:"Valorant",views:192000,duration:"22:16",age:"5 hours ago",image:"photo-1542751371-adc38448a05e",color:"#e95270",videoId:"jfKfPfyJRdk",badge:"HOT"},
  {title:"The cleanest Fortnite win of my life",channel:"NovaPlays",game:"Fortnite",views:98100,duration:"12:08",age:"1 day ago",image:"photo-1511512578047-dfb367046420",color:"#8059d8",videoId:"dQw4w9WgXcQ",badge:""},
  {title:"Can I beat Minecraft without touching grass?",channel:"BlockBard",game:"Minecraft",views:756000,duration:"31:54",age:"1 day ago",image:"photo-1493711662062-fa541adb3fc8",color:"#55a95a",videoId:"M7lc1UVf-VE",badge:"TRENDING"},
  {title:"LIVE: ranked grind until we hit Radiant ⚡",channel:"KiraFPS",game:"Valorant",views:6400,duration:"LIVE",age:"Live now",image:"photo-1547394765-185e1e68f34e",color:"#d94780",videoId:"jfKfPfyJRdk",badge:"LIVE",live:true},
  {title:"This cozy indie game fixed my sleep schedule",channel:"softreset",game:"Indie",views:43200,duration:"16:37",age:"2 days ago",image:"photo-1518709268805-4e9042af9f23",color:"#54a6bd",videoId:"dQw4w9WgXcQ",badge:"COZY"},
  {title:"I tried the hardest parkour map in Minecraft",channel:"JumpScare",game:"Minecraft",views:147000,duration:"24:03",age:"3 days ago",image:"photo-1593305841991-05c297ba4575",color:"#359761",videoId:"M7lc1UVf-VE",badge:""},
  {title:"Top 10 clutch plays from the weekend finals",channel:"GG Central",game:"Esports",views:321000,duration:"14:28",age:"3 days ago",image:"photo-1560253023-3ec5d502959f",color:"#8357d6",videoId:"jfKfPfyJRdk",badge:"TOP 10"},
  {title:"Fortnite's new season is actually wild",channel:"PixelPanda",game:"Fortnite",views:88700,duration:"19:52",age:"4 days ago",image:"photo-1550745165-9bc0b252726f",color:"#8f54d4",videoId:"dQw4w9WgXcQ",badge:"NEW"},
  {title:"Speedrunning Mario blindfolded (world record?)",channel:"FramePerfect",game:"Speedruns",views:512000,duration:"09:41",age:"5 days ago",image:"photo-1579373903781-fd5c0c30c4cd",color:"#de654c",videoId:"M7lc1UVf-VE",badge:"RECORD"},
  {title:"5 aim habits that instantly make you better",channel:"AimLab Academy",game:"Guides",views:203000,duration:"11:06",age:"6 days ago",image:"photo-1542751371-adc38448a05e",color:"#4b78d0",videoId:"jfKfPfyJRdk",badge:"GUIDE"},
  {title:"Building a tiny village in a giant world",channel:"MossyMornings",game:"Minecraft",views:39400,duration:"27:20",age:"1 week ago",image:"photo-1448375240586-882707db888b",color:"#5b9d58",videoId:"dQw4w9WgXcQ",badge:"COZY"},
  {title:"The most chaotic 4-player co-op game",channel:"Button Mash",game:"Indie",views:116000,duration:"20:15",age:"1 week ago",image:"photo-1493711662062-fa541adb3fc8",color:"#de9854",videoId:"M7lc1UVf-VE",badge:"FUNNY"},
  {title:"Who is the best agent for solo queue?",channel:"Tactical Tea",game:"Valorant",views:67800,duration:"17:39",age:"1 week ago",image:"photo-1547394765-185e1e68f34e",color:"#c04c76",videoId:"jfKfPfyJRdk",badge:""},
  {title:"A no-hit run that took 200 attempts",channel:"Retry?",game:"Speedruns",views:980000,duration:"32:48",age:"2 weeks ago",image:"photo-1550745165-9bc0b252726f",color:"#9b4dcc",videoId:"dQw4w9WgXcQ",badge:"NO HIT"},
  {title:"The soundtrack that makes every game better",channel:"Save Point Radio",game:"Music",views:251000,duration:"1:02:14",age:"2 weeks ago",image:"photo-1511379938547-c1f69419868d",color:"#bd58a1",videoId:"jfKfPfyJRdk",badge:"MIX"},
  {title:"I recreated the arcade from my childhood",channel:"RetroRevival",game:"Gaming",views:169000,duration:"26:51",age:"3 weeks ago",image:"photo-1511512578047-dfb367046420",color:"#cf6b48",videoId:"M7lc1UVf-VE",badge:"RETRO"},
  {title:"Can a beginner survive a pro esports bootcamp?",channel:"GG Central",game:"Esports",views:431000,duration:"29:34",age:"1 month ago",image:"photo-1560253023-3ec5d502959f",color:"#5859bd",videoId:"dQw4w9WgXcQ",badge:"CHALLENGE"}
];

const grid = document.querySelector("#videoGrid");
const searchInput = document.querySelector("#searchInput");
const clearSearch = document.querySelector("#clearSearch");
const chips = document.querySelector("#categoryChips");
const emptyState = document.querySelector("#emptyState");
const resultNote = document.querySelector("#resultNote");
const suggestions = document.querySelector("#suggestions");
const modal = document.querySelector("#videoModal");

let activeCategory = "All";
let sortPopular = true;
let toastTimer;

function compactNumber(number) {
  if (number >= 1000000) return `${(number / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
  if (number >= 1000) return `${(number / 1000).toFixed(number >= 100000 ? 0 : 1).replace(/\.0$/, "")}K`;
  return String(number);
}

function makeChips() {
  chips.innerHTML = games.map(game =>
    `<button class="chip${game === activeCategory ? " active" : ""}" data-category="${game}">${game}</button>`
  ).join("");
}

function matchesSearch(video, query) {
  const text = `${video.title} ${video.channel} ${video.game}`.toLowerCase();
  return text.includes(query.trim().toLowerCase());
}

function getResults() {
  const query = searchInput.value.trim();

  const results = videos.filter(video => {
    const categoryMatches =
      activeCategory === "All" ||
      activeCategory === "Gaming" ||
      video.game === activeCategory ||
      (activeCategory === "Live" && video.live);

    return categoryMatches && matchesSearch(video, query);
  });

  results.sort((a, b) =>
    sortPopular ? b.views - a.views : videos.indexOf(a) - videos.indexOf(b)
  );

  return results;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));
}

function videoCard(video, index) {
  const imageUrl = `https://images.unsplash.com/${video.image}?auto=format&fit=crop&w=800&q=82`;
  const badge = video.badge
    ? `<span class="badge${video.live ? " live" : ""}">${video.badge}</span>`
    : "";

  return `
    <article class="video-card" style="animation-delay:${Math.min(index * 35, 280)}ms">
      <button class="thumb-button"
        data-play="${video.videoId}"
        data-title="${escapeHtml(video.title)}"
        data-channel="${escapeHtml(video.channel)}"
        data-meta="${compactNumber(video.views)} views · ${video.age}"
        aria-label="Play ${escapeHtml(video.title)}">
        <img src="${imageUrl}" alt="Thumbnail for ${escapeHtml(video.title)}" loading="lazy">
        ${badge}
        <span class="duration">${video.live ? "LIVE" : video.duration}</span>
      </button>
      <div class="card-body">
        <div class="channel-avatar" style="--avatar:${video.color}">${video.channel.slice(0, 1).toUpperCase()}</div>
        <div class="card-text">
          <h3 class="card-title">${escapeHtml(video.title)}</h3>
          <div class="channel-name">${escapeHtml(video.channel)} <span>✓</span></div>
          <div class="video-meta">${compactNumber(video.views)} views · ${video.age}</div>
        </div>
        <button class="card-more" data-more="${escapeHtml(video.title)}" aria-label="More options">⋮</button>
      </div>
    </article>`;
}

function render() {
  const results = getResults();

  grid.innerHTML = results.map(videoCard).join("");
  grid.hidden = results.length === 0;
  emptyState.hidden = results.length !== 0;

  const query = searchInput.value.trim();
  resultNote.textContent = query
    ? `${results.length} result${results.length === 1 ? "" : "s"} for “${query}”`
    : `${results.length} videos · refreshed for your feed`;

  const heading = query
    ? "Search results"
    : activeCategory === "All"
      ? "Recommended for you"
      : `${activeCategory} videos`;

  document.querySelector("#feedTitle").innerHTML =
    `${heading} <span class="heading-spark">✦</span>`;

  clearSearch.classList.toggle("visible", Boolean(query));
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function openVideo(button) {
  const frame = document.querySelector("#playerFrame");
  const title = button.dataset.title;

  frame.innerHTML = `
    <iframe
      src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(button.dataset.play)}?autoplay=1&rel=0"
      title="${title}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen>
    </iframe>`;

  document.querySelector("#modalTitle").textContent = title;
  document.querySelector("#modalMeta").textContent =
    `${button.dataset.channel} · ${button.dataset.meta}`;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.querySelector("#modalClose").focus();
}

function closeVideo() {
  modal.hidden = true;
  document.querySelector("#playerFrame").innerHTML = "";
  document.body.style.overflow = "";
}

makeChips();
render();

chips.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  makeChips();
  render();
});

searchInput.addEventListener("input", () => {
  render();

  const query = searchInput.value.trim();
  const matches = query
    ? videos.filter(video => matchesSearch(video, query)).slice(0, 4)
    : [];

  suggestions.innerHTML = matches.map(video => `
    <button class="suggestion" role="option" data-title="${escapeHtml(video.title)}">
      ⌕ ${escapeHtml(video.title)} <span>${escapeHtml(video.game)}</span>
    </button>`).join("");

  suggestions.classList.toggle(
    "open",
    matches.length > 0 && document.activeElement === searchInput
  );
});

document.querySelector("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  suggestions.classList.remove("open");
  render();
});

searchInput.addEventListener("focus", () => {
  if (suggestions.children.length) suggestions.classList.add("open");
});

searchInput.addEventListener("keydown", event => {
  if (event.key === "Escape") suggestions.classList.remove("open");

  if (event.key === "ArrowDown" && suggestions.firstElementChild) {
    event.preventDefault();
    suggestions.firstElementChild.focus();
  }
});

suggestions.addEventListener("click", event => {
  const button = event.target.closest(".suggestion");
  if (!button) return;

  searchInput.value = button.dataset.title;
  suggestions.classList.remove("open");
  render();
  searchInput.focus();
});

document.addEventListener("click", event => {
  if (!event.target.closest(".search-wrap")) {
    suggestions.classList.remove("open");
  }
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  suggestions.classList.remove("open");
  render();
  searchInput.focus();
});

document.querySelector("#resetSearch").addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "All";
  makeChips();
  render();
});

grid.addEventListener("click", event => {
  const playButton = event.target.closest("[data-play]");
  if (playButton) return openVideo(playButton);

  const moreButton = event.target.closest("[data-more]");
  if (moreButton) showToast(`More options for: ${moreButton.dataset.more}`);
});

document.querySelector("#sortButton").addEventListener("click", event => {
  sortPopular = !sortPopular;
  event.currentTarget.innerHTML =
    `⌄ <span>${sortPopular ? "Popular" : "Latest"}</span>`;
  render();
});

document.querySelector("#menuButton").addEventListener("click", () => {
  const sidebar = document.querySelector("#sidebar");

  if (window.matchMedia("(max-width: 720px)").matches) {
    sidebar.classList.toggle("open");
  } else {
    document.body.classList.toggle("collapsed");
  }
});

document.querySelector("#liveButton").addEventListener("click", () => {
  activeCategory = "Live";
  makeChips();
  render();
  document.querySelector("#feedTitle").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

document.querySelector("#uploadButton").addEventListener("click", () => {
  showToast("Upload feature is a great next step for your project!");
});

document.querySelector("#modalClose").addEventListener("click", closeVideo);

modal.addEventListener("click", event => {
  if (event.target === modal) closeVideo();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeVideo();
    suggestions.classList.remove("open");
  }
});

document.querySelectorAll(".nav-item[href^='#']").forEach(link => {
  link.addEventListener("click", event => {
    const section = link.getAttribute("href").slice(1);

    if (section !== "home") {
      event.preventDefault();

      const label = link.textContent.trim();
      const game = games.find(item => item.toLowerCase() === label.toLowerCase());

      if (game) {
        activeCategory = game;
        makeChips();
        render();
      } else {
        showToast(`${label} page is a feature you can add next.`);
      }
    }

    document.querySelector("#sidebar").classList.remove("open");
  });
});