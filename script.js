/**
 * script.js — Women's Day Romantic Website
 * ==========================================
 * Sections:
 *  0. CONFIG — edit your personal content here
 *  1. FLOATING HEARTS
 *  2. WELCOME SCREEN
 *  3. NAV TOGGLE
 *  4. MUSIC PLAYER
 *  5. PHOTO GALLERY + MODAL
 *  6. LOVE LETTER (typing animation)
 *  7. MEMORY TIMELINE
 *  8. GAMES — Heart Catch
 *  9. GAMES — Love Quiz
 * 10. GAMES — Memory Puzzle
 * 11. FINAL SURPRISE + CONFETTI
 * 12. SCROLL REVEAL
 */

/* ================================================================
   0. CONFIG — ✏️ EDIT THIS SECTION WITH YOUR OWN CONTENT
   ================================================================ */

/**
 * GALLERY ITEMS
 * To add real photos:
 *  1. Place image files in assets/images/  (e.g. photo1.jpg, photo2.jpg …)
 *  2. Replace each `emoji` key with an `src` key pointing to the file,
 *     e.g.  src: 'assets/images/photo1.jpg'
 *  3. Update the caption to match the photo.
 */
const GALLERY_ITEMS = [
  { src: 'assets/images/satu.jpg', caption: 'have a sweet smile' },
  { src: 'assets/images/dua.jpg', caption: 'cutiest girl in the world' },
  { src: 'assets/images/tiga.jpg', caption: 'gorgeus women i love' },
  { src: 'assets/images/mpat.jpeg', caption: 'When we saw the ocean' },
  { src: 'assets/images/lima.jpeg', caption: 'most sweetiest girl ' },
  { src: 'assets/images/nam.jpeg', caption: 'sweet eyes' },
];

/**
 * LOVE LETTER TEXT
 * Replace this with your own message. Use \n for new lines.
 */
const LOVE_LETTER_TEXT = `hai sayang, aku tidak tau mulai dari mana untuk menulis surat ini, karena setiap kata yang ingin aku tulis selalu terasa kurang untuk menggambarkan perasaan aku padamu.

On this day that celebrates extraordinary women, I want you to know:
you are the most extraordinary person in my world.

terima kasih senantisa memberikan banyak kesempatan untuk aku dan memaafkan semua kesalahan aku, terima kasih sudah menjadi dirimu yang luar biasa, yang selalu membuat aku merasa dicintai dan dihargai setiap hari.

Thank you for every laugh, every late-night conversation, every quiet moment we've shared.
I love you more than words can hold — but today, I try anyway.

im here for u always, in every way. remember ? aku disini menemani kamu di setiap kondisi dan langkah mu karena kamu adalah segalanya untuk aku, dan aku ingin terus membuat kenangan indah bersama kamu.

Happy Women's Day, my love. 🌸`;

/**
 * TIMELINE ITEMS
 * Add your own milestones here.
 * Each item: { date, title, description, emoji }
 */
const TIMELINE_ITEMS = [
  {
    date: 'The very beginning',
    title: 'We met',
    description: 'A chance encounter that changed everything. I still smile when I think about it.',
    emoji: '✨',
  },
  {
    date: 'Our first date',
    title: 'An evening I\'ll never forget',
    description: 'Nervous laughs, warm conversations, and the feeling that this was something special.',
    emoji: '🕯️',
  },
  {
    date: 'A quiet milestone',
    title: 'First "I love you"',
    description: 'Three words that felt like they had always been waiting to be said.',
    emoji: '💬',
  },
  {
    date: 'A rainy afternoon',
    title: 'Our first trip together',
    description: 'Getting lost in new streets, laughing at wrong turns — perfect in every way.',
    emoji: '🗺️',
  },
  {
    date: 'Today',
    title: 'Still us',
    description: 'Every day that passes, I fall a little more in love with who you are.',
    emoji: '❤️',
  },
];

/**
 * LOVE QUIZ QUESTIONS
 * Customise these with questions about your relationship.
 * Mark `correct: true` on the right answer.
 * `sweetMessage` is shown at the end.
 */
