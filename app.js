/* ==========================================================================
   BRAINPLAY PROTO ENGINE (app.js)
   ========================================================================== */

// 1. GAME DATABASE MATRIX
const GAMES_DATABASE = [
  {
    id: "counting-safari",
    title: "Counting Safari",
    genre: "math",
    genreLabel: "Math & Numbers",
    ageGroup: "early",
    ageLabel: "Ages 5-7",
    coverImg: "assets/counting_safari_mockup.png",
    skills: ["Quantitative counting", "Animal taxonomy recognition", "Visual tracking"],
    targetSkill: "Numerical Fluency",
    description: "Explore the wild jungle and count cute interactive animals! A fully responsive, audio-guided game designed to build early addition foundation skills.",
    captions: [
      "[Cheerful forest music starts]",
      "Voice: 'Can you count the elephants?'",
      "Kid taps the elephants one by one",
      "Success! '+150 XP Earned!'"
    ]
  },
  {
    id: "code-a-bot",
    title: "Code-A-Bot",
    genre: "logic",
    genreLabel: "Logic & Puzzles",
    ageGroup: "explorer",
    ageLabel: "Ages 8-10",
    coverImg: "assets/code_a_bot_mockup.png",
    skills: ["Algorithmic thinking", "Sequence planning", "Debug iteration loop"],
    targetSkill: "Sequential Logic",
    description: "Program a cute rolling bot to retrieve power batteries in a floating tech garden. Learn loops, sequences, and logic block commands.",
    captions: [
      "[Robotic whirring sound]",
      "Player docks 'Move Forward' block",
      "Player docks 'Repeat 3x' block",
      "Bot spins happily! Sparkle alert!"
    ]
  },
  {
    id: "fraction-baker",
    title: "Fraction Baker",
    genre: "math",
    genreLabel: "Math & Numbers",
    ageGroup: "explorer",
    ageLabel: "Ages 8-10",
    coverImg: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600",
    skills: ["Fraction division geometry", "Visual estimation", "Time management"],
    targetSkill: "Fraction Agility",
    description: "Slice custom cakes and cookies precisely according to quirky customer requests. Make fractions delicious and intuitively logical!",
    captions: [
      "[Oven timer dings]",
      "Chef says: 'Slice exactly 3/4!'",
      "Player drags sliding blade indicator",
      "Customer smiles: 'Perfect slice!'"
    ]
  },
  {
    id: "sound-sequence",
    title: "Sound Sequence",
    genre: "memory",
    genreLabel: "Memory & Focus",
    ageGroup: "early",
    ageLabel: "Ages 5-7",
    coverImg: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600",
    skills: ["Working memory capacity", "Audio-spatial association", "Beat synchronization"],
    targetSkill: "Audio Recall",
    description: "Tap the glowing magical keys in the correct rhythm sequence! The rhythm speeds up and changes keys as your recall skills expand.",
    captions: [
      "[Sparkling piano chord plays]",
      "Red, Blue, Green keys flash in order",
      "Player taps keys matching sequence",
      "Combo 5x unlocked!"
    ]
  },
  {
    id: "sky-spell",
    title: "Sky Spell",
    genre: "language",
    genreLabel: "Words & Letters",
    ageGroup: "early",
    ageLabel: "Ages 5-7",
    coverImg: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600",
    skills: ["Phonic letter assemblies", "Spelling memory", "Reflex coordination"],
    targetSkill: "Spelling Mastery",
    description: "Skydive through fluffy clouds collecting floating letters in the correct order to solve the mystery word block puzzles.",
    captions: [
      "[Wind rushing sound]",
      "Letter clouds: S - H - I - P float past",
      "Player navigates parachute to scoop S-H",
      "Word spelled! Star explosion!"
    ]
  },
  {
    id: "circuit-builder",
    title: "Circuit Builder",
    genre: "logic",
    genreLabel: "Logic & Puzzles",
    ageGroup: "tactician",
    ageLabel: "Ages 11-12",
    coverImg: "https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&q=80&w=600",
    skills: ["AND/OR gate structures", "Current flow calculation", "Schematic reading"],
    targetSkill: "Circuit Intelligence",
    description: "Direct glowing currents of energy to central cores by connecting nodes with logic gate modifiers. Critical logic thinking at its best.",
    captions: [
      "[Steady electric buzz]",
      "Player snaps AND gate to junction 4",
      "Current splits: Blue flow powered",
      "Goal node activated!"
    ]
  },
  {
    id: "equation-alchemist",
    title: "Equation Alchemist",
    genre: "math",
    genreLabel: "Math & Numbers",
    ageGroup: "tactician",
    ageLabel: "Ages 11-12",
    coverImg: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=600",
    skills: ["Algebraic order of operations", "Prime factorization", "Strategic calculations"],
    targetSkill: "Algebraic Recall",
    description: "Combine basic elements (prime numbers and math signs) to synthesize potions that match the requested integer values.",
    captions: [
      "[Bubbling potion sounds]",
      "Recipe target: 45",
      "Player crafts: (5 + 4) * 5",
      "Potion turns gold!"
    ]
  },
  {
    id: "quantum-logic",
    title: "Quantum Logic",
    genre: "logic",
    genreLabel: "Logic & Puzzles",
    ageGroup: "teen",
    ageLabel: "Ages 13-15",
    coverImg: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=600",
    skills: ["Angle of reflection physics", "Refraction metrics", "Advanced spatial analysis"],
    targetSkill: "Quantum Spatial",
    description: "Bounce colorful light lasers off shifting mirrors and splitter cubes to illuminate multiple color-matched receptors simultaneously.",
    captions: [
      "[Laser beam hum]",
      "Player rotates splitter block by 45°",
      "Beam refracts into pink & teal wavelengths",
      "Both target receivers align!"
    ]
  },
  {
    id: "lexicon-clash",
    title: "Lexicon Clash",
    genre: "language",
    genreLabel: "Words & Letters",
    ageGroup: "teen",
    ageLabel: "Ages 13-15",
    coverImg: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600",
    skills: ["Synonym/Antonym speed match", "Etymology tree analysis", "Advanced vocabulary"],
    targetSkill: "Verbal Agility",
    description: "Go head-to-head in speed word-matching battles against smart AI guides. Expand your advanced vocabulary in a sleek cyberpunk arena.",
    captions: [
      "[Fast electronic synth beat]",
      "Word prompt: 'Ephemeral'",
      "Player clicks matching tile: 'Temporary'",
      "Perfect score combo unlocked!"
    ]
  }
];

// 2. FAMOUS KID AUTHORS E-BOOK DATABASE
const BOOKS_DATABASE = [
  {
    id: "lost-dragon",
    title: "Adventure of the Lost Dragon",
    author: "Lily",
    authorAge: 9,
    ageGroup: "early",
    ageLabel: "Ages 5-7",
    coverImg: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
    description: "A heartwarming tale of Pippin the baby dragon who loses his fire, but finds friendship and counting adventures in the glowing forest of Nebula.",
    pages: [
      { art: "🐉", text: "Once upon a time in the glowing forests of Nebula... there lived a little blue dragon named Pippin. Pippin loved to count shiny crystals, but he lost his fire!" },
      { art: "🐢", text: "Pippin met Sheldon the Wise Turtle. 'Do not worry,' Sheldon smiled. 'If we count 5 golden crystals together, your fire will spark back!'" },
      { art: "🔥", text: "They counted: 1... 2... 3... 4... 5! Suddenly, a bright golden spark flew. Pippin blew a warm bubble of golden fire. He was happy!" }
    ]
  },
  {
    id: "spaceship-builder",
    title: "The Dream Spaceship Builder",
    author: "Tommy",
    authorAge: 7,
    ageGroup: "early",
    ageLabel: "Ages 5-7",
    coverImg: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600",
    description: "Follow young Tommy as he builds a spaceship in his backyard out of cardboard boxes and floats away into an interactive galaxy of math riddles.",
    pages: [
      { art: "📦", text: "Tommy gathered 3 big cardboard boxes. With a bit of silver tape and a glowing lightbulb, his Dream Spaceship was ready to launch!" },
      { art: "🚀", text: "Zoom! The spaceship blasted past the backyard trees. 'Objective: Star System Delta!' Tommy cheered as the control buttons lit up." },
      { art: "🌌", text: "In outer space, the stars whispered mathematics riddles. Solve them to guide Tommy back home safely to his warm bed." }
    ]
  },
  {
    id: "secret-microscope",
    title: "The Secret Under My Microscope",
    author: "Nikhil",
    authorAge: 12,
    ageGroup: "tactician",
    ageLabel: "Ages 11-12",
    coverImg: "https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?auto=format&fit=crop&q=80&w=600",
    description: "Explore the magical world of tiny organisms. Written by 12-year-old Nikhil, this book turns real biology into a wonderful fantasy journey.",
    pages: [
      { art: "🔬", text: "Nikhil placed a droplet of pond water onto the clean slide. Peering through the lens, he entered an invisible microscopic kingdom!" },
      { art: "🦠", text: "Tiny green paramecium were racing like speedboats! 'Welcome, Giant Scientist!' they chemical-signaled up toward the lens." },
      { art: "🧬", text: "Together they explored how cells split, how DNA twists like a winding ladder, and how every drop of water holds a universe." }
    ]
  },
  {
    id: "clash-of-cogs",
    title: "Clash of the Clockwork Cogs",
    author: "Chloe",
    authorAge: 14,
    ageGroup: "teen",
    ageLabel: "Ages 13-15",
    coverImg: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=600",
    description: "An intricate steampunk adventure written by Chloe (Age 14). Solve algebraic gear combinations to help save a clockwork city.",
    pages: [
      { art: "⚙️", text: "The Great Clock of Aetheria ground to a screaming halt. Smoke rose from the bronze exhaust pipes. The main spring had broken!" },
      { art: "🕰️", text: "Chloe reached inside the gearbox. 'To align the energy,' she calculated, 'we must mesh the prime gears in a precise ratio.'" },
      { art: "⚡", text: "With a quick click, the gears aligned. Steam puffed happily and the clock chimed again, returning time to Aetheria!" }
    ]
  }
];

