// ============================================
// Kavinesh Paint Shop - New Year 2027 App
// ============================================

const SHOP_CONFIG = {
  nameEn: 'Kavinesh Paint Shop',
  nameTa: 'கவினேஷ் பெயிண்ட் ஷாப்',
  branch1: 'Gandhi Nagar, Aruppukottai — 95971 18151',
  branch2: 'Palavanatham — 96775 18434'
};

const TRANSLATIONS = {
  en: {
    replay: 'Replay Paint',
    introTitle: 'A Colorful Surprise Awaits!',
    introSub: 'Tap the 2027 Paint Can below to pour fresh colors & unlock your New Year gift.',
    openBtn: 'Pour Paint & Enter',
    tapHint: 'Tap to experience the paint fall',
    tagline: "New Year... New Colours... New Opportunities... Let's Paint a Happier Tomorrow!",
    swatchTitle: '🎨 Pick Your 2027 Lucky Shade',
    swatchSub: 'Tap a color to splash & preview the mood',
    offerTitle: 'New Year Special Offer',
    offerSub: 'Valid at Kavinesh Paint Shop',
    activePass: '● ACTIVE',
    billingRule: '<strong>⚠️ Important Rule:</strong> Show this screen at the counter <strong>BEFORE billing</strong> to claim your 5% discount. Once the bill is completed, the discount cannot be applied.',
    shopDetailsTitle: '🏪 Our Branches & Contact',
    shopMotto: 'Expert Guidance ★ Trusted Service ★ Best Prices',
    callAruppukottai: 'Call Aruppukottai',
    callPalavanatham: 'Call Palavanatham',
    shareTitle: '📲 Share with Friends & Family',
    shareSub: 'Send this New Year 2027 pass on WhatsApp so they can also enjoy 5% OFF!',
    shareWaBtn: 'Share on WhatsApp',
    copyBtn: 'Copy Link',
    copiedToast: 'Link copied! Share it anywhere 🎉'
  },
  ta: {
    replay: 'மீண்டும் பார்க்க',
    introTitle: 'வண்ணமயமான புத்தாண்டு பரிசு!',
    introSub: 'புத்தாண்டு 2027 வண்ணங்களைத் திறக்க கீழே உள்ள பெயிண்ட் கேனைத் தட்டவும்.',
    openBtn: 'பெயிண்ட் திறக்கவும்',
    tapHint: 'தட்டி உள்ளே செல்லுங்கள்',
    tagline: '2027-ல் உங்கள் இல்லத்தை வண்ணமயமாக்க கவினேஷ் பெயிண்ட் ஷாப்பின் இனிய புத்தாண்டு வாழ்த்துக்கள்!',
    swatchTitle: '🎨 உங்கள் 2027 அதிர்ஷ்ட வண்ணம்',
    swatchSub: 'ஒரு வண்ணத்தைத் தட்டி பெயிண்ட் தெறிப்பைப் பாருங்கள்',
    offerTitle: 'புத்தாண்டு சிறப்புத் தள்ளுபடி',
    offerSub: 'கவினேஷ் பெயிண்ட் ஷாப்பில் செல்லுபடியாகும்',
    activePass: '● செல்லுபடியாகும்',
    billingRule: '<strong>⚠️ முக்கிய அறிவிப்பு:</strong> பில் போடுவதற்கு <strong>முன்</strong> இதை கடையில் காட்டினால் மட்டுமே <strong>5% தள்ளுபடி</strong> கிடைக்கும். பில் போட்டு முடித்த பிறகு தள்ளுபடி வழங்கப்படாது.',
    shopDetailsTitle: '🏪 எங்கள் கிளைகள் & தொடர்பு',
    shopMotto: 'சிறந்த வழிகாட்டுதல் ★ நம்பகமான சேவை ★ சிறந்த விலை',
    callAruppukottai: 'அருப்புக்கோட்டை',
    callPalavanatham: 'பலவநத்தம்',
    shareTitle: '📲 நண்பர்கள் & குடும்பத்துடன் பகிரவும்',
    shareSub: 'வாட்ஸ்அப்பில் ஷேர் செய்து அவர்களும் 5% தள்ளுபடி பெற உதவுங்கள்!',
    shareWaBtn: 'வாட்ஸ்அப்பில் பகிரவும்',
    copyBtn: 'லிங்க் காப்பி',
    copiedToast: 'லிங்க் காப்பி செய்யப்பட்டது! 🎉'
  }
};

