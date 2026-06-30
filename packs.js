/** Sample pack data for clickable prototype */
const PACKS = {
  max: {
    id: 'max',
    headerTitle: 'Reaction Pack',
    summaryTitle: 'Max · Cartoon reaction pack',
    assetName: 'Max',
    assetPhoto: 'images/assets/max-primary.jpg',
    assetType: 'Pet',
    referencePhotos: 3,
    packCount: 1,
    emoji: '🐕',
    packName: 'Max Reactions',
    shortName: 'max_reactions_by_user',
    style: 'Cartoon',
    status: 'Draft',
    statusDetail: '5 stickers · Draft · Not published',
    homeSubtitle: '5 stickers · Created yesterday',
    badge: 'Draft',
    badgeClass: 'mvp',
    folder: 'max',
    stickers: {
      laughing: {
        title: 'Laughing',
        prompt: 'Max the dog laughing hard, cartoon style, transparent background, sticker format'
      },
      crying: {
        title: 'Crying',
        prompt: 'Max the dog crying with big tears, cartoon style, transparent background, sticker format'
      },
      celebrate: {
        title: 'Celebrating',
        prompt: 'Max the dog celebrating with confetti and party hat, cartoon style, transparent background, sticker format'
      },
      thanks: {
        title: 'Thanks',
        prompt: 'Max the dog giving thumbs up thank you gesture, cartoon style, transparent background, sticker format'
      },
      morning: {
        title: 'Good morning',
        prompt: 'Max the dog waving good morning with sun and coffee, cartoon style, transparent background, sticker format'
      }
    }
  },
  sarah: {
    id: 'sarah',
    headerTitle: 'Anime Pack',
    summaryTitle: 'Sarah · Anime reaction pack',
    assetName: 'Sarah',
    assetPhoto: 'images/assets/sarah-primary.jpg',
    assetType: 'Person',
    referencePhotos: 2,
    packCount: 1,
    emoji: '👩',
    packName: 'Sarah Reactions',
    shortName: 'sarah_reactions_by_user',
    style: 'Anime',
    status: 'Published',
    statusDetail: '5 stickers · Published · Live in Telegram',
    homeSubtitle: '5 stickers · Published 3 days ago',
    badge: 'Live',
    badgeClass: 'mvp',
    folder: 'sarah',
    stickers: {
      laughing: {
        title: 'Laughing',
        prompt: 'Sarah laughing hard, anime style, transparent background, sticker format'
      },
      crying: {
        title: 'Crying',
        prompt: 'Sarah crying with tears, anime style, transparent background, sticker format'
      },
      celebrate: {
        title: 'Celebrating',
        prompt: 'Sarah celebrating with confetti, anime style, transparent background, sticker format'
      },
      thanks: {
        title: 'Thanks',
        prompt: 'Sarah giving thumbs up thank you, anime style, transparent background, sticker format'
      },
      morning: {
        title: 'Good morning',
        prompt: 'Sarah waving good morning with sun and coffee, anime style, transparent background, sticker format'
      }
    }
  }
};

function getPackId() {
  const id = new URLSearchParams(window.location.search).get('pack') || 'max';
  return PACKS[id] ? id : 'max';
}

function getPack(id) {
  return PACKS[id || getPackId()] || PACKS.max;
}

function stickerImagePath(pack, stickerId) {
  return `images/stickers/${pack.folder}/${stickerId}.png`;
}

function stickerIds(pack) {
  return Object.keys(pack.stickers);
}

function packPreviewUrl(packId) {
  return `preview.html?pack=${packId}`;
}

function stickerDetailUrl(packId, stickerId) {
  return `sticker-detail.html?pack=${packId}&sticker=${stickerId}`;
}

function publishUrl(packId) {
  return `publish.html?pack=${packId}`;
}