const QUIZ_QUESTIONS = [
  {
    question: 'kemana first date kita sayang?',
    options: [
      { text: 'mixue',    correct: true  },
      { text: 'blok m',    correct: false },
      { text: 'GBK', correct: false },
      { text: 'Bassura',      correct: false },
    ],
  },
  {
    question: 'apa yang aku suka dari annde ?',
    options: [
      { text: 'tawa mu',      correct: false  },
      { text: 'senyuman mu',    correct: false },
      { text: 'kebaikan mu',  correct: false },
      { text: 'semua yang aku sebutkan',correct: true },
    ],
  },
  {
    question: 'Which word best describes our relationship?',
    options: [
      { text: 'Adventurous',  correct: false },
      { text: 'Comfortable',  correct: false },
      { text: 'Magical',      correct: true  },
      { text: 'Peaceful',     correct: false },
    ],
  },
  {
    question: 'What do I always say when I miss you?',
    options: [
      { text: 'I\'ll call you later', correct: false },
      { text: 'Can we video call?',   correct: false },
      { text: 'I\'m on my way',       correct: true  },
      { text: 'Send me a photo',      correct: false },
    ],
  },
  {
    question: 'How many times a day do I think about you?',
    options: [
      { text: 'A few times',          correct: false },
      { text: 'Quite often',          correct: false },
      { text: 'Too many to count',    correct: true  },
      { text: 'Only when I see you',  correct: false },
    ],
  },
];

/**
 * QUIZ RESULT MESSAGES (based on score out of 5)
 */
const QUIZ_RESULTS = [
  { minScore: 5, emoji: '🏆', title: 'Perfect Score!',      msg: 'You know us so well — just like you know my heart.' },
  { minScore: 3, emoji: '💕', title: 'Almost Perfect!',     msg: 'You know me so well — just a little more and it\'s a perfect score!' },
  { minScore: 1, emoji: '😊', title: 'Good try!',           msg: 'Doesn\'t matter — I still love you unconditionally.' },
  { minScore: 0, emoji: '🤗', title: 'No worries at all!',  msg: 'Scores don\'t matter. You have all of me already.' },
];

/**
 * FINAL SURPRISE MESSAGE
 */
const FINAL_MESSAGE_TEXT =
  'I love you — not just today, not just on special occasions, but every single day. ' +
  'barang kali kamu hidup bukan untuk menjemput doamu, melainkan kamu adalah bentuk dari doa orang lain' +
  ' Happy Women\'s Day, my love. 💕';

/* ================================================================
   UTILITIES
   ================================================================ */

/** Returns a random number between min and max */
function rand(min, max) { return Math.random() * (max - min) + min; }

/** Adds/removes classes cleanly */
function show(el) { el.classList.remove('hidden'); }
function hide(el) { el.classList.add('hidden'); }

/* ================================================================
   1. FLOATING HEARTS BACKGROUND
   ================================================================ */
(function initFloatingHearts() {
  const container = document.getElementById('hearts-container');
  const HEART_CHARS = ['❤️', '🤍', '💕', '💗', '💓', '🌸'];
  const COUNT = 18;

  for (let i = 0; i < COUNT; i++) {
    const el = document.createElement('span');
    el.className = 'floating-heart';
    el.textContent = HEART_CHARS[Math.floor(Math.random() * HEART_CHARS.length)];

    // Random horizontal position, size, speed, delay
    el.style.left            = rand(0, 100) + 'vw';
    el.style.fontSize         = rand(0.9, 2.2) + 'rem';
    el.style.animationDuration = rand(9, 20) + 's';
    el.style.animationDelay   = '-' + rand(0, 18) + 's';
    el.style.opacity          = '0';

    container.appendChild(el);
  }
})();

/* ================================================================
   2. WELCOME SCREEN
   ================================================================ */
(function initWelcome() {
  const welcomeScreen = document.getElementById('welcome-screen');
  const mainContent   = document.getElementById('main-content');
  const btn           = document.getElementById('open-surprise-btn');

  btn.addEventListener('click', function () {
    // Fade out welcome, reveal main
    welcomeScreen.classList.add('fade-out');
    show(mainContent);

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // After transition, remove from layout so it doesn't block scroll
    setTimeout(function () {
      welcomeScreen.style.display = 'none';
    }, 900);

    // Try autoplaying music
    const audio = document.getElementById('bg-audio');
    if (audio && audio.src) {
      audio.volume = 0.35;
      audio.play().catch(function () {
        // Browsers block autoplay — user can press play manually
        console.info('Autoplay blocked. User can press play manually.');
      });
    }

    // Trigger letter typing when scrolled (or after delay)
    triggerLetterTyping();
  });
})();