let currentLang = 'en';
let isAnimatingPaint = false;

const introGate = document.getElementById('introGate');
const paintCanTrigger = document.getElementById('paintCanTrigger');
const openBtn = document.getElementById('openBtn');
const mainContent = document.getElementById('mainContent');
const stickyWaBar = document.getElementById('stickyWaBar');
const replayBtn = document.getElementById('replayBtn');
const langToggle = document.getElementById('langToggle');
const canvas = document.getElementById('paintFallCanvas');
const ctx = canvas.getContext('2d');
const toastEl = document.getElementById('toast');

// Generate / Persist unique customer pass code
function initPassCode() {
  const key = 'kps_ny2027_pass';
  let code = localStorage.getItem(key);
  if (!code) {
    const rand = Math.floor(1000 + Math.random() * 9000);
    code = `KPS-2027-${rand}`;
    localStorage.setItem(key, code);
  }
  document.getElementById('passCode').textContent = code;
  return code;
}

const userPassCode = initPassCode();

// Language Switcher
function applyLanguage(lang) {
  currentLang = lang;
  const dict = TRANSLATIONS[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  document.getElementById('langLabel').textContent = lang === 'en' ? 'தமிழ்' : 'English';
}

langToggle.addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'ta' : 'en');
});

// ============================================
// UNIQUE LIQUID PAINT FALL ANIMATION (CANVAS)
// ============================================
const PAINT_PALETTE = [
  '#f59e0b', // Gold
  '#ec4899', // Magenta
  '#06b6d4', // Peacock Cyan
  '#8b5cf6', // Royal Violet
  '#10b981', // Emerald
  '#ef4444'  // Coral Red
];

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function runPaintFallAnimation(onRevealBanner) {
  if (isAnimatingPaint) return;
  isAnimatingPaint = true;
  resizeCanvas();
  canvas.classList.add('active');

  const W = window.innerWidth;
  const H = window.innerHeight;
  const streamCount = Math.max(14, Math.floor(W / 26));
  const streamWidth = W / streamCount + 4;

  const streams = Array.from({ length: streamCount }, (_, i) => ({
    x: i * (W / streamCount),
    width: streamWidth + Math.random() * 10,
    y: -Math.random() * 160 - 40,
    speed: 10 + Math.random() * 11,
    color: PAINT_PALETTE[i % PAINT_PALETTE.length]
  }));

  const droplets = [];
  let phase = 'pouring';
  let clearAlpha = 1;
  let bannerRevealed = false;
  let frameCount = 0;

  function spawnDroplet(x, y, color) {
    droplets.push({
      x: x + (Math.random() - 0.5) * 20,
      y,
      vx: (Math.random() - 0.5) * 5,
      vy: 3 + Math.random() * 6,
      r: 3 + Math.random() * 6,
      color,
      life: 1
    });
  }

  function frame() {
    frameCount++;
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = clearAlpha;

    let allReachedBottom = true;

    streams.forEach((s) => {
      if (phase === 'pouring') {
        s.y += s.speed;
        s.speed *= 1.015;
        if (s.y < H + 80) {
          allReachedBottom = false;
        }
        if (Math.random() < 0.28 && s.y > 0 && s.y < H) {
          spawnDroplet(s.x + s.width / 2, s.y, s.color);
        }
      }

      const tipY = Math.min(s.y, H + 100);
      const radius = s.width / 2;

      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.moveTo(s.x, -20);
      ctx.lineTo(s.x + s.width, -20);
      ctx.lineTo(s.x + s.width, tipY - radius);
      ctx.arc(s.x + radius, tipY - radius, radius, 0, Math.PI, false);
      ctx.closePath();
      ctx.fill();

      // Glossy highlight on stream
      ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
      ctx.beginPath();
      ctx.roundRect(s.x + s.width * 0.2, 0, s.width * 0.16, Math.max(0, tipY - radius * 1.3), 8);
      ctx.fill();
    });

    for (let i = droplets.length - 1; i >= 0; i--) {
      const d = droplets[i];
      d.x += d.vx;
      d.y += d.vy;
      d.vy += 0.28;
      d.life -= 0.025;
      if (d.life <= 0) {
        droplets.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = clearAlpha * d.life;
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (phase === 'pouring' && (allReachedBottom || frameCount > 68)) {
      phase = 'clearing';
      if (!bannerRevealed) {
        bannerRevealed = true;
        onRevealBanner();
      }
    }

    if (phase === 'clearing') {
      clearAlpha -= 0.045;
      if (clearAlpha <= 0) {
        ctx.clearRect(0, 0, W, H);
        canvas.classList.remove('active');
        isAnimatingPaint = false;
        return;
      }
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

// Mini Paint Splash on Swatch Tap
function triggerColorSplash(color) {
  resizeCanvas();
  canvas.classList.add('active');
  const W = window.innerWidth;
  const H = window.innerHeight;
  const particles = Array.from({ length: 28 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 10;
    return {
      x: W / 2,
      y: H * 0.45,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      r: 5 + Math.random() * 10,
      life: 1
    };
  });

  function step() {
    ctx.clearRect(0, 0, W, H);
    let alive = false;
    particles.forEach((p) => {
      if (p.life <= 0) return;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.life -= 0.035;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    if (alive) {
      requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, W, H);
      canvas.classList.remove('active');
    }
  }
  requestAnimationFrame(step);
}

// Enter Sequence
function enterShopExperience() {
  introGate.classList.add('hidden');
  runPaintFallAnimation(() => {
    mainContent.classList.add('revealed');
    stickyWaBar.classList.add('visible');
    replayBtn.style.display = 'inline-flex';
  });
}

paintCanTrigger.addEventListener('click', enterShopExperience);
openBtn.addEventListener('click', enterShopExperience);
paintCanTrigger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') enterShopExperience();
});

replayBtn.addEventListener('click', () => {
  runPaintFallAnimation(() => {});
});

// Interactive Swatch Picker
const swatchRow = document.getElementById('swatchRow');
const swatchDot = document.getElementById('swatchDot');
const swatchName = document.getElementById('swatchName');

swatchRow.addEventListener('click', (e) => {
  const btn = e.target.closest('.swatch-btn');
  if (!btn) return;
  swatchRow.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');

  const color = btn.dataset.color;
  const name = btn.dataset.name;
  document.documentElement.style.setProperty('--accent', color);
  swatchDot.style.background = color;
  swatchName.textContent = `${name} (${color.toUpperCase()})`;
  triggerColorSplash(color);
});

// ============================================
// WHATSAPP SHARE & COPY LINK
// ============================================
function buildShareMessage() {
  const url = window.location.href;
  return [
    `🎉 *Happy New Year 2027!* 🎨`,
    `*${SHOP_CONFIG.nameEn} (${SHOP_CONFIG.nameTa})*`,
    `🎨 Asian Paints | Dulux | Berger | Birla Opus`,
    ``,
    `✨ *5% New Year Discount Pass:* \`${userPassCode}\``,
    `⚠️ *Note:* Show this pass at the shop *BEFORE billing* to get 5% OFF! (பில் போடுவதற்கு முன் இதை காட்டினால் மட்டுமே 5% தள்ளுபடி!)`,
    ``,
    `📍 ${SHOP_CONFIG.branch1}`,
    `📍 ${SHOP_CONFIG.branch2}`,
    ``,
    `👇 Tap to open the interactive Paint Surprise & Pass:`,
    url
  ].join('\n');
}

function shareOnWhatsApp() {
  const text = encodeURIComponent(buildShareMessage());
  const waUrl = `https://wa.me/?text=${text}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
}

document.getElementById('shareWaCardBtn').addEventListener('click', shareOnWhatsApp);
document.getElementById('stickyWaBtn').addEventListener('click', shareOnWhatsApp);

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2500);
}

document.getElementById('copyLinkBtn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast(TRANSLATIONS[currentLang].copiedToast);
  } catch {
    showToast(window.location.href);
  }
});