// 3. RADAR CHART METRICS SETUP
let parentSkillLevels = {
  logic: 60,
  math: 45,
  focus: 55,
  memory: 70,
  language: 50
};

// 4. MAIN APPLICATION STATE
let activeTab = "genre"; // "genre", "age", or "ebook"
let activeFilter = "all"; 
let currentXp = 1200;

// Library Subscription status
let librarySubscribed = false; 

// Ebook Reader active states
let activeBook = null;
let readerCurrentPage = 0;

// Web Audio API context
let audioCtx = null;

// Parent gate equations parameters
let gateEquationAnswer = 0;

// ==========================================================================
// BACKGROUND PARTICLES ENGINE
// ==========================================================================
const initParticles = () => {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener("resize", resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 8 + 4;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * -0.6 - 0.1;
      this.hue = Math.random() > 0.5 ? 262 : 198; // Purple or Blue
      this.opacity = Math.random() * 0.4 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.y < -20) {
        this.y = canvas.height + 20;
        this.x = Math.random() * canvas.width;
      }
      if (this.x < -20 || this.x > canvas.width + 20) {
        this.speedX = -this.speedX;
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 55%, ${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 35; i++) {
    particles.push(new Particle());
  }

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  };
  animate();
};

// ==========================================================================
// SYNTH AUDIO SYNTHESIZER (Web Audio API)
// ==========================================================================
const playSound = (type) => {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === "success") {
      // Arpeggio chord sweep
      osc.type = "sine";
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.3, now + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.12); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.24); // G5
      osc.frequency.setValueAtTime(1046.50, now + 0.36); // C6
      
      osc.start(now);
      osc.stop(now + 0.9);
    } else if (type === "fail") {
      // Low tone drop
      osc.type = "triangle";
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.25, now + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      
      osc.frequency.setValueAtTime(220.00, now); // A3
      osc.frequency.linearRampToValueAtTime(130.81, now + 0.3); // C3
      
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === "bubble") {
      osc.type = "sine";
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.2, now + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1760, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === "click") {
      osc.type = "sine";
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.15, now + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.frequency.setValueAtTime(600, now);
      osc.start(now);
      osc.stop(now + 0.12);
    }
  } catch (e) {
    console.warn("Audio system blocked/unsupported", e);
  }
};

// ==========================================================================
// RADAR PROGRESS GRAPH CHART UPDATE
// ==========================================================================
const updateRadarChart = () => {
  const radarPoly = document.getElementById("radar-polygon");
  if (!radarPoly) return;

  const cx = 100;
  const cy = 100;
  const maxRadius = 80;

  const getCoordinates = (value, percentageAngle) => {
    const angleRad = (percentageAngle * Math.PI) / 180 - Math.PI / 2;
    const r = (value / 100) * maxRadius;
    return {
      x: cx + r * Math.cos(angleRad),
      y: cy + r * Math.sin(angleRad)
    };
  };

  const pLogic = getCoordinates(parentSkillLevels.logic, 0);
  const pMath = getCoordinates(parentSkillLevels.math, 72);
  const pFocus = getCoordinates(parentSkillLevels.focus, 144);
  const pMemory = getCoordinates(parentSkillLevels.memory, 216);
  const pLanguage = getCoordinates(parentSkillLevels.language, 288);

  const pointsStr = `${pLogic.x},${pLogic.y} ${pMath.x},${pMath.y} ${pFocus.x},${pFocus.y} ${pMemory.x},${pMemory.y} ${pLanguage.x},${pLanguage.y}`;
  radarPoly.setAttribute("points", pointsStr);

  document.getElementById("pt-logic").setAttribute("cx", pLogic.x);
  document.getElementById("pt-logic").setAttribute("cy", pLogic.y);
  
  document.getElementById("pt-math").setAttribute("cx", pMath.x);
  document.getElementById("pt-math").setAttribute("cy", pMath.y);
  
  document.getElementById("pt-focus").setAttribute("cx", pFocus.x);
  document.getElementById("pt-focus").setAttribute("cy", pFocus.y);
  
  document.getElementById("pt-memory").setAttribute("cx", pMemory.x);
  document.getElementById("pt-memory").setAttribute("cy", pMemory.y);
  
  document.getElementById("pt-language").setAttribute("cx", pLanguage.x);
  document.getElementById("pt-language").setAttribute("cy", pLanguage.y);
};