/* ================================================================
   3. NAV TOGGLE (mobile)
   ================================================================ */
(function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const links  = document.getElementById('nav-links');

  toggle.addEventListener('click', function () {
    links.classList.toggle('open');
  });

  // Close menu when a link is clicked
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
    });
  });
})();

/* ================================================================
   4. MUSIC PLAYER
   ================================================================ */
(function initMusicPlayer() {
  const audio       = document.getElementById('bg-audio');
  const playBtn     = document.getElementById('play-pause-btn');
  const progressBg  = document.getElementById('progress-bar-bg');
  const progressFill= document.getElementById('progress-bar-fill');
  const currentTime = document.getElementById('current-time');
  const totalTime   = document.getElementById('total-time');
  const artInner    = document.querySelector('.music-art-inner');
  const artRing     = document.querySelector('.music-art-ring');

  if (!audio) return;

  /** Format seconds → M:SS */
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function setPlayingState(playing) {
    playBtn.textContent = playing ? '⏸' : '▶';
    if (playing) {
      artInner.classList.add('spinning');
      artRing.classList.add('spinning');
    } else {
      artInner.classList.remove('spinning');
      artRing.classList.remove('spinning');
    }
  }

  // Play / Pause toggle
  playBtn.addEventListener('click', function () {
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
  });

  audio.addEventListener('play',  function () { setPlayingState(true);  });
  audio.addEventListener('pause', function () { setPlayingState(false); });

  // Update progress bar and time labels
  audio.addEventListener('timeupdate', function () {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = pct + '%';
    currentTime.textContent  = formatTime(audio.currentTime);
  });

  audio.addEventListener('loadedmetadata', function () {
    totalTime.textContent = formatTime(audio.duration);
  });

  // Seek by clicking on progress bar
  progressBg.addEventListener('click', function (e) {
    const rect = progressBg.getBoundingClientRect();
    const pct  = (e.clientX - rect.left) / rect.width;
    audio.currentTime = pct * audio.duration;
  });
})();

/* ================================================================
   5. PHOTO GALLERY + MODAL
   ================================================================ */
(function initGallery() {
  const grid    = document.getElementById('gallery-grid');
  const modal   = document.getElementById('photo-modal');
  const overlay = document.getElementById('modal-overlay');
  const modalImg = document.getElementById('modal-img');
  const modalCap = document.getElementById('modal-caption');
  const closeBtn = document.getElementById('modal-close');

  // Build gallery from GALLERY_ITEMS config
  GALLERY_ITEMS.forEach(function (item, index) {
    const card = document.createElement('div');
    card.className = 'gallery-item';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', 'View photo: ' + item.caption);

    // If item has a real src, use an img; otherwise show emoji placeholder
    if (item.src) {
      card.innerHTML =
        '<img src="' + item.src + '" alt="' + item.caption + '" loading="lazy" />' +
        '<p class="gallery-caption">' + item.caption + '</p>';
    } else {
      card.innerHTML =
        '<div class="gallery-placeholder">' + item.emoji + '</div>' +
        '<p class="gallery-caption">' + item.caption + '</p>';
    }

    // Click: open modal
    card.addEventListener('click',   function () { openModal(item, index); });
    card.addEventListener('keydown',  function (e) {
      if (e.key === 'Enter' || e.key === ' ') openModal(item, index);
    });

    grid.appendChild(card);
  });

  function openModal(item, index) {
    if (item.src) {
      modalImg.src = item.src;
      modalImg.alt = item.caption;
      modalImg.style.display = 'block';
    } else {
      // No real image — show emoji large
      modalImg.src = '';
      modalImg.style.display = 'none';
      // Replace modal body with emoji
    }
    modalCap.textContent = item.caption;
    show(modal);
    show(overlay);
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    hide(modal);
    hide(overlay);
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click',   closeModal);
  overlay.addEventListener( 'click',   closeModal);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });
})();

