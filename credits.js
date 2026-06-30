/** Telegram Stars pricing & balance (prototype demo) */
const STAR_PRICING = {
  static: 5,
  animated: 15
};

const USER_STARS = 120;

function starCost(stickerCount, format) {
  const unit = STAR_PRICING[format] || STAR_PRICING.static;
  return stickerCount * unit;
}

function formatStars(amount) {
  return `${amount} ⭐`;
}

function canAfford(stickerCount, format) {
  return USER_STARS >= starCost(stickerCount, format);
}

function saveGenerationPrefs({ stickerCount, format }) {
  sessionStorage.setItem(
    'generationPrefs',
    JSON.stringify({ stickerCount, format, cost: starCost(stickerCount, format) })
  );
}

function loadGenerationPrefs() {
  try {
    return JSON.parse(sessionStorage.getItem('generationPrefs') || '{}');
  } catch {
    return {};
  }
}

function formatLabel(format) {
  return format === 'animated' ? 'Animated' : 'Static';
}