// ==========================================================================
// RENDER SUB-FILTER NAVIGATION BUTTONS
// ==========================================================================
const renderSubFilters = () => {
  const container = document.getElementById("sub-filters-container");
  if (!container) return;
  container.innerHTML = "";

  let filters = [];

  if (activeTab === "genre") {
    filters = [
      { code: "all", label: "✨ All Genres" },
      { code: "logic", label: "🧩 Logic & Puzzles" },
      { code: "math", label: "🔢 Math & Analytics" },
      { code: "memory", label: "🧠 Memory & Focus" },
      { code: "language", label: "💬 Words & Letters" }
    ];
  } else if (activeTab === "age") {
    filters = [
      { code: "all", label: "🚀 All Ages" },
      { code: "early", label: "👦 Ages 5-7" },
      { code: "explorer", label: "🧑‍🚀 Ages 8-10" },
      { code: "tactician", label: "🕵️‍♂️ Ages 11-12" },
      { code: "teen", label: "🎓 Ages 13-15" }
    ];
  } else if (activeTab === "ebook") {
    filters = [
      { code: "all", label: "📚 All Books" },
      { code: "early", label: "👦 Written by Ages 5-7" },
      { code: "tactician", label: "🕵️‍♂️ Written by Ages 11-12" },
      { code: "teen", label: "🎓 Written by Ages 13-15" }
    ];
  }

  filters.forEach(item => {
    const btn = document.createElement("button");
    btn.className = `sub-filter-btn ${item.code}`;
    btn.textContent = item.label;
    btn.dataset.filter = item.code;

    if (item.code === activeFilter) {
      btn.classList.add("active");
    }

    btn.addEventListener("click", () => {
      playSound("click");
      document.querySelectorAll(".sub-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = item.code;
      renderGameCards();
    });

    container.appendChild(btn);
  });
};

// ==========================================================================
// RENDER DECK (GAMES OR EBOOKS)
// ==========================================================================
const renderGameCards = () => {
  const grid = document.getElementById("game-grid");
  if (!grid) return;
  grid.innerHTML = "";

  if (activeTab === "ebook") {
    // Render E-Books Cards
    const filteredBooks = BOOKS_DATABASE.filter(book => {
      if (activeFilter === "all") return true;
      return book.ageGroup === activeFilter;
    });

    filteredBooks.forEach(book => {
      const card = document.createElement("div");
      card.className = "game-card theme-language";
      card.dataset.bookId = book.id;

      card.innerHTML = `
        <div class="card-media-wrapper" style="aspect-ratio: 4/5;">
          <img src="${book.coverImg}" alt="${book.title}" class="card-cover-img" loading="lazy">
          <div class="card-badges">
            <span class="card-badge badge-age">${book.ageLabel}</span>
            <span class="card-badge badge-genre language" style="background: var(--accent-orange); border-color: var(--accent-orange); color: white;">📚 BOOK</span>
          </div>
          
          <!-- Ebook Hover Overlay Preview -->
          <div class="card-video-simulator">
            <div class="preview-pill" style="background: var(--accent-orange);">
              <span class="preview-wave-icon"></span> E-BOOK PREVIEW
            </div>
            <div class="preview-caption-box" style="border-color: var(--accent-orange);">
              <span class="preview-caption-text">Written by ${book.author} (Age ${book.authorAge})</span>
            </div>
            <div class="simulator-loading-bar">
              <div class="simulator-loading-fill" style="background: var(--accent-orange);"></div>
            </div>
          </div>
        </div>
        <div class="card-details">
          <h3>${book.title}</h3>
          <p class="card-description">${book.description}</p>
          <div class="card-footer">
            <span class="developmental-label">Kid Author:</span>
            <span class="developmental-target" style="color: var(--accent-orange);">${book.author} (Age ${book.authorAge})</span>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        playSound("click");
        openEbookModal(book);
      });

      grid.appendChild(card);
    });

  } else {
    // Render standard Game Cards
    const filteredGames = GAMES_DATABASE.filter(game => {
      if (activeFilter === "all") return true;
      if (activeTab === "genre") {
        return game.genre === activeFilter;
      } else {
        return game.ageGroup === activeFilter;
      }
    });

    filteredGames.forEach(game => {
      const card = document.createElement("div");
      card.className = `game-card theme-${game.genre}`;
      card.dataset.gameId = game.id;

      card.innerHTML = `
        <div class="card-media-wrapper">
          <img src="${game.coverImg}" alt="${game.title}" class="card-cover-img" loading="lazy">
          <div class="card-badges">
            <span class="card-badge badge-age">${game.ageLabel}</span>
            <span class="card-badge badge-genre ${game.genre}">${game.genreLabel}</span>
          </div>
          
          <!-- Video Simulator Hover Layer -->
          <div class="card-video-simulator">
            <div class="preview-pill">
              <span class="preview-wave-icon"></span> LIVE TRAILER
            </div>
            <div class="preview-caption-box">
              <span class="preview-caption-text">${game.captions[0]}</span>
            </div>
            <div class="simulator-loading-bar">
              <div class="simulator-loading-fill"></div>
            </div>
          </div>
        </div>
        <div class="card-details">
          <h3>${game.title}</h3>
          <p class="card-description">${game.description}</p>
          <div class="card-footer">
            <span class="developmental-label">Skill Target:</span>
            <span class="developmental-target">${game.targetSkill}</span>
          </div>
        </div>
      `;

      // Hover simulation mapping
      let intervalId = null;
      let captionIndex = 0;
      const captionEl = card.querySelector(".preview-caption-text");

      card.addEventListener("mouseenter", () => {
        captionIndex = 0;
        captionEl.textContent = game.captions[0];
        
        intervalId = setInterval(() => {
          captionIndex = (captionIndex + 1) % game.captions.length;
          captionEl.style.opacity = 0;
          setTimeout(() => {
            captionEl.textContent = game.captions[captionIndex];
            captionEl.style.opacity = 1;
          }, 150);
        }, 2000);
      });

      card.addEventListener("mouseleave", () => {
        clearInterval(intervalId);
        captionEl.textContent = game.captions[0];
      });

      card.addEventListener("click", () => {
        playSound("click");
        openDetailModal(game);
      });

      grid.appendChild(card);
    });
  }
};

// ==========================================================================
// CORE DETAIL GAME MODAL HANDLER
// ==========================================================================
const openDetailModal = (game) => {
  const modal = document.getElementById("game-modal");
  if (!modal) return;

  document.getElementById("modal-title").textContent = game.title;
  document.getElementById("modal-description").textContent = game.description;
  document.getElementById("modal-age-badge").textContent = game.ageLabel;
  
  const genreBadge = document.getElementById("modal-genre-badge");
  genreBadge.textContent = game.genreLabel;
  genreBadge.className = `genre-badge ${game.genre}`;

  const coverImgEl = document.getElementById("modal-game-cover");
  coverImgEl.src = game.coverImg;

  const skillsList = document.getElementById("modal-skills-list");
  skillsList.innerHTML = "";
  game.skills.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    skillsList.appendChild(li);
  });

  const overlay = modal.querySelector(".video-overlay-play");
  const captionText = document.getElementById("video-caption");
  overlay.classList.remove("hidden");

  let simIndex = 0;
  captionText.textContent = game.captions[0];
  
  if (window.modalSimInterval) clearInterval(window.modalSimInterval);
  window.modalSimInterval = setInterval(() => {
    simIndex = (simIndex + 1) % game.captions.length;
    captionText.textContent = game.captions[simIndex];
  }, 2000);

  const playBtn = document.getElementById("launch-game-btn");
  playBtn.onclick = () => {
    modal.classList.add("hidden");
    clearInterval(window.modalSimInterval);
    launchInteractiveGame(game.id);
  };

  modal.classList.remove("hidden");
};

// ==========================================================================
// E-BOOK DETAIL & PURCHASE MODAL ENGINE
// ==========================================================================
const openEbookModal = (book) => {
  const modal = document.getElementById("ebook-modal");
  if (!modal) return;

  activeBook = book;
  readerCurrentPage = 0;

  // Render book fields
  document.getElementById("ebook-modal-title").textContent = book.title;
  document.getElementById("ebook-modal-desc").textContent = book.description;
  document.getElementById("ebook-modal-age").textContent = book.ageLabel;
  document.getElementById("ebook-modal-cover").src = book.coverImg;
  document.getElementById("ebook-modal-author-credit").innerHTML = `Written by <span class="author-bold">${book.author} (Age ${book.authorAge})</span>`;

  // UI state management based on subscriptions
  const teaser = document.getElementById("ebook-reader-teaser");
  const checkout = document.getElementById("checkout-container");
  const parentGate = document.getElementById("parent-gate-container");
  const reader = document.getElementById("interactive-reader-container");

  parentGate.classList.add("hidden");
  reader.classList.add("hidden");

  if (librarySubscribed) {
    // Directly show reader
    teaser.classList.add("hidden");
    checkout.classList.add("hidden");
    reader.classList.remove("hidden");
    loadReaderPage();
  } else {
    // Show locked checkout states
    teaser.classList.remove("hidden");
    checkout.classList.remove("hidden");
  }

  modal.classList.remove("hidden");
};

// Render E-book illustrated pages
const loadReaderPage = () => {
  if (!activeBook) return;
  const page = activeBook.pages[readerCurrentPage];
  
  document.getElementById("reader-page-num").textContent = `Page ${readerCurrentPage + 1} / ${activeBook.pages.length}`;
  
  const viewport = document.getElementById("reader-page-content");
  viewport.innerHTML = `
    <div class="reader-illustrated-page">
      <span class="reader-art-emoji">${page.art}</span>
      <p class="reader-page-text">${page.text}</p>
    </div>
  `;
};

// Parental Security math gate trigger
const launchParentGate = () => {
  const checkout = document.getElementById("checkout-container");
  const parentGate = document.getElementById("parent-gate-container");
  
  checkout.classList.add("hidden");
  parentGate.classList.remove("hidden");

  // Create puzzle
  const num1 = Math.floor(Math.random() * 5) + 5; // 5 to 9
  const num2 = Math.floor(Math.random() * 4) + 6; // 6 to 9
  gateEquationAnswer = num1 * num2;

  document.getElementById("gate-question-text").textContent = `${num1} x ${num2} = `;
  
  const answerInput = document.getElementById("gate-answer-input");
  answerInput.value = "";
  answerInput.focus();
  
  document.getElementById("gate-error-message").classList.add("hidden");
};

// Verify parents answer
const verifyParentGateAnswer = () => {
  const ans = parseInt(document.getElementById("gate-answer-input").value);
  const errorMsg = document.getElementById("gate-error-message");

  if (ans === gateEquationAnswer) {
    // Success! Unlock
    playSound("success");
    librarySubscribed = true;
    
    // Update Parent portal widget status
    document.getElementById("parent-sub-status").textContent = "🟢 Active Subscriber";
    document.getElementById("parent-sub-status").className = "recap-data txt-mint";

    // Award +200 XP to child as bonus
    awardXpReward(200);

    // Hide locks, show reader
    document.getElementById("parent-gate-container").classList.add("hidden");
    document.getElementById("ebook-reader-teaser").classList.add("hidden");
    document.getElementById("interactive-reader-container").classList.remove("hidden");
    
    loadReaderPage();
  } else {
    // Error sound & flash
    playSound("fail");
    errorMsg.classList.remove("hidden");
    document.getElementById("gate-answer-input").value = "";
    document.getElementById("gate-answer-input").focus();
  }
};

// ==========================================================================
// THE PLAYABLE MINIGAME: "COUNTING SAFARI" ENGINE
// ==========================================================================
const launchInteractiveGame = (gameId) => {
  const gameplayModal = document.getElementById("gameplay-modal");
  const sandbox = document.getElementById("gameplay-sandbox");
  if (!gameplayModal || !sandbox) return;

  sandbox.innerHTML = "";
  gameplayModal.classList.remove("hidden");

  if (gameId === "counting-safari") {
    // Spawners setup
    sandbox.innerHTML = `
      <div class="safari-arena">
        <div class="safari-prompt-box">
          <h4>🦁 Count the <span id="safari-target-span" class="prompt-target">Elephants</span> on screen!</h4>
        </div>
        <div id="safari-board" class="safari-board"></div>
        <div class="safari-bubble-row">
          <button class="safari-bubble-input num-1" data-val="1">1</button>
          <button class="safari-bubble-input num-2" data-val="2">2</button>
          <button class="safari-bubble-input num-3" data-val="3">3</button>
          <button class="safari-bubble-input num-4" data-val="4">4</button>
          <button class="safari-bubble-input num-5" data-val="5">5</button>
        </div>
      </div>
    `;

    const animalTypes = [
      { emoji: "🐘", label: "elephants" },
      { emoji: "🦁", label: "lions" },
      { emoji: "🐒", label: "monkeys" },
      { emoji: "🦒", label: "giraffes" }
    ];

    const targetInfo = animalTypes[Math.floor(Math.random() * animalTypes.length)];
    const targetCount = Math.floor(Math.random() * 4) + 2; 

    document.getElementById("safari-target-span").textContent = targetInfo.label;
    
    const board = document.getElementById("safari-board");
    let spawns = [];

    // Target animals
    for (let i = 0; i < targetCount; i++) {
      spawns.push({ emoji: targetInfo.emoji, isTarget: true });
    }

    // Decoys
    const decoyCount = Math.floor(Math.random() * 3) + 2;
    for (let i = 0; i < decoyCount; i++) {
      let decoy = animalTypes[Math.floor(Math.random() * animalTypes.length)];
      while (decoy.label === targetInfo.label) {
        decoy = animalTypes[Math.floor(Math.random() * animalTypes.length)];
      }
      spawns.push({ emoji: decoy.emoji, isTarget: false });
    }

    spawns.sort(() => Math.random() - 0.5);

    spawns.forEach((spawnItem) => {
      const el = document.createElement("div");
      el.className = "safari-animal";
      el.textContent = spawnItem.emoji;

      const leftPercent = Math.random() * 70 + 10;
      const topPercent = Math.random() * 60 + 15;
      
      el.style.left = `${leftPercent}%`;
      el.style.top = `${topPercent}%`;

      el.addEventListener("click", () => {
        playSound("bubble");
        el.classList.add("popped");
        el.style.transform = "scale(1.4) rotate(15deg)";
        setTimeout(() => el.style.transform = "scale(0)", 150);
      });

      board.appendChild(el);
    });

    document.querySelectorAll(".safari-bubble-input").forEach(bubble => {
      bubble.addEventListener("click", () => {
        const inputVal = parseInt(bubble.dataset.val);
        
        if (inputVal === targetCount) {
          playSound("success");
          triggerConfetti(board);
          renderGameSuccessOverlay(targetCount, targetInfo.emoji);
        } else {
          playSound("fail");
          bubble.style.transform = "scale(0.8)";
          setTimeout(() => bubble.style.transform = "", 150);
        }
      });
    });

  } else {
    sandbox.innerHTML = `
      <div style="padding: 3rem; text-align: center; color: var(--text-secondary); display:flex; flex-direction:column; justify-content:center; align-items:center; height:100%; gap: 1.5rem;">
        <span style="font-size: 5rem;">🛠️</span>
        <h3>${gameId.toUpperCase()} gameplay sandbox is under active development.</h3>
        <p>You can fully test the playable **"Counting Safari"** minigame prototype from the dashboard.</p>
        <button id="dev-back-btn" class="sub-filter-btn active logic" style="padding: 0.75rem 2rem;">Back to Dashboard</button>
      </div>
    `;
    document.getElementById("dev-back-btn").onclick = () => {
      gameplayModal.classList.add("hidden");
    };
  }
};

// ==========================================================================
// RENDER SUCCESS OVERLAY & XP ANIMATION INJECTOR
// ==========================================================================
const renderGameSuccessOverlay = (count, emoji) => {
  const board = document.getElementById("safari-board");
  if (!board) return;

  const overlay = document.createElement("div");
  overlay.className = "safari-success-overlay";
  overlay.innerHTML = `
    <div class="success-badge-card">
      <div class="success-badge-emoji">🌟</div>
      <h3>Awesome Job!</h3>
      <p>You successfully counted exactly <strong>${count} ${emoji}s</strong>!</p>
      <div class="success-points-earn">+150 Brain XP</div>
      <button id="success-done-btn">Get Rewards</button>
    </div>
  `;

  overlay.querySelector("#success-done-btn").onclick = () => {
    awardXpReward(150);
    parentSkillLevels.math = Math.min(100, parentSkillLevels.math + 15);
    parentSkillLevels.focus = Math.min(100, parentSkillLevels.focus + 10);
    updateRadarChart();

    document.getElementById("gameplay-modal").classList.add("hidden");
  };

  board.appendChild(overlay);
};

const awardXpReward = (amount) => {
  const currentXpEl = document.getElementById("current-xp");
  const fillEl = document.querySelector(".xp-bar-fill");
  if (!currentXpEl) return;

  const oldXp = currentXp;
  currentXp += amount;

  let counter = oldXp;
  let increment = Math.ceil(amount / 20);
  let tick = setInterval(() => {
    counter += increment;
    if (counter >= currentXp) {
      counter = currentXp;
      clearInterval(tick);
    }
    currentXpEl.textContent = counter.toLocaleString();
    const pct = Math.min(100, (counter / 2000) * 100);
    fillEl.style.width = `${pct}%`;
  }, 30);
};

const triggerConfetti = (container) => {
  const colors = [
    "hsl(262, 83%, 58%)",
    "hsl(150, 80%, 45%)",
    "hsl(28, 100%, 53%)",
    "hsl(198, 93%, 48%)",
    "hsl(340, 82%, 52%)"
  ];

  for (let i = 0; i < 50; i++) {
    const chip = document.createElement("div");
    chip.className = "confetti";
    chip.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    chip.style.left = "50%";
    chip.style.top = "40%";

    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 8 + 4;
    const speedX = Math.cos(angle) * velocity;
    const speedY = Math.sin(angle) * velocity - 3;
    
    let x = container.clientWidth / 2;
    let y = container.clientHeight * 0.4;
    let gravity = 0.25;

    container.appendChild(chip);

    let animationFrame = null;
    const updatePhysics = () => {
      y += speedY + gravity;
      x += speedX;
      gravity += 0.05;

      chip.style.left = `${x}px`;
      chip.style.top = `${y}px`;

      if (y < container.clientHeight && x > 0 && x < container.clientWidth) {
        animationFrame = requestAnimationFrame(updatePhysics);
      } else {
        chip.remove();
        cancelAnimationFrame(animationFrame);
      }
    };
    updatePhysics();
  }
};

// ==========================================================================
// 30-SECOND INTERACTIVE GAME TRAILER SYSTEM
// ==========================================================================
let trailerInterval = null;
let trailerTime = 0.0;
let trailerIsPlaying = false;
let trailerPopCount = 0;
let trailerWordCount = 0;
let trailerXpCount = 0;
let trailerMuted = true;
let parentStatsOn = true;
let currentTrailerScene = ""; // "safari", "spell", "code"
let spawnedItems = [];
let activeSynthesizerLoop = null;
let directorTicksCount = 0;
let spellingWordDock = ""; // spelt letters for Sky Spell
const targetSpellingWord = "FLYING";

const playTrailerSoundtrack = () => {
  if (trailerMuted) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (activeSynthesizerLoop) clearInterval(activeSynthesizerLoop);
    
    activeSynthesizerLoop = setInterval(() => {
      if (!trailerIsPlaying || trailerMuted) return;
      const now = audioCtx.currentTime;
      
      if (currentTrailerScene === "safari") {
        const tempoNotes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00];
        const note = tempoNotes[directorTicksCount % tempoNotes.length];
        
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = "sine";
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.frequency.setValueAtTime(note, now);
        
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (currentTrailerScene === "spell") {
        const rootNote = 261.63;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = "triangle";
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.06, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        
        osc.frequency.setValueAtTime(rootNote * 1.5, now);
        osc.frequency.exponentialRampToValueAtTime(rootNote * 3.0, now + 0.4);
        
        osc.start(now);
        osc.stop(now + 0.5);
      } else if (currentTrailerScene === "code") {
        const bleeps = [220.00, 440.00, 330.00, 660.00];
        const note = bleeps[directorTicksCount % bleeps.length];
        
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = "square";
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.03, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.frequency.setValueAtTime(note, now);
        
        osc.start(now);
        osc.stop(now + 0.25);
      }
      directorTicksCount++;
    }, 450);
  } catch (e) {
    console.warn("Synthesizer loop blocked", e);
  }
};

const createSparkleEffect = (x, y, color = "#fff") => {
  const canvasArea = document.getElementById("trailer-canvas-area");
  if (!canvasArea) return;
  
  for (let i = 0; i < 15; i++) {
    const spark = document.createElement("div");
    spark.className = "spark-particle";
    spark.style.backgroundColor = color;
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 6 + 3;
    const dx = Math.cos(angle) * velocity;
    const dy = Math.sin(angle) * velocity - 1.5;
    
    canvasArea.appendChild(spark);
    
    let sx = x;
    let sy = y;
    let gravity = 0.15;
    let opacity = 1.0;
    
    const update = () => {
      sx += dx;
      sy += dy + gravity;
      gravity += 0.02;
      opacity -= 0.04;
      
      spark.style.left = `${sx}px`;
      spark.style.top = `${sy}px`;
      spark.style.opacity = opacity;
      
      if (opacity > 0) {
        requestAnimationFrame(update);
      } else {
        spark.remove();
      }
    };
    requestAnimationFrame(update);
  }
};

const awardTrailerXp = (amount, x, y) => {
  trailerXpCount += amount;
  document.getElementById("trailer-xp-count").textContent = trailerXpCount;
  
  const canvasArea = document.getElementById("trailer-canvas-area");
  if (!canvasArea) return;
  
  const fl = document.createElement("div");
  fl.className = "metric-val";
  fl.style.position = "absolute";
  fl.style.left = `${x}px`;
  fl.style.top = `${y}px`;
  fl.style.color = "var(--accent-mint)";
  fl.style.fontSize = "1.2rem";
  fl.style.fontWeight = "800";
  fl.style.zIndex = "10";
  fl.style.textShadow = "0 0 10px var(--accent-mint-glow)";
  fl.textContent = `+${amount} XP`;
  
  canvasArea.appendChild(fl);
  
  let opacity = 1.0;
  let ty = y;
  const anim = () => {
    ty -= 2.0;
    opacity -= 0.03;
    fl.style.top = `${ty}px`;
    fl.style.opacity = opacity;
    
    if (opacity > 0) {
      requestAnimationFrame(anim);
    } else {
      fl.remove();
    }
  };
  requestAnimationFrame(anim);
};

const triggerScreenWipe = (midpointCallback) => {
  const wipe = document.getElementById("trailer-screen-wipe");
  if (!wipe) {
    if (midpointCallback) midpointCallback();
    return;
  }
  
  playSound("bubble");
  wipe.classList.add("trigger");
  
  setTimeout(() => {
    if (midpointCallback) midpointCallback();
  }, 400);
  
  setTimeout(() => {
    wipe.classList.remove("trigger");
  }, 800);
};

const switchTrailerScene = (sceneName) => {
  currentTrailerScene = sceneName;
  const stage = document.getElementById("trailer-stage");
  const canvasArea = document.getElementById("trailer-canvas-area");
  const subtitle = document.getElementById("trailer-subtitle-text");
  const mascotBubble = document.getElementById("mascot-bubble-text");
  
  if (!stage || !canvasArea) return;
  
  canvasArea.innerHTML = "";
  spawnedItems = [];
  stage.className = `trailer-stage scene-${sceneName}`;
  
  document.querySelectorAll(".timeline-marker").forEach(m => m.classList.remove("active"));
  
  if (sceneName === "safari") {
    document.querySelector(".timeline-marker.m1").classList.add("active");
    subtitle.textContent = "[Upbeat jungle chimes play] Scene 1: Counting Safari! Visual tracking and quantitative numbers.";
    mascotBubble.textContent = "Welcome early learners! Tap the animals to count them! 🦁🐘🦒";
    
    const animalEmojis = ["🦁", "🐘", "🦒", "🐒", "🦓"];
    for (let i = 0; i < 6; i++) {
      const emoji = animalEmojis[i % animalEmojis.length];
      const el = document.createElement("div");
      el.className = "trailer-pop-item";
      el.textContent = emoji;
      
      const left = Math.random() * 70 + 15;
      const top = Math.random() * 50 + 20;
      el.style.left = `${left}%`;
      el.style.top = `${top}%`;
      
      const wander = {
        element: el,
        x: left,
        y: top,
        dx: (Math.random() * 0.4 - 0.2),
        dy: (Math.random() * 0.4 - 0.2)
      };
      
      el.addEventListener("click", (e) => {
        if (el.classList.contains("clicked")) return;
        playSound("bubble");
        el.classList.add("clicked");
        createSparkleEffect(e.offsetX + el.offsetLeft, e.offsetY + el.offsetTop, "var(--accent-mint)");
        
        trailerPopCount++;
        document.getElementById("trailer-pop-count").textContent = trailerPopCount;
        awardTrailerXp(30, e.clientX - stage.getBoundingClientRect().left, e.clientY - stage.getBoundingClientRect().top);
      });
      
      canvasArea.appendChild(el);
      spawnedItems.push(wander);
    }
    
    if (parentStatsOn) {
      const overlay = document.createElement("div");
      overlay.className = "parent-target-highlight";
      overlay.style.width = "75px";
      overlay.style.height = "75px";
      overlay.style.left = "45%";
      overlay.style.top = "30%";
      overlay.setAttribute("data-metric", "Cognitive Math Count");
      canvasArea.appendChild(overlay);
    }

    setTimeout(() => {
      if (currentTrailerScene !== "safari" || !trailerIsPlaying) return;
      spawnKineticWord("COUNT", "word-count");
    }, 3000);

  } else if (sceneName === "spell") {
    document.querySelector(".timeline-marker.m2").classList.add("active");
    subtitle.textContent = "[Dreamy sky sweeps play] Scene 2: Sky Spell! Letters and spelling association.";
    mascotBubble.textContent = "Wow explorers! We are skydiving! Spell target words: tap the clouds! ☁️✈️";
    spellingWordDock = "";
    
    const displayContainer = document.createElement("div");
    displayContainer.id = "trailer-spelling-dock";
    displayContainer.style.position = "absolute";
    displayContainer.style.top = "15px";
    displayContainer.style.left = "50%";
    displayContainer.style.transform = "translateX(-50%)";
    displayContainer.style.display = "flex";
    displayContainer.style.gap = "6px";
    displayContainer.style.background = "rgba(0,0,0,0.6)";
    displayContainer.style.padding = "6px 12px";
    displayContainer.style.borderRadius = "10px";
    displayContainer.style.border = "1px solid rgba(255,255,255,0.15)";
    displayContainer.style.zIndex = "5";
    displayContainer.innerHTML = `<span style="font-size:0.75rem; color:var(--text-secondary); align-self:center; margin-right:4px;">Spelling Dock:</span>`;
    
    for (let char of targetSpellingWord) {
      const slot = document.createElement("span");
      slot.className = "spelling-slot";
      slot.style.display = "inline-block";
      slot.style.width = "24px";
      slot.style.height = "24px";
      slot.style.borderBottom = "2px solid rgba(255,255,255,0.3)";
      slot.style.textAlign = "center";
      slot.style.fontWeight = "800";
      slot.style.fontSize = "0.95rem";
      slot.style.color = "var(--accent-blue)";
      displayContainer.appendChild(slot);
    }
    
    canvasArea.appendChild(displayContainer);

    const cloudLetters = ["F", "L", "Y", "I", "N", "G"];
    cloudLetters.forEach((char, idx) => {
      const el = document.createElement("div");
      el.className = "trailer-pop-item";
      el.textContent = char;
      el.style.fontSize = "2rem";
      el.style.background = "rgba(255,255,255,0.15)";
      el.style.border = "2px solid #fff";
      el.style.borderRadius = "50%";
      el.style.width = "55px";
      el.style.height = "55px";
      
      const left = 15 + idx * 13;
      const top = 30 + (idx % 2) * 20;
      el.style.left = `${left}%`;
      el.style.top = `${top}%`;
      
      const wander = {
        element: el,
        x: left,
        y: top,
        dx: 0.05,
        dy: (Math.random() * 0.15 - 0.075)
      };
      
      el.addEventListener("click", (e) => {
        if (el.classList.contains("clicked")) return;
        playSound("bubble");
        el.classList.add("clicked");
        createSparkleEffect(e.offsetX + el.offsetLeft, e.offsetY + el.offsetTop, "var(--accent-blue)");
        
        spellingWordDock += char;
        const slots = displayContainer.querySelectorAll("span:not([style*='color:var'])");
        if (slots[spellingWordDock.length - 1]) {
          slots[spellingWordDock.length - 1].textContent = char;
          slots[spellingWordDock.length - 1].style.borderBottomColor = "var(--accent-blue)";
          slots[spellingWordDock.length - 1].style.textShadow = "0 0 8px var(--accent-blue-glow)";
        }
        
        trailerPopCount++;
        document.getElementById("trailer-pop-count").textContent = trailerPopCount;
        awardTrailerXp(50, e.clientX - stage.getBoundingClientRect().left, e.clientY - stage.getBoundingClientRect().top);
        
        if (spellingWordDock === targetSpellingWord) {
          playSound("success");
          triggerConfetti(canvasArea);
          mascotBubble.textContent = "Hooray! You spelled FLYING! 🌟✈️";
          spellingWordDock = ""; 
        }
      });
      
      canvasArea.appendChild(el);
      spawnedItems.push(wander);
    });

    if (parentStatsOn) {
      const overlay = document.createElement("div");
      overlay.className = "parent-target-highlight";
      overlay.style.width = "220px";
      overlay.style.height = "70px";
      overlay.style.left = "25%";
      overlay.style.top = "10px";
      overlay.setAttribute("data-metric", "Phonics & Verbal Memory");
      canvasArea.appendChild(overlay);
    }

    setTimeout(() => {
      if (currentTrailerScene !== "spell" || !trailerIsPlaying) return;
      spawnKineticWord("FLYING", "word-flying");
    }, 2500);

  } else if (sceneName === "code") {
    document.querySelector(".timeline-marker.m3").classList.add("active");
    subtitle.textContent = "[Sleek square synth play] Scene 3: Code-A-Bot! Spatial programming block systems.";
    mascotBubble.textContent = "Tacticians! Autocompile blocks to drive the bot to its power fuel cells! 🤖🔋";
    
    const gridContainer = document.createElement("div");
    gridContainer.className = "bot-trailer-grid";
    
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        const cell = document.createElement("div");
        cell.className = "grid-cell";
        cell.id = `cell-${r}-${c}`;
        
        const isPath = (r === 0 && c === 0) || (r === 0 && c === 1) || 
                       (r === 1 && c === 1) || (r === 1 && c === 2) || 
                       (r === 2 && c === 2) || (r === 2 && c === 3);
        if (isPath) cell.classList.add("cell-path");
        
        gridContainer.appendChild(cell);
      }
    }
    canvasArea.appendChild(gridContainer);
    
    const bot = document.createElement("div");
    bot.className = "bot-actor";
    bot.id = "trailer-bot-actor";
    bot.textContent = "🤖";
    bot.style.position = "absolute";
    gridContainer.querySelector("#cell-0-0").appendChild(bot);
    
    const battery = document.createElement("div");
    battery.className = "battery-goal";
    battery.textContent = "🔋";
    gridContainer.querySelector("#cell-2-3").appendChild(battery);
    
    const codeDock = document.createElement("div");
    codeDock.className = "coding-dock-simulator";
    codeDock.innerHTML = `
      <div class="code-block-chip" id="block-1">Move ➡️</div>
      <div class="code-block-chip" id="block-2">Turn ⬇️</div>
      <div class="code-block-chip" id="block-3">Move ➡️</div>
      <div class="code-block-chip" id="block-4">Collect! 🔋</div>
    `;
    canvasArea.appendChild(codeDock);
    
    if (parentStatsOn) {
      const overlay = document.createElement("div");
      overlay.className = "parent-target-highlight";
      overlay.style.width = "300px";
      overlay.style.height = "200px";
      overlay.style.left = "33%";
      overlay.style.top = "20%";
      overlay.setAttribute("data-metric", "Sequential Loop Logic");
      canvasArea.appendChild(overlay);
    }

    setTimeout(() => {
      if (currentTrailerScene !== "code" || !trailerIsPlaying) return;
      spawnKineticWord("LOGIC", "word-logic");
    }, 2000);
    setTimeout(() => {
      if (currentTrailerScene !== "code" || !trailerIsPlaying) return;
      spawnKineticWord("SOLVE", "word-solve");
    }, 5000);
  }
  
  playTrailerSoundtrack();
};

const spawnKineticWord = (text, className) => {
  const canvasArea = document.getElementById("trailer-canvas-area");
  const stage = document.getElementById("trailer-stage");
  if (!canvasArea || !stage) return;
  
  const el = document.createElement("div");
  el.className = `kinetic-word ${className}`;
  el.textContent = text;
  
  const top = Math.random() * 40 + 30;
  el.style.top = `${top}%`;
  
  el.addEventListener("click", (e) => {
    if (el.classList.contains("clicked")) return;
    playSound("success");
    el.classList.add("clicked");
    el.style.transform = "scale(0)";
    
    createSparkleEffect(e.offsetX + el.offsetLeft, e.offsetY + el.offsetTop, "hsl(28, 100%, 53%)");
    
    trailerWordCount++;
    document.getElementById("trailer-word-count").textContent = trailerWordCount;
    awardTrailerXp(120, e.clientX - stage.getBoundingClientRect().left, e.clientY - stage.getBoundingClientRect().top);
  });
  
  canvasArea.appendChild(el);
};

const tickActiveTrailerScene = () => {
  if (!trailerIsPlaying) return;
  
  const canvasArea = document.getElementById("trailer-canvas-area");
  if (!canvasArea) return;
  
  spawnedItems.forEach(item => {
    if (item.element.classList.contains("clicked")) return;
    
    item.x += item.dx;
    item.y += item.dy;
    
    if (item.x < 5 || item.x > 85) item.dx = -item.dx;
    if (item.y < 15 || item.y > 75) item.dy = -item.dy;
    
    item.element.style.left = `${item.x}%`;
    item.element.style.top = `${item.y}%`;
  });
  
  if (currentTrailerScene === "code") {
    const timeSec = parseFloat((trailerTime - 20.0).toFixed(1));
    const botActor = document.getElementById("trailer-bot-actor");
    const grid = canvasArea.querySelector(".bot-trailer-grid");
    
    if (botActor && grid) {
      if (timeSec === 1.0) {
        const block = canvasArea.querySelector("#block-1");
        if (block) block.classList.add("docked");
      } else if (timeSec === 2.0) {
        const cell = grid.querySelector("#cell-0-1");
        if (cell) cell.appendChild(botActor);
        playSound("click");
      } else if (timeSec === 3.0) {
        const block = canvasArea.querySelector("#block-2");
        if (block) block.classList.add("docked");
      } else if (timeSec === 4.0) {
        const cell = grid.querySelector("#cell-1-2");
        if (cell) cell.appendChild(botActor);
        playSound("click");
      } else if (timeSec === 5.0) {
        const block = canvasArea.querySelector("#block-3");
        if (block) block.classList.add("docked");
      } else if (timeSec === 6.0) {
        const cell = grid.querySelector("#cell-2-2");
        if (cell) cell.appendChild(botActor);
        playSound("click");
      } else if (timeSec === 7.0) {
        const block = canvasArea.querySelector("#block-4");
        if (block) block.classList.add("docked");
      } else if (timeSec === 8.0) {
        const cell = grid.querySelector("#cell-2-3");
        if (cell) {
          cell.innerHTML = ""; 
          cell.appendChild(botActor);
        }
        playSound("success");
        triggerConfetti(canvasArea);
        
        botActor.style.transform = "rotate(360deg) scale(1.4)";
        const mascotBubble = document.getElementById("mascot-bubble-text");
        if (mascotBubble) mascotBubble.textContent = "Success! Code-A-Bot docked the cargo! 🚀🤖";
      }
    }
  }
};

const stopGameTrailer = () => {
  trailerIsPlaying = false;
  if (trailerInterval) clearInterval(trailerInterval);
  if (activeSynthesizerLoop) clearInterval(activeSynthesizerLoop);
  
  const playBtnIcon = document.querySelector("#trailer-play-btn .play-icon");
  if (playBtnIcon) playBtnIcon.textContent = "▶️";
};

const completeTrailer = () => {
  stopGameTrailer();
  
  const overlay = document.getElementById("trailer-end-overlay");
  if (overlay) {
    overlay.classList.remove("hidden");
    playSound("success");
    
    document.getElementById("end-pops").textContent = trailerPopCount;
    document.getElementById("end-words").textContent = trailerWordCount;
    document.getElementById("end-xp").textContent = `+${trailerXpCount}`;
    
    awardXpReward(trailerXpCount);
    
    parentSkillLevels.logic = Math.min(100, parentSkillLevels.logic + 10);
    parentSkillLevels.math = Math.min(100, parentSkillLevels.math + 10);
    parentSkillLevels.language = Math.min(100, parentSkillLevels.language + 15);
    updateRadarChart();
  }
};

const scrubTrailerTo = (targetTime) => {
  if (activeSynthesizerLoop) clearInterval(activeSynthesizerLoop);

  trailerTime = targetTime;
  
  const timelineFill = document.getElementById("trailer-timeline-fill");
  if (timelineFill) {
    timelineFill.style.width = `${(trailerTime / 30.0) * 100}%`;
  }

  const timeLabel = document.getElementById("trailer-current-time");
  if (timeLabel) {
    const displaySeconds = Math.floor(trailerTime);
    timeLabel.textContent = `0:${displaySeconds.toString().padStart(2, '0')}`;
  }

  let targetScene = "safari";
  if (trailerTime >= 10.0 && trailerTime < 20.0) {
    targetScene = "spell";
  } else if (trailerTime >= 20.0) {
    targetScene = "code";
  }

  if (targetScene !== currentTrailerScene) {
    triggerScreenWipe(() => {
      switchTrailerScene(targetScene);
      if (trailerIsPlaying) playTrailerSoundtrack();
    });
  } else {
    if (targetScene === "code") {
      const canvasArea = document.getElementById("trailer-canvas-area");
      if (canvasArea) {
        const timeSec = parseFloat((trailerTime - 20.0).toFixed(1));
        const botActor = document.getElementById("trailer-bot-actor");
        const grid = canvasArea.querySelector(".bot-trailer-grid");
        if (grid && botActor) {
          const chips = canvasArea.querySelectorAll(".code-block-chip");
          chips.forEach(c => c.classList.remove("docked"));
          
          if (timeSec >= 1.0 && chips[0]) chips[0].classList.add("docked");
          if (timeSec >= 3.0 && chips[1]) chips[1].classList.add("docked");
          if (timeSec >= 5.0 && chips[2]) chips[2].classList.add("docked");
          if (timeSec >= 7.0 && chips[3]) chips[3].classList.add("docked");
          
          let cellId = "cell-0-0";
          if (timeSec >= 2.0 && timeSec < 4.0) cellId = "cell-0-1";
          else if (timeSec >= 4.0 && timeSec < 6.0) cellId = "cell-1-2";
          else if (timeSec >= 6.0 && timeSec < 8.0) cellId = "cell-2-2";
          else if (timeSec >= 8.0) cellId = "cell-2-3";
          
          const targetCell = grid.querySelector(`#${cellId}`);
          if (targetCell) {
            if (cellId === "cell-2-3") {
              targetCell.innerHTML = "";
            }
            targetCell.appendChild(botActor);
          }
          
          if (timeSec >= 8.0) {
            botActor.style.transform = "rotate(360deg) scale(1.4)";
          } else {
            botActor.style.transform = "none";
          }
        }
      }
    }
  }

  if (trailerTime >= 30.0) {
    completeTrailer();
  } else {
    if (trailerIsPlaying) playTrailerSoundtrack();
  }
};