/* ================================================================
   6. LOVE LETTER — TYPING ANIMATION
   ================================================================ */
let letterTriggered = false;

function triggerLetterTyping() {
  if (letterTriggered) return;
  letterTriggered = true;

  const body = document.getElementById('letter-body');
  if (!body) return;

  let i = 0;
  const text = LOVE_LETTER_TEXT;
  const speed = 30; // ms per character

  function type() {
    if (i < text.length) {
      body.textContent += text[i];
      i++;
      setTimeout(type, speed);
    } else {
      // Remove blinking cursor after typing
      body.classList.add('done');
    }
  }

  // Start after a small delay for a natural feel
  setTimeout(type, 600);
}

// Also trigger when the letter section scrolls into view
(function initLetterObserver() {
  const section = document.getElementById('letter-section');
  if (!section || !('IntersectionObserver' in window)) return;

  const obs = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      triggerLetterTyping();
      obs.disconnect();
    }
  }, { threshold: 0.3 });

  obs.observe(section);
})();

/* ================================================================
   7. MEMORY TIMELINE
   ================================================================ */
(function initTimeline() {
  const container = document.getElementById('timeline');
  if (!container) return;

  TIMELINE_ITEMS.forEach(function (item) {
    const div = document.createElement('div');
    div.className = 'timeline-item';
    div.innerHTML =
      '<div class="timeline-dot"></div>' +
      '<div class="timeline-content">' +
        '<p class="timeline-date">' + item.date + '</p>' +
        '<h3 class="timeline-title">' + item.emoji + ' ' + item.title + '</h3>' +
        '<p class="timeline-desc">' + item.description + '</p>' +
      '</div>';
    container.appendChild(div);
  });
})();

/* ================================================================
   8. GAME: HEART CATCH
   ================================================================ */