const startGameTrailer = () => {
  if (trailerInterval) clearInterval(trailerInterval);
  
  trailerTime = 0.0;
  trailerIsPlaying = true;
  trailerPopCount = 0;
  trailerWordCount = 0;
  trailerXpCount = 0;
  directorTicksCount = 0;

  document.getElementById("trailer-pop-count").textContent = "0";
  document.getElementById("trailer-word-count").textContent = "0";
  document.getElementById("trailer-xp-count").textContent = "0";
  document.getElementById("trailer-current-time").textContent = "0:00";
  document.getElementById("trailer-timeline-fill").style.width = "0%";
  document.getElementById("trailer-end-overlay").classList.add("hidden");
  
  const playBtnIcon = document.querySelector("#trailer-play-btn .play-icon");
  if (playBtnIcon) playBtnIcon.textContent = "⏸️";

  updateTrailerMuteButton();
  switchTrailerScene("safari");
  playTrailerSoundtrack();

  trailerInterval = setInterval(() => {
    if (!trailerIsPlaying) return;

    trailerTime = Math.min(30.0, parseFloat((trailerTime + 0.1).toFixed(1)));
    
    const timelineFill = document.getElementById("trailer-timeline-fill");
    if (timelineFill) {
      timelineFill.style.width = `${(trailerTime / 30.0) * 100}%`;
    }

    const timeLabel = document.getElementById("trailer-current-time");
    if (timeLabel) {
      const displaySeconds = Math.floor(trailerTime);
      timeLabel.textContent = `0:${displaySeconds.toString().padStart(2, '0')}`;
    }

    if (trailerTime === 10.0) {
      triggerScreenWipe(() => switchTrailerScene("spell"));
    } else if (trailerTime === 20.0) {
      triggerScreenWipe(() => switchTrailerScene("code"));
    } else if (trailerTime >= 30.0) {
      completeTrailer();
    }

    tickActiveTrailerScene();
  }, 100);
};

const toggleTrailerPlayState = () => {
  if (trailerTime >= 30.0) {
    startGameTrailer();
    return;
  }
  
  trailerIsPlaying = !trailerIsPlaying;
  playSound("click");
  const playBtnIcon = document.querySelector("#trailer-play-btn .play-icon");
  
  if (trailerIsPlaying) {
    if (playBtnIcon) playBtnIcon.textContent = "⏸️";
    playTrailerSoundtrack();
  } else {
    if (playBtnIcon) playBtnIcon.textContent = "▶️";
    if (activeSynthesizerLoop) clearInterval(activeSynthesizerLoop);
  }
};

const updateTrailerMuteButton = () => {
  const muteBtn = document.getElementById("trailer-mute-btn");
  if (!muteBtn) return;
  
  if (trailerMuted) {
    muteBtn.textContent = "🔊 Unmute Audio";
    muteBtn.className = "control-btn muted";
    if (activeSynthesizerLoop) clearInterval(activeSynthesizerLoop);
  } else {
    muteBtn.textContent = "🔇 Mute Audio";
    muteBtn.className = "control-btn";
    playTrailerSoundtrack();
  }
};

const toggleTrailerMuteState = () => {
  playSound("click");
  trailerMuted = !trailerMuted;
  
  if (!trailerMuted) {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) {}
  }
  
  updateTrailerMuteButton();
};