(function initHeartCatch() {
  const canvas    = document.getElementById('heart-catch-canvas');
  const overlay   = document.getElementById('hc-overlay');
  const startBtn  = document.getElementById('hc-start');
  const scoreEl   = document.getElementById('hc-score');
  const timerEl   = document.getElementById('hc-timer');

  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  // Canvas sizing
  const W = 480, H = 380;
  canvas.width  = W;
  canvas.height = H;

  // Game state
  let score, timeLeft, running, animFrameId, countdownId;
  let basket = { x: W / 2, width: 90, height: 24, speed: 12 };
  let hearts = [];
  let keys   = {};
  let touchDir = 0; // -1 left, 0 none, 1 right

  const HEART_EMOJIS = ['❤️', '💕', '💗', '💓'];

  function resetGame() {
    score    = 0;
    timeLeft = 30;
    running  = false;
    hearts   = [];
    basket.x = W / 2 - basket.width / 2;
    scoreEl.textContent = 0;
    timerEl.textContent = 30;
  }

  function spawnHeart() {
    hearts.push({
      x:     rand(20, W - 30),
      y:     -30,
      speed: rand(2.5, 5.5),
      emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
      size:  rand(20, 34),
    });
  }

  function update() {
    // Move basket
    if (keys['ArrowLeft']  || touchDir === -1) basket.x = Math.max(0, basket.x - basket.speed);
    if (keys['ArrowRight'] || touchDir ===  1) basket.x = Math.min(W - basket.width, basket.x + basket.speed);

    // Spawn hearts
    if (Math.random() < 0.04) spawnHeart();

    // Move hearts & check catch
    hearts = hearts.filter(function (h) {
      h.y += h.speed;

      // Check if heart is caught by basket
      const caught =
        h.y + h.size > H - 40 &&
        h.y < H - 10 &&
        h.x + h.size > basket.x &&
        h.x < basket.x + basket.width;

      if (caught) {
        score++;
        scoreEl.textContent = score;
        return false; // remove heart
      }

      return h.y < H + 40; // keep if still on screen
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Draw basket
    ctx.fillStyle = '#e8829a';
    ctx.beginPath();
    ctx.roundRect
      ? ctx.roundRect(basket.x, H - 36, basket.width, 28, 8)
      : ctx.rect(basket.x, H - 36, basket.width, 28);
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.font = 'bold 13px Lato, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🧺', basket.x + basket.width / 2, H - 17);

    // Draw falling hearts
    hearts.forEach(function (h) {
      ctx.font = h.size + 'px serif';
      ctx.fillText(h.emoji, h.x, h.y + h.size);
    });
  }

  function loop() {
    if (!running) return;
    update();
    draw();
    animFrameId = requestAnimationFrame(loop);
  }

  function startGame() {
    resetGame();
    running = true;
    hide(overlay);

    loop();

    // Countdown
    countdownId = setInterval(function () {
      timeLeft--;
      timerEl.textContent = timeLeft;
      if (timeLeft <= 0) endGame();
    }, 1000);
  }

  function endGame() {
    running = false;
    clearInterval(countdownId);
    cancelAnimationFrame(animFrameId);

    // Show result in overlay
    overlay.innerHTML =
      '<h3>Time\'s Up! ⏰</h3>' +
      '<p>You caught <strong>' + score + '</strong> heart' + (score !== 1 ? 's' : '') + '!</p>' +
      '<p style="color:var(--text-light);font-style:italic;font-size:0.9rem">' +
        (score >= 20 ? 'Amazing! You catch hearts like you caught mine 💕' :
         score >= 10 ? 'Great job! Keep catching those hearts 💗' :
                       'Practice makes perfect — just like love 💖') +
      '</p>' +
      '<button class="btn-primary" id="hc-restart">Play Again</button>';
    show(overlay);
    document.getElementById('hc-restart').addEventListener('click', startGame);
  }

  startBtn.addEventListener('click', startGame);

  // Keyboard controls
  document.addEventListener('keydown', function (e) { keys[e.key] = true; });
  document.addEventListener('keyup',   function (e) { keys[e.key] = false; });

  // Touch controls (tap left half = move left, right half = move right)
  canvas.addEventListener('touchstart', function (e) {
    e.preventDefault();
    const touch = e.touches[0];
    const rect  = canvas.getBoundingClientRect();
    const x     = touch.clientX - rect.left;
    touchDir = x < rect.width / 2 ? -1 : 1;
  }, { passive: false });

  canvas.addEventListener('touchend', function () { touchDir = 0; });

  resetGame();
})();

/* ================================================================
   9. GAME: LOVE QUIZ
   ================================================================ */
(function initLoveQuiz() {
  const startScreen  = document.getElementById('quiz-start-screen');
  const playScreen   = document.getElementById('quiz-play-screen');
  const resultScreen = document.getElementById('quiz-result-screen');
  const startBtn     = document.getElementById('quiz-start-btn');
  const restartBtn   = document.getElementById('quiz-restart');
  const progressEl   = document.getElementById('quiz-progress');
  const questionEl   = document.getElementById('quiz-question');
  const optionsEl    = document.getElementById('quiz-options');
  const resultEmoji  = document.getElementById('quiz-result-emoji');
  const resultTitle  = document.getElementById('quiz-result-title');
  const resultMsg    = document.getElementById('quiz-result-msg');
  const scoreText    = document.getElementById('quiz-score-text');

  if (!startBtn) return;

  let currentQ = 0;
  let score    = 0;

  function showQuestion() {
    const q = QUIZ_QUESTIONS[currentQ];
    progressEl.textContent = 'Question ' + (currentQ + 1) + ' / ' + QUIZ_QUESTIONS.length;
    questionEl.textContent = q.question;
    optionsEl.innerHTML = '';

    q.options.forEach(function (opt) {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.textContent = opt.text;
      btn.addEventListener('click', function () { handleAnswer(opt.correct, q); });
      optionsEl.appendChild(btn);
    });
  }

  function handleAnswer(isCorrect, question) {
    // Disable all buttons
    optionsEl.querySelectorAll('.quiz-opt').forEach(function (btn) {
      btn.disabled = true;
      // Reveal correct answer
      const optDef = question.options.find(function (o) { return o.text === btn.textContent; });
      if (optDef && optDef.correct) btn.classList.add('reveal');
      if (btn.textContent === question.options.find(function (o) { return !o.correct && btn.textContent === o.text; })?.text && !optDef?.correct) {
        // wrong button styling handled below
      }
    });

    // Style clicked button
    const allBtns = optionsEl.querySelectorAll('.quiz-opt');
    allBtns.forEach(function (btn) {
      const optDef = question.options.find(function (o) { return o.text === btn.textContent; });
      if (optDef) {
        if (optDef.correct) {
          btn.classList.add('correct');
          btn.classList.remove('reveal');
        }
      }
    });

    if (isCorrect) score++;

    // Next question after short pause
    setTimeout(function () {
      currentQ++;
      if (currentQ < QUIZ_QUESTIONS.length) {
        showQuestion();
      } else {
        showResult();
      }
    }, 900);
  }

  function showResult() {
    hide(playScreen);
    show(resultScreen);

    const result = QUIZ_RESULTS.find(function (r) { return score >= r.minScore; });
    resultEmoji.textContent = result.emoji;
    resultTitle.textContent = result.title;
    resultMsg.textContent   = result.msg;
    scoreText.textContent   = 'Score: ' + score + ' / ' + QUIZ_QUESTIONS.length;
  }

  function startQuiz() {
    currentQ = 0;
    score    = 0;
    hide(startScreen);
    hide(resultScreen);
    show(playScreen);
    showQuestion();
  }

  startBtn.addEventListener(  'click', startQuiz);
  restartBtn.addEventListener('click', startQuiz);
})();

/* ================================================================
   10. GAME: MEMORY PUZZLE (3×3 sliding tile)
   ================================================================ */
(function initMemoryPuzzle() {
  const startScreen = document.getElementById('puzzle-start-screen');
  const playScreen  = document.getElementById('puzzle-play-screen');
  const winScreen   = document.getElementById('puzzle-win-screen');
  const startBtn    = document.getElementById('puzzle-start-btn');
  const resetBtn    = document.getElementById('puzzle-reset');
  const playAgain   = document.getElementById('puzzle-play-again');
  const grid        = document.getElementById('puzzle-grid');
  const moveCount   = document.getElementById('puzzle-move-count');

  if (!startBtn) return;

  const SIZE  = 3; // 3×3 grid
  const TOTAL = SIZE * SIZE; // 9 tiles (0 = empty)

  // Emoji content for tiles — replace with image slices if desired
  const TILE_EMOJIS = ['🌸', '💕', '🌹', '💗', '✨', '🌺', '💖', '🌷'];

  let tiles  = []; // current order
  let moves  = 0;

  /** Returns solved state [1, 2, 3, 4, 5, 6, 7, 8, 0] */
  function solvedState() {
    const arr = [];
    for (let i = 1; i < TOTAL; i++) arr.push(i);
    arr.push(0); // empty last
    return arr;
  }

  /** Fisher-Yates shuffle, ensuring puzzle is solvable */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    // Ensure solvability (inversion count parity fix)
    if (!isSolvable(a)) {
      // Swap first two non-zero tiles to fix parity
      const idx1 = a.findIndex(function (v) { return v !== 0; });
      const idx2 = a.findIndex(function (v, i) { return v !== 0 && i > idx1; });
      [a[idx1], a[idx2]] = [a[idx2], a[idx1]];
    }
    return a;
  }

  function isSolvable(arr) {
    let inversions = 0;
    const flat = arr.filter(function (v) { return v !== 0; });
    for (let i = 0; i < flat.length; i++) {
      for (let j = i + 1; j < flat.length; j++) {
        if (flat[i] > flat[j]) inversions++;
      }
    }
    return inversions % 2 === 0;
  }

  function isSolved() {
    const goal = solvedState();
    return tiles.every(function (v, i) { return v === goal[i]; });
  }

  function renderGrid() {
    grid.innerHTML = '';
    tiles.forEach(function (value, index) {
      const tile = document.createElement('div');
      tile.className = 'puzzle-tile' + (value === 0 ? ' empty' : '');

      if (value !== 0) {
        tile.textContent = TILE_EMOJIS[value - 1];
        tile.addEventListener('click', function () { handleTileClick(index); });
      }

      grid.appendChild(tile);
    });
  }

  function handleTileClick(index) {
    const emptyIndex = tiles.indexOf(0);
    const row = Math.floor(index / SIZE);
    const col = index % SIZE;
    const emptyRow = Math.floor(emptyIndex / SIZE);
    const emptyCol = emptyIndex % SIZE;

    // Only allow move if adjacent (not diagonal)
    const adjacent =
      (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
      (Math.abs(col - emptyCol) === 1 && row === emptyRow);

    if (!adjacent) return;

    // Swap tile with empty
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    moves++;
    moveCount.textContent = moves;
    renderGrid();

    if (isSolved()) {
      setTimeout(function () {
        hide(playScreen);
        show(winScreen);
      }, 400);
    }
  }

  function startPuzzle() {
    tiles = shuffle(solvedState());
    moves = 0;
    moveCount.textContent = 0;
    hide(startScreen);
    hide(winScreen);
    show(playScreen);
    renderGrid();
  }

  startBtn.addEventListener( 'click', startPuzzle);
  resetBtn.addEventListener( 'click', startPuzzle);
  playAgain.addEventListener('click', startPuzzle);
})();

/* ================================================================
   GAME TABS — switch between the three games
   ================================================================ */
(function initGameTabs() {
  const tabs   = document.querySelectorAll('.game-tab');
  const panels = document.querySelectorAll('.game-panel');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const target = tab.dataset.game;

      // Update tabs
      tabs.forEach(function (t)   { t.classList.remove('active'); });
      tab.classList.add('active');

      // Update panels
      panels.forEach(function (p) { p.classList.remove('active'); });
      document.getElementById('game-' + target).classList.add('active');
    });
  });
})();