const toggleTrailerParentStats = () => {
  playSound("click");
  parentStatsOn = !parentStatsOn;
  const btn = document.getElementById("trailer-parent-info-btn");
  
  if (!btn) return;
  if (parentStatsOn) {
    btn.textContent = "💡 Parent Stats: ON";
    btn.className = "control-btn info";
    switchTrailerScene(currentTrailerScene);
  } else {
    btn.textContent = "💡 Parent Stats: OFF";
    btn.className = "control-btn info off";
    const overlay = document.querySelector(".parent-target-highlight");
    if (overlay) overlay.remove();
  }
};

// ==========================================================================
// CORE PLATFORM ROUTER & WINDOW LISTENERS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initParticles();
  updateRadarChart();
  renderSubFilters();
  renderGameCards();

  // Mute/Unmute Hero Promos Video Banner
  const promoVideo = document.getElementById("hero-promo-video");
  const muteBtn = document.getElementById("hero-video-mute-btn");
  
  if (promoVideo && muteBtn) {
    // Auto-play checks
    promoVideo.muted = true; // Force browser autoplay guidelines compliance
    
    muteBtn.addEventListener("click", () => {
      playSound("click");
      if (promoVideo.muted) {
        promoVideo.muted = false;
        muteBtn.innerHTML = "<span class='mute-icon'>🔊</span> Mute Sound";
      } else {
        promoVideo.muted = true;
        muteBtn.innerHTML = "<span class='mute-icon'>🔇</span> Unmute Sound";
      }
    });
  }

  // Horizontal Tab Switches Event Listeners (3 Tabs - Fully Dynamic)
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabIndicator = document.querySelector(".active-tab-indicator");
  const tabContainer = document.querySelector(".tabs-slider-wrap");

  if (tabContainer) {
    tabContainer.className = "tabs-slider-wrap three-tabs";
  }

  const updateTabIndicator = () => {
    const activeTabButton = document.querySelector(".tab-btn.active");
    if (activeTabButton && tabIndicator) {
      tabIndicator.style.left = `${activeTabButton.offsetLeft}px`;
      tabIndicator.style.width = `${activeTabButton.offsetWidth}px`;
    }
  };

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      playSound("click");
      
      // Stop the trailer if we navigate away from it
      if (activeTab === "trailer" && btn.id !== "tab-trailer") {
        stopGameTrailer();
      }
      
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      updateTabIndicator();
      
      const targetTab = btn.getAttribute("data-tab");
      activeTab = targetTab;
      activeFilter = "all";
      
      const gameGrid = document.getElementById("game-grid");
      const subFilters = document.getElementById("sub-filters-container");
      const trailerSec = document.getElementById("trailer-section");
      
      if (targetTab === "trailer") {
        if (gameGrid) gameGrid.classList.add("hidden");
        if (subFilters) subFilters.classList.add("hidden");
        if (trailerSec) trailerSec.classList.remove("hidden");
        
        startGameTrailer();
      } else {
        if (gameGrid) gameGrid.classList.remove("hidden");
        if (subFilters) subFilters.classList.remove("hidden");
        if (trailerSec) trailerSec.classList.add("hidden");
        
        renderSubFilters();
        renderGameCards();
      }
    });
  });

  // Call updateTabIndicator on load and window resizing
  setTimeout(updateTabIndicator, 100);
  window.addEventListener("resize", updateTabIndicator);

  // Bind Trailer Media Controls
  const playBtn = document.getElementById("trailer-play-btn");
  if (playBtn) {
    playBtn.addEventListener("click", () => {
      toggleTrailerPlayState();
    });
  }

  const muteBtnControl = document.getElementById("trailer-mute-btn");
  if (muteBtnControl) {
    muteBtnControl.addEventListener("click", () => {
      toggleTrailerMuteState();
    });
  }

  const parentInfoBtn = document.getElementById("trailer-parent-info-btn");
  if (parentInfoBtn) {
    parentInfoBtn.addEventListener("click", () => {
      toggleTrailerParentStats();
    });
  }

  const replayBtn = document.getElementById("trailer-replay-btn");
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      startGameTrailer();
    });
  }

  const gamesBtn = document.getElementById("trailer-games-btn");
  if (gamesBtn) {
    gamesBtn.addEventListener("click", () => {
      const targetBtn = document.getElementById("tab-genre");
      if (targetBtn) targetBtn.click();
    });
  }

  // Bind Timeline Scrubbing Support
  const timelineTrack = document.getElementById("trailer-timeline-track");
  if (timelineTrack) {
    timelineTrack.addEventListener("click", (e) => {
      playSound("click");
      const rect = timelineTrack.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      let percentage = clickX / width;
      if (percentage < 0) percentage = 0;
      if (percentage > 1) percentage = 1;
      
      const targetTime = parseFloat((percentage * 30.0).toFixed(1));
      scrubTrailerTo(targetTime);
    });
  }

  // Bind Timeline Markers Clicking
  document.querySelectorAll(".timeline-marker").forEach(marker => {
    marker.addEventListener("click", (e) => {
      e.stopPropagation(); // Avoid parent track click trigger
      playSound("click");
      const scene = marker.getAttribute("data-scene");
      let targetTime = 0.0;
      if (scene === "safari") targetTime = 0.0;
      else if (scene === "spell") targetTime = 10.0;
      else if (scene === "code") targetTime = 20.0;
      
      scrubTrailerTo(targetTime);
    });
  });

  // Modal Closures triggers
  const modal = document.getElementById("game-modal");
  const closeModalBtn = document.getElementById("close-modal");
  
  closeModalBtn.addEventListener("click", () => {
    playSound("click");
    modal.classList.add("hidden");
    clearInterval(window.modalSimInterval);
  });

  // e-Book Modals closures triggers
  const ebookModal = document.getElementById("ebook-modal");
  const closeEbookBtn = document.getElementById("close-ebook-modal");
  
  closeEbookBtn.addEventListener("click", () => {
    playSound("click");
    ebookModal.classList.add("hidden");
  });

  ebookModal.addEventListener("click", (e) => {
    if (e.target === ebookModal) {
      playSound("click");
      ebookModal.classList.add("hidden");
    }
  });

  // Parental Purchase gate hooks
  document.getElementById("buy-once-btn").onclick = () => {
    playSound("click");
    launchParentGate();
  };
  document.getElementById("subscribe-all-btn").onclick = () => {
    playSound("click");
    launchParentGate();
  };

  document.getElementById("back-to-offers-btn").onclick = () => {
    playSound("click");
    document.getElementById("parent-gate-container").classList.add("hidden");
    document.getElementById("checkout-container").classList.remove("hidden");
  };

  document.getElementById("verify-gate-btn").onclick = () => {
    verifyParentGateAnswer();
  };

  // Keyboard 'Enter' key inside Parent Gate verification math
  document.getElementById("gate-answer-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      verifyParentGateAnswer();
    }
  });

  // Multi-page Illustrated reader navigation
  document.getElementById("prev-page-btn").onclick = () => {
    if (readerCurrentPage > 0) {
      playSound("click");
      readerCurrentPage--;
      loadReaderPage();
    }
  };

  document.getElementById("next-page-btn").onclick = () => {
    if (activeBook && readerCurrentPage < activeBook.pages.length - 1) {
      playSound("click");
      readerCurrentPage++;
      loadReaderPage();
    }
  };

  // Parent Portal triggers
  const parentBtn = document.getElementById("parent-portal-toggle");
  const parentPanel = document.getElementById("parent-panel");
  const closeParentBtn = document.getElementById("close-parent-panel");

  parentBtn.addEventListener("click", () => {
    playSound("click");
    parentPanel.classList.remove("hidden");
    updateRadarChart(); 
  });

  closeParentBtn.addEventListener("click", () => {
    playSound("click");
    parentPanel.classList.add("hidden");
  });

  // Timer controls value shifts
  const slider = document.getElementById("session-time-slider");
  const sliderVal = document.getElementById("session-time-value");
  slider.addEventListener("input", (e) => {
    sliderVal.textContent = `${e.target.value} mins`;
  });

  // Active gameplay closure
  const gameplayModal = document.getElementById("gameplay-modal");
  document.getElementById("close-gameplay-btn").onclick = () => {
    playSound("click");
    gameplayModal.classList.add("hidden");
  };
});