/* ================================================================
   11. FINAL SURPRISE + CONFETTI
   ================================================================ */
(function initFinalSurprise() {
  const finalBtn     = document.getElementById('final-btn');
  const finalMessage = document.getElementById('final-message');
  const finalText    = document.getElementById('final-text');
  const confettiCanvas = document.getElementById('confetti-canvas');

  if (!finalBtn) return;

  finalBtn.addEventListener('click', function () {
    // Show message
    show(finalMessage);
    finalText.textContent = FINAL_MESSAGE_TEXT;

    // Boost music volume slightly
    const audio = document.getElementById('bg-audio');
    if (audio && !audio.paused) {
      audio.volume = Math.min(1, audio.volume + 0.25);
    }

    // Fire confetti
    launchConfetti(confettiCanvas);
  });
})();

/* ---- CONFETTI ENGINE ---- */
function launchConfetti(canvas) {
  if (!canvas) return;

  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.pointerEvents = 'none';

  const ctx   = canvas.getContext('2d');
  const COUNT = 180;
  const COLORS = ['#f7c5d0', '#e8829a', '#d4b8e0', '#9b72b0', '#ffffff', '#ffd6e7', '#c8f7c5'];

  const pieces = Array.from({ length: COUNT }, function () {
    return {
      x:       rand(0, canvas.width),
      y:       rand(-canvas.height, 0),
      w:       rand(7, 16),
      h:       rand(4, 10),
      color:   COLORS[Math.floor(Math.random() * COLORS.length)],
      angle:   rand(0, Math.PI * 2),
      spin:    rand(-0.12, 0.12),
      speedY:  rand(2.5, 6),
      speedX:  rand(-1.5, 1.5),
      opacity: rand(0.7, 1),
    };
  });

  let frame;
  const startTime = Date.now();
  const DURATION  = 5000; // ms

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach(function (p) {
      p.y     += p.speedY;
      p.x     += p.speedX;
      p.angle += p.spin;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle   = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (Date.now() - startTime < DURATION) {
      frame = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  draw();
}

/* ================================================================
   12. SCROLL REVEAL — fade in sections as they enter the viewport
   ================================================================ */
(function initScrollReveal() {
  if (!('IntersectionObserver' in window)) return;

  // Apply initial hidden state via inline style, then reveal
  const targets = document.querySelectorAll(
    '.timeline-item, .gallery-item, .music-player, .letter-card'
  );

  targets.forEach(function (el) {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(function (el) { obs.observe(el); });
})();
