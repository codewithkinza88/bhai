/* ============================================================
   DIGITAL BIRTHDAY MEMORY BOOK FOR BHAI — script.js
   Full-Screen 3D Tome, Locked Forest Emerald & Brass Aesthetic,
   Rich Cute Scrapbook Doodles, Auto Fullscreen & Auto-Play Audio
   ============================================================ */

'use strict';

/* ══════════════════════════════════════════════════════════════
   1. PHOTO CONFIGURATION
   ── Place your pictures in images/ folder:
   ── images/photo1.jpg, images/photo2.jpg, etc.
   ══════════════════════════════════════════════════════════════ */
const PHOTOS = {
  hbd: { src: 'images/happy-birthday.jpg', alt: 'Happy Birthday Bhai illustration' },
  p2:  { src: 'images/photo2.jpg',         alt: 'Birthday celebration illustration' },
  p1:  { src: 'images/photo1.jpg',         alt: 'Favourite brother illustration' },
  p4:  { src: 'images/page4.jpg',          alt: 'Childhood memory picture' },
  p5:  { src: 'images/page5.jpg',          alt: 'Special bond picture' },
  p6:  { src: 'images/page6.jpg',          alt: 'Family bond picture' },
  p7:  { src: 'images/page7.jpg',          alt: 'Ordinary moments picture' },
  p8:  { src: 'images/page8.jpg',          alt: 'Smile and happiness picture' },
  p9:  { src: 'images/page9.jpg',          alt: 'Supportive moments picture' },
  p10: { src: 'images/page10.jpg',         alt: 'Grateful for you picture' },
  p11: { src: 'images/page11.jpg',         alt: 'Little things picture' },
  p12: { src: 'images/page12.jpg',         alt: 'Birthday finale picture' },
};

/* ══════════════════════════════════════════════════════════════
   2. SPREAD DATA — PAGE 1 + NEXT 11 PAGES (12 SPREADS TOTAL)
   ══════════════════════════════════════════════════════════════ */
const SPREADS = [
  /* ── SPREAD 1 ── The Birthday Wish (EXACTLY AS PROVIDED) */
  {
    leftLayout: 'single-elegant',
    photos: [{ key: 'hbd', label: '🎂 Happy Birthday, Bhai ❤️' }],
    rightTitle: `HAPPY BIRTHDAY, BHAI! 🎂❤️`,
    rightBody: `<p>I don't know if I say it enough, but I'm genuinely so glad to have you in my life. Maybe I wasn't there from the very beginning of your story, but I'm really happy that I get to be a part of it now.</p>
<p>Thank you for always being there for me, even at my worst. For understanding me, supporting me, and making so many little moments worth remembering. I might not say it often, but I truly appreciate having you as my brother.</p>
<p>I hope this year brings you everything you've been wishing for. More happiness, more success, more adventures, and lots of reasons to smile. You deserve all the good things coming your way.</p>
<p>And please remember, no matter how old you get, you'll always have a sister cheering for you, annoying you, and wishing the absolute best for you.</p>`,
    rightEnd: `<div class="spread-big" style="font-size:26px; margin-top:10px;">Happy Birthday, Bhai! ❤️</div>
<div class="spread-signature">With lots of love,<br />Your Sister 🌷</div>`,
    isBirthdayReveal: true,
    leftDoodles: ['bunting-banner', 'best-bro-badge', 'party-popper', 'washi-tape-stripes', 'trophy-best-bro', 'party-hat'],
    rightDoodles: ['bunting-banner', 'birthday-crown', 'hearts-cluster', 'sparkles', 'stars-burst', 'cake', 'balloons', 'cat-party', 'trophy-best-bro'],
  },

  /* ── SPREAD 2 ── Today Is Yours */
  {
    leftLayout: 'single-scrapbook',
    photos: [{ key: 'p2', label: 'Celebrating You! 🎉' }],
    rightTitle: `Today is Yours! 🎉`,
    rightBody: `<p>Every candle on your cake, every wish made in your name, every smile that crosses your face today — all of it belongs to you.</p>
<p>I just hope life gives you a thousand more reasons to smile, countless moments to be happy, and everything your heart wishes for.</p>
<p>You deserve so much happiness, Bhai. So today, forget everything else and just enjoy your day. ❤️</p>`,
    leftDoodles: ['bunting-banner', 'washi-tape-stripes', 'balloons', 'best-bro-badge', 'party-hat'],
    rightDoodles: ['bunting-banner', 'candles', 'party-popper', 'trophy-best-bro', 'hearts-cluster', 'sparkles', 'stars-burst', 'cat-party'],
  },

  /* ── SPREAD 3 ── Bhaaiiiii... */
  {
    leftLayout: 'single-polaroid',
    photos: [{ key: 'p1', label: 'My Favourite Person 🌸' }],
    rightTitle: `Bhaaiiiii... ❤️`,
    rightBody: `<p>You know what? I love you so much. Like, SOOO much. I don't think I even have enough words to explain how much you mean to me.</p>
<p>Sometimes I feel like no matter how much I say, it'll never be enough to express what I have in my heart for you.</p>
<p>And you know what? Whenever I hear the word <em>brother</em>, you're the very first person who comes to my mind. Because, for me, you're not just someone I call my brother. You're the person I feel so lucky to have in my life.</p>
<p>I don't know how to put all these feelings into words, but I hope you know how much you mean to me. ❤️</p>`,
    leftDoodles: ['washi-tape-polka', 'stamp-special', 'heart-small', 'doodle-arrows'],
    rightDoodles: ['bunting-banner', 'birthday-crown', 'cat-party', 'sparkles', 'mini-stars', 'doodle-arrows', 'arrow-right', 'tiny-flowers'],
  },

  /* ── SPREAD 4 ── His Childhood */
  {
    leftLayout: 'single-scrapbook',
    photos: [{ key: 'p4', label: 'Little You 🧸' }],
    rightTitle: `Before I knew you…`,
    rightBody: `<p>I wasn't there with you at this stage of your life, but somehow, I have always felt connected to every little moment of it.</p>
<p>I may not have witnessed your childhood, your little adventures, your smiles, or all those memories that shaped who you are…</p>
<p>But whenever I look at your old pictures, it feels like I'm discovering a little piece of you that I wish I could have known back then.</p>
<p>And even though I wasn't there for those moments, I still feel like I've been carrying a little piece of them in my heart. ❤️</p>`,
    leftDoodles: ['teddy', 'washi-tape-polka', 'paperclip', 'mini-stars'],
    rightDoodles: ['teddy', 'shiba-balloon', 'mini-stars', 'flowers-small', 'photo-frame-doodle', 'leaf', 'sparkles', 'heart-small'],
  },

  /* ── SPREAD 5 ── How Important He Is */
  {
    leftLayout: 'single-polaroid',
    photos: [{ key: 'p5', label: 'Always there 🤝' }],
    rightTitle: `More than I usually say…`,
    rightBody: `<p>Some people walk into your life quietly, without any announcement, and somehow end up becoming one of the most important people you know.</p>
<p>That's you, Bhai.</p>
<p>I don't think I say it enough. I don't think I even always realise how much your presence means to me — until there's a moment where I want to share something, and your name is the first one that comes to mind.</p>
<p>You matter. More than I usually let on. ❤️</p>`,
    leftDoodles: ['fist-bump', 'washi-tape-polka', 'heart-small', 'gamepad'],
    rightDoodles: ['heart-medium', 'tiny-flowers', 'bow', 'mini-stars', 'gamepad', 'fist-bump', 'sparkles', 'stamp-vip'],
  },

  /* ── SPREAD 6 ── Someone Who Feels Like Family */
  {
    leftLayout: 'single-elegant',
    photos: [{ key: 'p6', label: 'My Bhai 💛' }],
    rightTitle: `Like family, without explanation…`,
    rightBody: `<p>There's a specific kind of comfort that comes from having someone who just… gets it. Who you don't have to explain yourself to. Who you can be completely yourself with.</p>
<p>Having you in my life feels like that.</p>
<p>It's warm. It's easy. It's the kind of thing you don't find often, and when you do, you hold onto it because you know how rare it actually is.</p>
<p>I'm glad I found that kind of bond in you. ❤️</p>`,
    leftDoodles: ['home', 'washi-tape-stripes', 'heart-small', 'best-bro-badge'],
    rightDoodles: ['home', 'trophy-best-bro', 'heart-small', 'leaf', 'flowers-small', 'sun', 'cat-party', 'mini-stars'],
  },

  /* ── SPREAD 7 ── Whenever I Meet You */
  {
    leftLayout: 'single-scrapbook',
    photos: [{ key: 'p7', label: 'Seeing you in person ✨' }],
    rightTitle: `Whenever I see you… ✨`,
    rightBody: `<p>There is a kind of feeling I get in my heart every single time you come to meet me — and honestly, I don't think I will ever be able to put it into words.</p>
<p>The moment I see you standing right there in front of my eyes, everything inside me suddenly feels calmer, warmer, and happier. No text, no voice note, and no photograph can ever compare to simply having you there.</p>
<p>It is one of those quiet, beautiful feelings you can't explain — you can only feel it in your heart. And seeing you always feels like that to me. ❤️</p>`,
    leftDoodles: ['coffee-heart', 'washi-tape-stripes', 'leaf', 'paperclip'],
    rightDoodles: ['coffee-heart', 'leaf', 'cloud', 'mini-stars', 'heart-small', 'cat-party', 'sparkles', 'burger'],
  },

  /* ── SPREAD 8 ── Smiles and Laughter */
  {
    leftLayout: 'single-polaroid',
    photos: [{ key: 'p8', label: 'Keep smiling ☀️' }],
    rightTitle: `Your smile, though…`,
    rightBody: `<p>There's something about the way you smile that makes everything around it feel lighter.</p>
<p>I can't explain it precisely — it's just one of those things you notice. When you're genuinely happy about something, it shows in a way that's completely unguarded, and it has a way of pulling everyone around you into that feeling too.</p>
<p>Happiness looks good on you. I hope there's a lot more of it ahead. 🌟</p>`,
    leftDoodles: ['sun', 'washi-tape-stripes', 'music-note', 'headphones'],
    rightDoodles: ['sun', 'headphones', 'tiny-flowers', 'heart-medium', 'music-note', 'mini-stars', 'shiba-balloon', 'sparkles'],
  },

  /* ── SPREAD 9 ── Everything About You */
  {
    leftLayout: 'single-elegant',
    photos: [{ key: 'p9', label: 'Everything about you ❤️' }],
    rightTitle: `I love everything about you, Bhai… 🌷`,
    rightBody: `<p>I genuinely love everything about who you are — the smallest things you do without even realising how much they mean to me.</p>
<p>I love the way you smile, the way you talk to me and make even ordinary conversations feel special, and the gentle way you care for me and hold my hand when I need strength.</p>
<p>Every little part of how you love and protect me stays close to my heart. Truly, I love everything about you, Bhai. ❤️✨</p>`,
    leftDoodles: ['stamp-legend', 'washi-tape-polka', 'leaf', 'lightning'],
    rightDoodles: ['paper-plane', 'trophy-best-bro', 'leaf', 'heart-small', 'mini-stars', 'cloud', 'fist-bump', 'stamp-vip'],
  },

  /* ── SPREAD 10 ── Grateful He Exists */
  {
    leftLayout: 'single-polaroid',
    photos: [{ key: 'p10', label: 'Grateful for you 🌸' }],
    rightTitle: `I'm glad you exist.`,
    rightBody: `<p>I know that sounds simple. But I mean it fully.</p>
<p>I'm glad you're a person. I'm glad our paths crossed. I'm glad you ended up being someone I get to have in my life — because having you here makes things genuinely better.</p>
<p>Not in a dramatic, storybook way. Just in the quiet, real, everyday way that actually counts.</p>
<p>I'm glad you exist, Bhai. I really am. ❤️</p>`,
    leftDoodles: ['hearts-cluster', 'washi-tape-stripes', 'tiny-flowers', 'cat-party'],
    rightDoodles: ['hearts-cluster', 'tiny-flowers', 'sparkles', 'bow', 'leaf', 'cat-party', 'mini-stars', 'best-bro-badge'],
  },

  /* ── SPREAD 11 ── The True Meaning of a Brother */
  {
    leftLayout: 'single-scrapbook',
    photos: [{ key: 'p11', label: 'Alhamdulillah for you 🤲❤️' }],
    rightTitle: `Because of you, I know what a brother truly is… 🤲❤️`,
    rightBody: `<p>You are one of the people I love most in this entire world. Honestly, I can't even imagine what my life would look like without you in it.</p>
<p>Every day, I am grateful to Allah — and to you — for blessing me with a brother like you. Having you in my life is one of the greatest gifts I could ever ask for.</p>
<p>It is only because of you that I truly understand the meaning of having a brother — what real brothers are like, how deeply they care, and how safe they make you feel. Thank you for being my Bhai. ❤️🌸</p>`,
    leftDoodles: ['gift-box', 'washi-tape-stripes', 'heart-small', 'paperclip'],
    rightDoodles: ['gift-box', 'heart-small', 'mini-stars', 'flowers-small', 'pencil', 'coffee-heart', 'sparkles', 'stamp-special'],
  },

  /* ── SPREAD 12 ── Grand Finale: Happy Birthday Again & Thank You */
  {
    leftLayout: 'single-elegant',
    photos: [{ key: 'p12', label: 'Forever My Bhai ❤️' }],
    rightTitle: `Happy Birthday Again, Bhai! 🎂❤️`,
    rightBody: `<p>As this little book reaches its last page, I want to wish you a very Happy Birthday once again — with all the warmth in my heart. 🎂✨</p>
<p>Thank you so much for always being there with me. For listening, for caring, for standing beside me no matter what, and for being someone I can always count on without hesitation.</p>
<p>May this new year bring you endless happiness, success, peace, and every single dream your heart holds.</p>`,
    rightEnd: `<div class="spread-big" style="font-size:27px; margin-top:10px;">I love you so much! ❤️</div>
<div class="spread-signature">Happy Birthday Again — Your Sister Always 🌷</div>
<div class="final-song-badge" aria-label="Playing Happy Birthday to You song">
  <span>🎵</span><span>Happy Birthday to You ♪</span><span>🎶</span>
</div>`,
    isFinal: true,
    leftDoodles: ['bunting-banner', 'best-bro-badge', 'party-popper', 'washi-tape-stripes', 'trophy-best-bro', 'party-hat'],
    rightDoodles: ['bunting-banner', 'birthday-crown', 'hearts-cluster', 'sparkles', 'stars-burst', 'cat-party', 'trophy-best-bro', 'doodle-arrows'],
  },
];

/* ══════════════════════════════════════════════════════════════
   3. CUTE DOODLE SVG LIBRARY (HAND-DRAWN VECTOR ART FOR BROTHER)
   ══════════════════════════════════════════════════════════════ */
const DOODLE_LIB = {

  /* Birthday Crown */
  'birthday-crown': () => `
    <svg width="48" height="36" viewBox="0 0 48 36" fill="none">
      <path d="M4,28 L8,10 L18,20 L24,6 L30,20 L40,10 L44,28 Z" fill="#ffd700" stroke="#b8860b" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="4" y="27" width="40" height="5" rx="2" fill="#d4b26f" stroke="#b8860b" stroke-width="1.2"/>
      <circle cx="24" cy="6" r="3" fill="#e07a5f"/>
      <circle cx="8" cy="10" r="2.5" fill="#40916c"/>
      <circle cx="40" cy="10" r="2.5" fill="#40916c"/>
      <circle cx="24" cy="22" r="2.5" fill="#fff"/>
      <circle cx="14" cy="24" r="2" fill="#e07a5f"/>
      <circle cx="34" cy="24" r="2" fill="#e07a5f"/>
    </svg>`,

  /* Gold Trophy "Best Bhai" */
  'trophy-best-bro': () => `
    <svg width="44" height="48" viewBox="0 0 44 48" fill="none">
      <path d="M12,6 L32,6 C32,20 28,24 22,24 C16,24 12,20 12,6 Z" fill="#ffd700" stroke="#b8860b" stroke-width="1.8"/>
      <path d="M12,10 C6,10 6,18 12,18" stroke="#b8860b" stroke-width="2" fill="none"/>
      <path d="M32,10 C38,10 38,18 32,18" stroke="#b8860b" stroke-width="2" fill="none"/>
      <line x1="22" y1="24" x2="22" y2="34" stroke="#b8860b" stroke-width="3"/>
      <rect x="14" y="34" width="16" height="8" rx="2" fill="#40916c" stroke="#b8860b" stroke-width="1.4"/>
      <text x="22" y="16" font-size="8" fill="#4a2511" text-anchor="middle" font-family="'Caveat', cursive" font-weight="bold">#1 BHAI</text>
    </svg>`,

  /* Cool Shades / Sunglasses */
  'cool-glasses': () => `
    <svg width="46" height="24" viewBox="0 0 46 24" fill="none">
      <path d="M4,6 L18,6 C20,16 6,16 4,6 Z" fill="#1b2721" stroke="#ffd700" stroke-width="1.5"/>
      <path d="M28,6 L42,6 C40,16 26,16 28,6 Z" fill="#1b2721" stroke="#ffd700" stroke-width="1.5"/>
      <path d="M18,9 Q23,6 28,9" stroke="#ffd700" stroke-width="2" fill="none"/>
      <line x1="6" y1="8" x2="10" y2="13" stroke="#fff" stroke-width="1" opacity="0.8"/>
      <line x1="30" y1="8" x2="34" y2="13" stroke="#fff" stroke-width="1" opacity="0.8"/>
    </svg>`,

  /* Cute Kitten with Birthday Cone Hat */
  'cat-party': () => `
    <svg width="48" height="52" viewBox="0 0 48 52" fill="none">
      <polygon points="24,2 17,20 31,20" fill="#ffd700" stroke="#d4b26f" stroke-width="1.4"/>
      <circle cx="24" cy="2" r="2.5" fill="#e07a5f"/>
      <polygon points="10,24 16,14 20,24" fill="#fcfbf7" stroke="#1d4637" stroke-width="1.6"/>
      <polygon points="28,24 32,14 38,24" fill="#fcfbf7" stroke="#1d4637" stroke-width="1.6"/>
      <circle cx="24" cy="32" r="14" fill="#fcfbf7" stroke="#1d4637" stroke-width="1.8"/>
      <circle cx="19" cy="30" r="1.8" fill="#1d4637"/>
      <circle cx="29" cy="30" r="1.8" fill="#1d4637"/>
      <ellipse cx="16" cy="34" rx="2.5" ry="1.5" fill="#e07a5f" opacity="0.65"/>
      <ellipse cx="32" cy="34" rx="2.5" ry="1.5" fill="#e07a5f" opacity="0.65"/>
      <path d="M24,33 L23,35 L25,35 Z" fill="#e07a5f"/>
      <path d="M21,37 Q24,39 24,35 Q24,39 27,37" stroke="#1d4637" stroke-width="1.3" fill="none"/>
      <line x1="8" y1="32" x2="16" y2="33" stroke="#1d4637" stroke-width="1.1"/>
      <line x1="7" y1="36" x2="16" y2="35" stroke="#1d4637" stroke-width="1.1"/>
      <line x1="40" y1="32" x2="32" y2="33" stroke="#1d4637" stroke-width="1.1"/>
      <line x1="41" y1="36" x2="32" y2="35" stroke="#1d4637" stroke-width="1.1"/>
    </svg>`,

  /* Shiba Puppy with Red Balloon */
  'shiba-balloon': () => `
    <svg width="50" height="58" viewBox="0 0 50 58" fill="none">
      <ellipse cx="14" cy="14" rx="10" ry="12" fill="#e07a5f"/>
      <polygon points="14,26 12,28 16,28" fill="#e07a5f"/>
      <path d="M14,28 Q18,36 28,42" stroke="#4f6357" stroke-width="1.2" fill="none"/>
      <circle cx="34" cy="40" r="11" fill="#f4a261" stroke="#1d4637" stroke-width="1.6"/>
      <polygon points="26,33 24,24 30,30" fill="#f4a261" stroke="#1d4637" stroke-width="1.3"/>
      <polygon points="38,30 44,24 42,33" fill="#f4a261" stroke="#1d4637" stroke-width="1.3"/>
      <ellipse cx="34" cy="43" rx="5" ry="4" fill="#fff"/>
      <ellipse cx="34" cy="41" rx="1.8" ry="1.2" fill="#1b2721"/>
      <circle cx="30" cy="38" r="1.3" fill="#1b2721"/>
      <circle cx="38" cy="38" r="1.3" fill="#1b2721"/>
    </svg>`,

  /* Retro Gaming Controller */
  'gamepad': () => `
    <svg width="46" height="34" viewBox="0 0 46 34" fill="none">
      <rect x="3" y="8" width="40" height="22" rx="11" fill="#1d4637" stroke="#0c231b" stroke-width="1.6"/>
      <rect x="10" y="15" width="4" height="10" rx="1" fill="#ffd700"/>
      <rect x="7" y="18" width="10" height="4" rx="1" fill="#ffd700"/>
      <circle cx="32" cy="17" r="2.5" fill="#e07a5f"/>
      <circle cx="37" cy="21" r="2.5" fill="#74c69d"/>
      <circle cx="32" cy="25" r="2.5" fill="#f4a261"/>
      <circle cx="27" cy="21" r="2.5" fill="#d4b26f"/>
      <path d="M23,8 C23,2 26,0 28,3 C30,0 33,2 33,5 C33,8 28,11 28,11" stroke="#d4b26f" stroke-width="1.3" fill="none"/>
    </svg>`,

  /* Fist Bump */
  'fist-bump': () => `
    <svg width="50" height="34" viewBox="0 0 50 34" fill="none">
      <rect x="2" y="10" width="14" height="12" rx="4" fill="#f4a261" stroke="#1d4637" stroke-width="1.4"/>
      <circle cx="16" cy="12" r="3" fill="#e07a5f"/>
      <circle cx="17" cy="16" r="3" fill="#e07a5f"/>
      <circle cx="16" cy="20" r="3" fill="#e07a5f"/>
      <rect x="34" y="10" width="14" height="12" rx="4" fill="#f4a261" stroke="#1d4637" stroke-width="1.4"/>
      <circle cx="34" cy="12" r="3" fill="#e07a5f"/>
      <circle cx="33" cy="16" r="3" fill="#e07a5f"/>
      <circle cx="34" cy="20" r="3" fill="#e07a5f"/>
      <text x="22" y="20" font-size="14" fill="#ffd700" text-anchor="middle" font-weight="bold">💥</text>
    </svg>`,

  /* Best Bro Medal Badge */
  'best-bro-badge': () => `
    <svg width="44" height="52" viewBox="0 0 44 52" fill="none">
      <polygon points="16,34 10,50 18,46 22,50 20,34" fill="#40916c"/>
      <polygon points="28,34 24,50 26,46 34,50 28,34" fill="#1b4332"/>
      <circle cx="22" cy="20" r="16" fill="#ffd700" stroke="#d4b26f" stroke-width="2"/>
      <circle cx="22" cy="20" r="13" fill="#fff9e6" stroke="#d4b26f" stroke-width="1" stroke-dasharray="2 2"/>
      <text x="22" y="24" font-size="10.5" fill="#1b2721" text-anchor="middle" font-weight="900" font-family="'Caveat', cursive">#1 BHAI</text>
    </svg>`,

  /* Pizza Slice */
  'pizza': () => `
    <svg width="38" height="40" viewBox="0 0 38 40" fill="none">
      <path d="M4,10 Q19,4 34,10 L19,36 Z" fill="#ffd700" stroke="#d4b26f" stroke-width="1.5"/>
      <path d="M4,10 Q19,4 34,10" stroke="#b8860b" stroke-width="4" stroke-linecap="round"/>
      <circle cx="15" cy="17" r="3" fill="#c1121f"/>
      <circle cx="25" cy="19" r="3" fill="#c1121f"/>
      <circle cx="19" cy="26" r="2.5" fill="#c1121f"/>
    </svg>`,

  /* Burger */
  'burger': () => `
    <svg width="40" height="34" viewBox="0 0 40 34" fill="none">
      <path d="M6,14 C6,6 34,6 34,14 Z" fill="#f4a261" stroke="#b8860b" stroke-width="1.5"/>
      <rect x="4" y="16" width="32" height="4" rx="2" fill="#40916c"/>
      <rect x="4" y="22" width="32" height="5" rx="2" fill="#5c3d2e"/>
      <rect x="6" y="28" width="28" height="5" rx="2.5" fill="#f4a261" stroke="#b8860b" stroke-width="1.2"/>
    </svg>`,

  /* DJ Headphones */
  'headphones': () => `
    <svg width="42" height="40" viewBox="0 0 42 40" fill="none">
      <path d="M7,24 C7,12 14,5 21,5 C28,5 35,12 35,24" stroke="#1d4637" stroke-width="3" stroke-linecap="round" fill="none"/>
      <rect x="4" y="20" width="7" height="15" rx="3.5" fill="#ffd700" stroke="#0c231b" stroke-width="1.3"/>
      <rect x="31" y="20" width="7" height="15" rx="3.5" fill="#ffd700" stroke="#0c231b" stroke-width="1.3"/>
      <text x="21" y="26" font-size="12" fill="#40916c" text-anchor="middle">♫</text>
    </svg>`,

  /* Golden Lightning Bolt */
  'lightning': () => `
    <svg width="34" height="42" viewBox="0 0 34 42" fill="none">
      <polygon points="18,2 4,22 17,22 13,40 30,16 18,16" fill="#ffd700" stroke="#d4b26f" stroke-width="2"/>
    </svg>`,

  /* Party Bunting Banner */
  'bunting-banner': () => `
    <svg width="140" height="34" viewBox="0 0 140 34" fill="none">
      <path d="M2,6 Q70,20 138,6" stroke="#d4b26f" stroke-width="1.4" fill="none" stroke-dasharray="3 2"/>
      <polygon points="12,8 26,8 19,26" fill="#e07a5f"/>
      <polygon points="34,10 48,10 41,28" fill="#ffd700"/>
      <polygon points="56,12 70,12 63,29" fill="#40916c"/>
      <polygon points="78,11 92,11 85,28" fill="#3b5a8c"/>
      <polygon points="100,9 114,9 107,26" fill="#f4a261"/>
      <polygon points="120,7 132,7 126,22" fill="#c1121f"/>
    </svg>`,

  /* Party Popper */
  'party-popper': () => `
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
      <polygon points="10,42 4,26 22,34" fill="#ffd700" stroke="#d4b26f" stroke-width="1.6"/>
      <path d="M4,26 Q13,30 22,34" stroke="#e07a5f" stroke-width="2"/>
      <path d="M22,30 Q32,18 42,22" stroke="#c1121f" stroke-width="1.6" fill="none"/>
      <path d="M18,24 Q28,12 40,8" stroke="#40916c" stroke-width="1.6" fill="none"/>
      <circle cx="34" cy="18" r="2.2" fill="#ffd700"/>
      <circle cx="44" cy="14" r="2.5" fill="#74c69d"/>
      <text x="32" y="38" font-size="13">✨</text>
    </svg>`,

  /* Party Hat */
  'party-hat': () => `
    <svg width="36" height="42" viewBox="0 0 36 42" fill="none">
      <polygon points="18,4 6,36 30,36" fill="#ffd700" stroke="#d4b26f" stroke-width="1.6"/>
      <line x1="12" y1="20" x2="24" y2="20" stroke="#e07a5f" stroke-width="2.5"/>
      <line x1="9" y1="28" x2="27" y2="28" stroke="#40916c" stroke-width="2.5"/>
      <circle cx="18" cy="4" r="3" fill="#e07a5f"/>
    </svg>`,

  /* Washi Tape Strips */
  'washi-tape-polka': () => `
    <svg width="68" height="24" viewBox="0 0 68 24">
      <rect x="0" y="2" width="68" height="20" rx="2" fill="#ffd700" opacity="0.82"/>
      <circle cx="10" cy="12" r="3" fill="#fff" opacity="0.85"/>
      <circle cx="24" cy="12" r="3" fill="#fff" opacity="0.85"/>
      <circle cx="38" cy="12" r="3" fill="#fff" opacity="0.85"/>
      <circle cx="52" cy="12" r="3" fill="#fff" opacity="0.85"/>
      <circle cx="64" cy="12" r="3" fill="#fff" opacity="0.85"/>
    </svg>`,

  'washi-tape-stripes': () => `
    <svg width="68" height="24" viewBox="0 0 68 24">
      <defs>
        <pattern id="stripes" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#40916c" stroke-width="4"/>
          <line x1="4" y1="0" x2="4" y2="8" stroke="#fff" stroke-width="4"/>
        </pattern>
      </defs>
      <rect x="0" y="2" width="68" height="20" rx="2" fill="url(#stripes)" opacity="0.88"/>
    </svg>`,

  /* Stamps */
  'stamp-legend': () => `
    <svg width="64" height="52" viewBox="0 0 64 52">
      <rect x="3" y="3" width="58" height="46" rx="2" fill="#fcfbf7" stroke="#1d4637" stroke-width="2" stroke-dasharray="4 2"/>
      <rect x="7" y="7" width="50" height="38" fill="#d8f3dc"/>
      <text x="32" y="23" font-size="9" fill="#11362a" text-anchor="middle" font-family="'Lato', sans-serif" font-weight="900" letter-spacing="1">CERTIFIED</text>
      <text x="32" y="37" font-size="13" fill="#d4b26f" text-anchor="middle" font-family="'Caveat', cursive" font-weight="bold">★ LEGEND ★</text>
    </svg>`,

  'stamp-vip': () => `
    <svg width="60" height="48" viewBox="0 0 60 48">
      <rect x="3" y="3" width="54" height="42" rx="2" fill="#fff" stroke="#d4b26f" stroke-width="2" stroke-dasharray="3 2"/>
      <text x="30" y="20" font-size="8.5" fill="#b8860b" text-anchor="middle" font-weight="700">VIP BROTHER</text>
      <text x="30" y="35" font-size="13" fill="#11362a" text-anchor="middle" font-weight="bold">⭐ 10/10 ⭐</text>
    </svg>`,

  'stamp-special': () => `
    <svg width="56" height="48" viewBox="0 0 56 48">
      <rect x="3" y="3" width="50" height="42" rx="2" fill="#fff" stroke="#40916c" stroke-width="1.8" stroke-dasharray="3 2"/>
      <text x="28" y="20" font-size="8" fill="#1b4332" text-anchor="middle" font-weight="700">SPECIAL DELIVERY</text>
      <text x="28" y="34" font-size="13" fill="#40916c" text-anchor="middle">💌 WITH LOVE</text>
    </svg>`,

  /* Chai/Coffee with Heart Steam */
  'coffee-heart': () => `
    <svg width="40" height="44" viewBox="0 0 40 44" fill="none">
      <rect x="6" y="14" width="24" height="24" rx="4" fill="#fcfbf7" stroke="#1d4637" stroke-width="1.8"/>
      <path d="M30,18 C36,18 36,28 30,28" stroke="#1d4637" stroke-width="2" fill="none"/>
      <path d="M14,10 Q16,6 14,2" stroke="#d4b26f" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M22,10 Q24,6 22,2" stroke="#d4b26f" stroke-width="1.6" stroke-linecap="round"/>
      <text x="18" y="30" font-size="10" fill="#e07a5f" text-anchor="middle">❤️</text>
    </svg>`,

  /* Paperclip */
  'paperclip': () => `
    <svg width="24" height="44" viewBox="0 0 24 44" fill="none">
      <path d="M6,14 L6,34 C6,38 18,38 18,34 L18,8 C18,2 2,2 2,8 L2,36 C2,44 22,44 22,36 L22,12" stroke="#d4b26f" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    </svg>`,

  /* Swirly Arrows */
  'doodle-arrows': () => `
    <svg width="50" height="30" viewBox="0 0 50 30" fill="none">
      <path d="M4,22 C16,4 32,32 44,14 M36,10 L44,14 L42,22" stroke="#40916c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  'arrow-right': () => `
    <svg width="48" height="22" viewBox="0 0 48 22" fill="none">
      <path d="M2 11 Q20 4 40 11 L34 5 M40 11 L34 17" stroke="var(--accent-secondary)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  /* Classic Cake & Candles (Blowable) */
  'cake': () => `
    <svg width="56" height="56" viewBox="0 0 54 54" fill="none">
      <rect x="4" y="28" width="46" height="22" rx="4" fill="#ffd700" stroke="#d4b26f" stroke-width="1.5"/>
      <rect x="10" y="18" width="34" height="12" rx="3" fill="#f4a261" stroke="#bc6c25" stroke-width="1.2"/>
      <circle cx="18" cy="12" r="2.5" fill="#e07a5f"/>
      <circle cx="27" cy="12" r="2.5" fill="#e07a5f"/>
      <circle cx="36" cy="12" r="2.5" fill="#e07a5f"/>
      <line x1="18" y1="10" x2="18" y2="4" stroke="#ffd700" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="27" y1="10" x2="27" y2="4" stroke="#ffd700" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="36" y1="10" x2="36" y2="4" stroke="#ffd700" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse class="candle-flame" cx="18" cy="2" rx="2.5" ry="4" fill="#ff4500"/>
      <ellipse class="candle-flame" cx="27" cy="2" rx="2.5" ry="4" fill="#ff4500"/>
      <ellipse class="candle-flame" cx="36" cy="2" rx="2.5" ry="4" fill="#ff4500"/>
    </svg>`,

  'candles': () => `
    <svg width="48" height="32" viewBox="0 0 48 32">
      <rect x="6" y="16" width="6" height="14" rx="2" fill="#ffd700"/>
      <rect x="21" y="14" width="6" height="16" rx="2" fill="#e07a5f"/>
      <rect x="36" y="16" width="6" height="14" rx="2" fill="#74c69d"/>
      <ellipse class="candle-flame" cx="9" cy="12" rx="3" ry="4" fill="#ff9900"/>
      <ellipse class="candle-flame" cx="24" cy="10" rx="3" ry="4" fill="#ff9900"/>
      <ellipse class="candle-flame" cx="39" cy="12" rx="3" ry="4" fill="#ff9900"/>
    </svg>`,

  'balloons': () => `
    <svg width="68" height="65" viewBox="0 0 68 65" fill="none">
      <ellipse cx="16" cy="16" rx="12" ry="14" fill="#e07a5f" opacity="0.92"/>
      <path d="M16 30 Q18 42 16 52" stroke="#4f6357" stroke-width="1.2"/>
      <ellipse cx="36" cy="14" rx="13" ry="15" fill="#ffd700" opacity="0.92"/>
      <path d="M36 29 Q38 42 36 54" stroke="#4f6357" stroke-width="1.2"/>
      <ellipse cx="54" cy="18" rx="12" ry="14" fill="#40916c" opacity="0.92"/>
      <path d="M54 32 Q56 44 54 55" stroke="#4f6357" stroke-width="1.2"/>
    </svg>`,

  'balloon-small': () => `
    <svg width="30" height="44" viewBox="0 0 30 44" fill="none">
      <ellipse cx="15" cy="15" rx="12" ry="14" fill="#ffd700" opacity="0.92"/>
      <path d="M15 29 Q17 38 15 44" stroke="#4f6357" stroke-width="1.2"/>
    </svg>`,

  'hearts-cluster': () => `
    <svg width="64" height="46" viewBox="0 0 64 46">
      <path d="M16 22s-6-4-6-8c0-2.2 1.7-4 4-4 1 0 2 .6 2 1.4C16 10.6 17 10 18 10c2.3 0 4 1.8 4 4 0 4-6 8-6 8z" fill="#40916c"/>
      <path d="M32 30s-7-5-7-10c0-2.8 2.2-5 5-5 1.2 0 2.3.8 2.8 1.8.5-1 1.6-1.8 2.8-1.8 2.8 0 5 2.2 5 5 0 5-7 10-7 10z" fill="#ffd700"/>
      <path d="M48 24s-5-3.5-5-7c0-2 1.5-3.5 3.5-3.5.9 0 1.8.5 2 1.3.2-.8 1.1-1.3 2-1.3 2 0 3.5 1.5 3.5 3.5 0 3.5-5 7-5 7z" fill="#e07a5f"/>
    </svg>`,

  'heart-small': () => `
    <svg width="26" height="26" viewBox="0 0 24 24">
      <path d="M12 21s-9.2-6.4-9.2-12C2.8 5.8 5.3 3 8.5 3c1.8 0 3.3.9 3.5 2.2C12.2 3.9 13.7 3 15.5 3 18.7 3 21.2 5.8 21.2 9c0 5.6-9.2 12-9.2 12z" fill="#40916c"/>
    </svg>`,

  'heart-medium': () => `
    <svg width="36" height="36" viewBox="0 0 24 24">
      <path d="M12 21s-9.2-6.4-9.2-12C2.8 5.8 5.3 3 8.5 3c1.8 0 3.3.9 3.5 2.2C12.2 3.9 13.7 3 15.5 3 18.7 3 21.2 5.8 21.2 9c0 5.6-9.2 12-9.2 12z" fill="#e07a5f"/>
    </svg>`,

  'tiny-flowers': () => `
    <svg width="44" height="44" viewBox="0 0 44 44">
      <circle cx="22" cy="22" r="4" fill="#ffd700"/>
      <circle cx="22" cy="12" r="5" fill="#d4b26f" opacity="0.85"/>
      <circle cx="22" cy="32" r="5" fill="#d4b26f" opacity="0.85"/>
      <circle cx="12" cy="22" r="5" fill="#40916c" opacity="0.85"/>
      <circle cx="32" cy="22" r="5" fill="#40916c" opacity="0.85"/>
    </svg>`,

  'flowers-small': () => `
    <svg width="32" height="32" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="3" fill="#ffd700"/>
      <ellipse cx="16" cy="8" rx="3.5" ry="5" fill="#40916c"/>
      <ellipse cx="16" cy="24" rx="3.5" ry="5" fill="#d4b26f"/>
      <ellipse cx="8" cy="16" rx="5" ry="3.5" fill="#74c69d"/>
      <ellipse cx="24" cy="16" rx="5" ry="3.5" fill="#ffd700"/>
    </svg>`,

  'mini-stars': () => `
    <svg width="44" height="20" viewBox="0 0 44 20">
      <text x="0" y="15" font-size="14" fill="#ffd700">✦</text>
      <text x="16" y="11" font-size="10" fill="#40916c">✦</text>
      <text x="30" y="16" font-size="13" fill="#d4b26f">★</text>
    </svg>`,

  'stars-burst': () => `
    <svg width="48" height="48" viewBox="0 0 48 48">
      <text x="8" y="20" font-size="16" fill="#ffd700">✦</text>
      <text x="26" y="14" font-size="12" fill="#40916c">★</text>
      <text x="4" y="38" font-size="10" fill="#74c69d">✦</text>
      <text x="28" y="40" font-size="14" fill="#ffd700">★</text>
    </svg>`,

  'sparkles': () => `
    <svg width="54" height="34" viewBox="0 0 54 34">
      <text x="0" y="24" font-size="20">✨</text>
      <text x="26" y="16" font-size="14">✨</text>
    </svg>`,

  'shooting-star': () => `
    <svg width="68" height="28" viewBox="0 0 68 28">
      <line x1="60" y1="4" x2="4" y2="24" stroke="#ffd700" stroke-width="2" stroke-linecap="round"/>
      <circle cx="60" cy="4" r="3.5" fill="#ffd700"/>
    </svg>`,

  'moon': () => `
    <svg width="30" height="30" viewBox="0 0 28 28">
      <path d="M20 14a8 8 0 1 1-8-8 6 6 0 0 0 8 8z" fill="#ffd700"/>
    </svg>`,

  'sun': () => `
    <svg width="36" height="36" viewBox="0 0 36 36">
      <circle cx="18" cy="18" r="7" fill="#ffd700"/>
      <line x1="18" y1="2" x2="18" y2="8" stroke="#d4b26f" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="18" y1="28" x2="18" y2="34" stroke="#d4b26f" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="2" y1="18" x2="8" y2="18" stroke="#d4b26f" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="28" y1="18" x2="34" y2="18" stroke="#d4b26f" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

  'cloud': () => `
    <svg width="52" height="28" viewBox="0 0 52 28">
      <ellipse cx="26" cy="20" rx="22" ry="8" fill="#d8f3dc" opacity="0.75"/>
      <circle cx="16" cy="16" r="9" fill="#d8f3dc" opacity="0.8"/>
      <circle cx="28" cy="13" r="11" fill="#d8f3dc" opacity="0.85"/>
      <circle cx="40" cy="17" r="8" fill="#d8f3dc" opacity="0.8"/>
    </svg>`,

  'leaf': () => `
    <svg width="26" height="34" viewBox="0 0 26 34">
      <path d="M13 2 C13 2 24 12 22 24 C20 32 13 32 13 32 C13 32 6 32 4 24 C2 12 13 2 13 2z" fill="#74c69d"/>
      <line x1="13" y1="4" x2="13" y2="30" stroke="#40916c" stroke-width="1.4"/>
    </svg>`,

  'envelope': () => `
    <svg width="38" height="28" viewBox="0 0 38 28">
      <rect x="1" y="1" width="36" height="26" rx="3" fill="#fcfbf7" stroke="#40916c" stroke-width="1.6"/>
      <path d="M1 4 L19 16 L37 4" stroke="#40916c" stroke-width="1.6" fill="none"/>
    </svg>`,

  'camera': () => `
    <svg width="44" height="34" viewBox="0 0 44 34">
      <rect x="2" y="9" width="40" height="23" rx="4" fill="#40916c"/>
      <rect x="15" y="3" width="14" height="7" rx="2" fill="#1b4332"/>
      <circle cx="22" cy="20" r="7.5" fill="#fcfbf7"/>
      <circle cx="22" cy="20" r="5" fill="#ffd700"/>
    </svg>`,

  'film-strip': () => `
    <svg width="58" height="26" viewBox="0 0 58 26">
      <rect x="0" y="3" width="58" height="20" rx="2" fill="#1b2721" opacity="0.85"/>
      <rect x="4" y="6" width="9" height="14" rx="1" fill="#fff" opacity="0.9"/>
      <rect x="18" y="6" width="9" height="14" rx="1" fill="#fff" opacity="0.9"/>
      <rect x="32" y="6" width="9" height="14" rx="1" fill="#fff" opacity="0.9"/>
      <rect x="46" y="6" width="8" height="14" rx="1" fill="#fff" opacity="0.9"/>
    </svg>`,

  'polaroid-doodle': () => `
    <svg width="34" height="42" viewBox="0 0 34 42">
      <rect x="1" y="1" width="32" height="40" rx="2" fill="#fff" stroke="#d4b26f" stroke-width="1.6"/>
      <rect x="4" y="4" width="26" height="26" rx="1" fill="#f3f1e6"/>
      <line x1="8" y1="35" x2="26" y2="35" stroke="#40916c" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,

  'photo-frame-doodle': () => `
    <svg width="36" height="36" viewBox="0 0 36 36">
      <rect x="2" y="2" width="32" height="32" rx="3" fill="none" stroke="#d4b26f" stroke-width="2"/>
      <circle cx="8" cy="8" r="2" fill="#d4b26f"/>
      <circle cx="28" cy="8" r="2" fill="#d4b26f"/>
      <circle cx="8" cy="28" r="2" fill="#d4b26f"/>
      <circle cx="28" cy="28" r="2" fill="#d4b26f"/>
    </svg>`,

  'teddy': () => `
    <svg width="40" height="44" viewBox="0 0 40 44">
      <circle cx="20" cy="26" r="13" fill="#d4b26f"/>
      <circle cx="20" cy="14" r="9" fill="#d4b26f"/>
      <circle cx="9" cy="8" r="5" fill="#b8860b"/>
      <circle cx="31" cy="8" r="5" fill="#b8860b"/>
      <circle cx="17" cy="14" r="1.5" fill="#1b2721"/>
      <circle cx="23" cy="14" r="1.5" fill="#1b2721"/>
      <ellipse cx="20" cy="17" rx="3" ry="2" fill="#0c231b"/>
    </svg>`,

  'paper-plane': () => `
    <svg width="44" height="38" viewBox="0 0 44 38">
      <path d="M2 20 L42 4 L28 36 L20 24 Z" fill="#40916c" opacity="0.9"/>
      <path d="M20 24 L42 4" stroke="#ffd700" stroke-width="1.6"/>
    </svg>`,

  'gift-box': () => `
    <svg width="38" height="38" viewBox="0 0 38 38">
      <rect x="3" y="14" width="32" height="22" rx="2" fill="#e07a5f"/>
      <rect x="2" y="10" width="34" height="6" rx="1" fill="#ffd700"/>
      <line x1="19" y1="10" x2="19" y2="36" stroke="#fff" stroke-width="2.5"/>
    </svg>`,

  'music-note': () => `
    <svg width="32" height="34" viewBox="0 0 32 34">
      <path d="M10 26 L10 8 L28 4 L28 20" stroke="#40916c" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="8" cy="26" r="4.5" fill="#40916c"/>
      <circle cx="26" cy="20" r="4.5" fill="#ffd700"/>
    </svg>`,

  'pencil': () => `
    <svg width="32" height="32" viewBox="0 0 32 32">
      <path d="M26 2 L30 6 L12 24 L6 28 L10 22 Z" fill="#ffd700" stroke="#b8860b" stroke-width="1"/>
      <polygon points="6,28 10,22 12,24" fill="#1b2721"/>
    </svg>`,

  'bow': () => `
    <svg width="40" height="24" viewBox="0 0 40 24">
      <path d="M20 12 Q10 2 2 4 Q2 12 10 14 Q16 12 20 12z" fill="#40916c"/>
      <path d="M20 12 Q30 2 38 4 Q38 12 30 14 Q24 12 20 12z" fill="#ffd700"/>
      <circle cx="20" cy="12" r="3" fill="#e07a5f"/>
    </svg>`,

  'smiley': () => `
    <svg width="32" height="32" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="14" fill="#ffd700" stroke="#d4b26f" stroke-width="1.6"/>
      <circle cx="11" cy="13" r="2" fill="#1b2721"/>
      <circle cx="21" cy="13" r="2" fill="#1b2721"/>
      <path d="M10 20 Q16 26 22 20" stroke="#1b2721" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    </svg>`,

  'chat-bubble': () => `
    <svg width="40" height="34" viewBox="0 0 40 34">
      <path d="M4 4 Q4 0 8 0 L32 0 Q36 0 36 4 L36 20 Q36 24 32 24 L16 24 L8 32 L10 24 L8 24 Q4 24 4 20 Z" fill="#40916c" opacity="0.9"/>
      <line x1="10" y1="9" x2="28" y2="9" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      <line x1="10" y1="15" x2="22" y2="15" stroke="#ffd700" stroke-width="2" stroke-linecap="round"/>
    </svg>`,

  'home': () => `
    <svg width="38" height="38" viewBox="0 0 38 38">
      <path d="M19 4 L36 18 L36 36 L24 36 L24 26 L14 26 L14 36 L2 36 L2 18 Z" fill="#fcfbf7" stroke="#40916c" stroke-width="2"/>
      <circle cx="19" cy="16" r="2.5" fill="#d4b26f"/>
    </svg>`,

  'clock-doodle': () => `
    <svg width="32" height="32" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="13" fill="none" stroke="#40916c" stroke-width="2"/>
      <line x1="16" y1="8" x2="16" y2="16" stroke="#d4b26f" stroke-width="2" stroke-linecap="round"/>
      <line x1="16" y1="16" x2="22" y2="20" stroke="#d4b26f" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
};

/* ══════════════════════════════════════════════════════════════
   4. STATE & APP CONFIGURATION
   ══════════════════════════════════════════════════════════════ */
let currentSpread   = 0;
let isAnimating     = false;
let isMobile        = window.innerWidth <= 768;
let showingLeft     = false;
let hasStartedAudio = false;

/* Audio Context */
let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/* ══════════════════════════════════════════════════════════════
   5. REALISTIC AUDIO SYSTEM (AUTO-PLAYING & CONTINUOUS)
   ══════════════════════════════════════════════════════════════ */
function playPageFlipSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 0.28;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.08));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(350, ctx.currentTime + 0.25);
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.26);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
  } catch (err) {}
}

function playChimeSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;

      const startTime = ctx.currentTime + idx * 0.08;
      gain.gain.setValueAtTime(0.12, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.7);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.75);
    });
  } catch (err) {}
}

/* Ambient Music-Box Lullaby Generator (Plays continuously) */
let synthMusicTimer = null;
function startContinuousSynthMelody() {
  if (synthMusicTimer) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const melody = [
    { n: 523.25, d: 0.6 }, { n: 587.33, d: 0.6 }, { n: 659.25, d: 0.8 },
    { n: 783.99, d: 0.6 }, { n: 659.25, d: 0.6 }, { n: 880.00, d: 0.9 },
    { n: 783.99, d: 0.6 }, { n: 659.25, d: 0.6 }, { n: 523.25, d: 1.2 },
    { n: 659.25, d: 0.6 }, { n: 783.99, d: 0.6 }, { n: 1046.50, d: 1.2 },
  ];
  let step = 0;

  function playNextNote() {
    const item = melody[step % melody.length];
    step++;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(item.n, ctx.currentTime);

    gain.gain.setValueAtTime(0.09, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + item.d);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + item.d + 0.05);

    synthMusicTimer = setTimeout(playNextNote, (item.d + 0.25) * 1000);
  }

  playNextNote();
}

function stopBackgroundAudio() {
  if (synthMusicTimer) {
    clearTimeout(synthMusicTimer);
    synthMusicTimer = null;
  }
  const bgAudio = $('bg-audio');
  if (bgAudio && !bgAudio.paused) {
    try { bgAudio.pause(); } catch (e) {}
  }
}

/* Cute Web Audio API fallback for "Happy Birthday to You" */
let bdaySongTimer = null;
function startWebAudioBirthdaySong() {
  if (bdaySongTimer) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const hbdNotes = [
    { f: 392.00, d: 0.36 }, { f: 392.00, d: 0.14 }, { f: 440.00, d: 0.48 }, { f: 392.00, d: 0.48 }, { f: 523.25, d: 0.48 }, { f: 493.88, d: 0.92 },
    { f: 392.00, d: 0.36 }, { f: 392.00, d: 0.14 }, { f: 440.00, d: 0.48 }, { f: 392.00, d: 0.48 }, { f: 587.33, d: 0.48 }, { f: 523.25, d: 0.92 },
    { f: 392.00, d: 0.36 }, { f: 392.00, d: 0.14 }, { f: 783.99, d: 0.48 }, { f: 659.25, d: 0.48 }, { f: 523.25, d: 0.48 }, { f: 493.88, d: 0.48 }, { f: 440.00, d: 0.88 },
    { f: 698.46, d: 0.36 }, { f: 698.46, d: 0.14 }, { f: 659.25, d: 0.48 }, { f: 523.25, d: 0.48 }, { f: 587.33, d: 0.48 }, { f: 523.25, d: 1.15 },
  ];
  let idx = 0;

  function stepNote() {
    const item = hbdNotes[idx % hbdNotes.length];
    idx++;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(item.f, now);
    harm.type = 'sine';
    harm.frequency.setValueAtTime(item.f * 2, now);

    const hGain = ctx.createGain();
    hGain.gain.setValueAtTime(0.03, now);
    hGain.gain.exponentialRampToValueAtTime(0.0005, now + item.d);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + item.d + 0.12);

    osc.connect(gain);
    harm.connect(hGain);
    hGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harm.start(now);
    osc.stop(now + item.d + 0.15);
    harm.stop(now + item.d + 0.15);

    const gap = idx % hbdNotes.length === 0 ? 0.9 : 0.04;
    bdaySongTimer = setTimeout(stepNote, (item.d + gap) * 1000);
  }

  stepNote();
}

function playFinalBirthdaySong() {
  stopBackgroundAudio();
  const bdayAudio = $('final-bday-audio');
  if (bdayAudio) {
    try {
      bdayAudio.currentTime = 0;
      bdayAudio.volume = 0.85;
      const p = bdayAudio.play();
      if (p && typeof p.then === 'function') {
        p.catch(() => {
          startWebAudioBirthdaySong();
        });
      }
      return;
    } catch (e) {}
  }
  startWebAudioBirthdaySong();
}

function stopFinalBirthdaySong() {
  if (bdaySongTimer) {
    clearTimeout(bdaySongTimer);
    bdaySongTimer = null;
  }
  const bdayAudio = $('final-bday-audio');
  if (bdayAudio && !bdayAudio.paused) {
    try { bdayAudio.pause(); bdayAudio.currentTime = 0; } catch (e) {}
  }
}

function startAudioAutomatically() {
  if (hasStartedAudio) return;
  hasStartedAudio = true;
  try { getAudioContext(); } catch (err) {}

  const bgAudio = $('bg-audio');
  if (bgAudio) {
    try {
      const p = bgAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          // MP3 plays successfully
        }).catch(() => {
          startContinuousSynthMelody();
        });
      } else {
        startContinuousSynthMelody();
      }
    } catch (err) {
      startContinuousSynthMelody();
    }
  } else {
    startContinuousSynthMelody();
  }
}

/* ══════════════════════════════════════════════════════════════
   6. AUTO-FULLSCREEN TRIGGER
   ══════════════════════════════════════════════════════════════ */
function enterFullScreenAutomatically() {
  try {
    const el = document.documentElement;
    const rfs = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (rfs && !document.fullscreenElement && !document.webkitFullscreenElement) {
      const p = rfs.call(el);
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    }
  } catch (err) {}
}

/* ══════════════════════════════════════════════════════════════
   7. DOM REFERENCES
   ══════════════════════════════════════════════════════════════ */
const $ = id => document.getElementById(id);

const coverScreen     = $('cover-screen');
const bookReader      = $('book-reader');
const spreadCont      = $('spread-container');
const pageLeft        = $('page-left');
const pageRight       = $('page-right');
const leftInner       = $('left-page-inner');
const rightInner      = $('right-page-inner');
const leftDoodles     = $('left-doodles-layer');
const rightDoodles    = $('doodles-layer');
const leftPageNum     = $('left-page-num');
const rightPageNum    = $('right-page-num');
const backBtn         = $('back-btn');
const nextBtn         = $('next-btn');
const pageIndicator   = $('page-indicator');
const progressFill    = $('progress-fill');
const progressWrap    = $('progress-wrap');
const pageTurnOv      = $('page-turn-overlay');
const turnFront       = $('turn-front');
const turnBack        = $('turn-back');
const finalSparkle    = $('final-sparkle');
const closeCoverBtn   = $('close-cover-btn');
const curlHintLeft    = $('curl-hint-left');
const curlHintRight   = $('curl-hint-right');
const mobileToggle    = $('mobile-page-toggle');
const togglePhoto     = $('toggle-photo-btn');
const toggleMessage   = $('toggle-message-btn');

/* ══════════════════════════════════════════════════════════════
   8. AMBIENT BACKGROUND STARS
   ══════════════════════════════════════════════════════════════ */
function initBgStars() {
  const container = $('bg-stars');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 75; i++) {
    const star = document.createElement('div');
    star.className = 'bg-star';
    const size = Math.random() * 3.5 + 2;
    star.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      animation-delay:${Math.random() * 4}s;
      animation-duration:${2 + Math.random() * 3}s;
    `;
    container.appendChild(star);
  }
}

/* ══════════════════════════════════════════════════════════════
   9. PHOTO RENDERING WITH SCRAPBOOK PLACEHOLDERS
   ══════════════════════════════════════════════════════════════ */
const PRELOADED_IMAGES = {};
function preloadBookImages() {
  Object.keys(PHOTOS).forEach(key => {
    const src = PHOTOS[key]?.src;
    if (!src) return;
    const probe = new Image();
    probe.onload = () => { PRELOADED_IMAGES[key] = true; };
    probe.src = src;
  });
}

function createPhotoElement(photoKey, frameClass, label = '') {
  const data = PHOTOS[photoKey] || { src: '', alt: 'Photograph' };
  const wrapper = document.createElement('div');
  wrapper.className = `photo-frame ${frameClass}`;

  const tapeL = document.createElement('div');
  tapeL.className = 'washi-tape washi-tape-tl';
  const tapeR = document.createElement('div');
  tapeR.className = 'washi-tape washi-tape-tr';
  wrapper.appendChild(tapeL);
  wrapper.appendChild(tapeR);

  if (data.src && PRELOADED_IMAGES[photoKey]) {
    const img = document.createElement('img');
    img.src = data.src;
    img.alt = data.alt || 'Photograph';
    wrapper.appendChild(img);
  } else {
    const placeholder = document.createElement('div');
    placeholder.className = 'photo-placeholder';
    placeholder.innerHTML = `
      <span class="placeholder-cam-icon">✨</span>
      <span>${label || 'A Special Memory of Bhai'}</span>
      <span class="placeholder-hint">Reserved spot (${data.src || 'photo'}) — ready for your picture</span>
    `;
    wrapper.appendChild(placeholder);

    if (data.src) {
      const img = new Image();
      img.alt = data.alt || 'Photograph';
      img.onload = () => {
        PRELOADED_IMAGES[photoKey] = true;
        if (placeholder.parentNode) {
          placeholder.replaceWith(img);
        }
      };
      img.src = data.src;
    }
  }

  if (label && frameClass.includes('polaroid')) {
    const cap = document.createElement('div');
    cap.className = 'polaroid-label';
    cap.textContent = label;
    wrapper.appendChild(cap);
  }

  return wrapper;
}

/* ══════════════════════════════════════════════════════════════
   10. CUTE DOODLES PLACEMENT (LEFT & RIGHT PAGES)
   ══════════════════════════════════════════════════════════════ */
function renderDoodlesOnLayer(layerEl, doodleKeys, isLeft = false) {
  if (!layerEl) return;
  layerEl.innerHTML = '';
  if (!doodleKeys || !doodleKeys.length) return;

  doodleKeys.forEach((key, idx) => {
    const fn = DOODLE_LIB[key];
    if (!fn) return;

    const el = document.createElement('div');
    el.className = 'doodle-item';
    el.innerHTML = fn();

    let x = 10, y = 10, rot = 0;
    if (isLeft) {
      // Positions around the photo frame
      if (idx === 0)      { x = 5;  y = 5;  rot = -8; }
      else if (idx === 1) { x = 76; y = 6;  rot = 8; }
      else if (idx === 2) { x = 6;  y = 82; rot = 10; }
      else if (idx === 3) { x = 76; y = 80; rot = -10; }
      else if (idx === 4) { x = 40; y = 86; rot = 4; }
      else                { x = 80; y = 45; rot = -6; }
    } else {
      // Diverse positions across the writing page
      if (idx === 0)      { x = 4;  y = 4;  rot = -4; } // top left banner
      else if (idx === 1) { x = 80; y = 5;  rot = 12; } // top right crown/cat
      else if (idx === 2) { x = 82; y = 30; rot = -8; } // mid right margin
      else if (idx === 3) { x = 4;  y = 48; rot = 10; } // mid left margin
      else if (idx === 4) { x = 80; y = 68; rot = -6; } // lower right sticker
      else if (idx === 5) { x = 5;  y = 82; rot = 8; }  // bottom left
      else if (idx === 6) { x = 76; y = 84; rot = -10; } // bottom right
      else if (idx === 7) { x = 44; y = 86; rot = 0; }  // bottom center
      else                { x = 50; y = 6;  rot = 5; }
    }

    el.style.left = `${x}%`;
    el.style.top  = `${y}%`;
    el.style.transform = `rotate(${rot}deg)`;

    // Interactive bouncy sound
    el.addEventListener('click', () => {
      el.style.animation = 'doodle-bounce 0.4s ease';
      playChimeSound();
      setTimeout(() => { el.style.animation = ''; }, 450);
    });

    layerEl.appendChild(el);
  });
}

/* ══════════════════════════════════════════════════════════════
   11. INTERACTIVE BIRTHDAY CAKE
   ══════════════════════════════════════════════════════════════ */
function createInteractiveCakeWidget() {
  const widget = document.createElement('div');
  widget.className = 'birthday-cake-widget';
  widget.setAttribute('role', 'button');
  widget.setAttribute('aria-label', 'Click to blow out birthday candles and make a wish');

  widget.innerHTML = `
    ${DOODLE_LIB.cake()}
    <div class="cake-hint-pill" id="cake-hint">🎂 Click cake to make a wish & blow candles! ✨</div>
  `;

  let isBlownOut = false;
  widget.addEventListener('click', () => {
    const flames = widget.querySelectorAll('.candle-flame');
    const hint = widget.querySelector('#cake-hint');

    if (!isBlownOut) {
      flames.forEach(f => f.classList.add('blown-out'));
      isBlownOut = true;
      hint.textContent = '🎉 Wish Granted! You are the Best Bhai Ever! ✨ (Click to relight)';
      hint.style.color = '#c1121f';
      playChimeSound();
      triggerConfettiBurst();
    } else {
      flames.forEach(f => f.classList.remove('blown-out'));
      isBlownOut = false;
      hint.textContent = '🎂 Click cake to make a wish & blow candles! ✨';
      hint.style.color = '';
      playChimeSound();
    }
  });

  return widget;
}

/* ══════════════════════════════════════════════════════════════
   12. SPREAD RENDERER
   ══════════════════════════════════════════════════════════════ */
function renderSpread(idx) {
  const spread = SPREADS[idx];
  if (!spread) return;

  leftInner.innerHTML = '';
  rightInner.innerHTML = '';

  // 1. Photos on Left Page
  const photos = spread.photos || [];
  switch (spread.leftLayout) {
    case 'single-polaroid': {
      const ph = photos[0] || {};
      const el = createPhotoElement(ph.key, 'frame-polaroid', ph.label || '');
      el.style.transform = 'rotate(-1.8deg)';
      leftInner.appendChild(el);
      break;
    }
    case 'single-scrapbook': {
      const ph = photos[0] || {};
      const el = createPhotoElement(ph.key, 'frame-scrapbook', ph.label || '');
      el.style.transform = 'rotate(1.5deg)';
      leftInner.appendChild(el);
      break;
    }
    case 'single-elegant': {
      const ph = photos[0] || {};
      const el = createPhotoElement(ph.key, 'frame-elegant', ph.label || '');
      leftInner.appendChild(el);
      break;
    }
    case 'two-photo': {
      const div = document.createElement('div');
      div.className = 'two-photo';
      photos.slice(0, 2).forEach((ph, i) => {
        const el = createPhotoElement(ph.key, 'frame-polaroid', ph.label || '');
        el.style.transform = `rotate(${i === 0 ? -2 : 1.8}deg)`;
        div.appendChild(el);
      });
      leftInner.appendChild(div);
      break;
    }
    case 'four-collage': {
      const grid = document.createElement('div');
      grid.className = 'collage-grid';
      photos.slice(0, 4).forEach(ph => {
        grid.appendChild(createPhotoElement(ph.key, 'frame-scrapbook', ''));
      });
      leftInner.appendChild(grid);
      break;
    }
    default:
      break;
  }

  // 2. Birthday Cake Widget on Reveal & Final
  if (spread.isBirthdayReveal || spread.isFinal) {
    leftInner.appendChild(createInteractiveCakeWidget());
  }

  // 3. Final Page Glow Ring
  if (spread.isFinal) {
    const glow = document.createElement('div');
    glow.className = 'final-glow-ring';
    leftInner.appendChild(glow);
  }

  // 4. Writing & Text on Right Page
  if (spread.rightTitle) {
    const title = document.createElement('h2');
    title.className = 'spread-title';
    title.innerHTML = spread.rightTitle;
    rightInner.appendChild(title);

    const divider = document.createElement('div');
    divider.className = 'cover-divider';
    divider.style.width = '80px';
    divider.style.margin = '4px 0 8px';
    rightInner.appendChild(divider);
  }

  if (spread.rightBody) {
    const body = document.createElement('div');
    body.className = 'spread-body';
    body.innerHTML = spread.rightBody;
    rightInner.appendChild(body);
  }

  if (spread.rightEnd) {
    const end = document.createElement('div');
    end.innerHTML = spread.rightEnd;
    rightInner.appendChild(end);
  }

  // 5. Page Numbers
  leftPageNum.textContent  = `${idx * 2 + 1}`;
  rightPageNum.textContent = `${idx * 2 + 2}`;

  // 6. Doodles on BOTH sides
  renderDoodlesOnLayer(leftDoodles, spread.leftDoodles, true);
  renderDoodlesOnLayer(rightDoodles, spread.rightDoodles, false);

  // 7. Update Navigation
  updateNav();
  updateMobilePageView();
}

/* ══════════════════════════════════════════════════════════════
   13. 3D PAGE-TURN ANIMATION
   ══════════════════════════════════════════════════════════════ */
function turnPageForward(callback) {
  playPageFlipSound();
  const ov = pageTurnOv;
  ov.style.cssText = `
    position:absolute;
    left:calc(var(--page-w) + var(--spine-w));
    top:0;
    width:var(--page-w);
    height:100%;
    transform-origin: left center;
    transform-style: preserve-3d;
    z-index:100;
    transform: rotateY(0deg);
    transition: transform 0.65s cubic-bezier(0.4, 0, 0.2, 1);
    backface-visibility:hidden;
    display:block;
  `;

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    ov.style.display = 'none';
    ov.style.transform = 'rotateY(0deg)';
    callback();
  };

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ov.style.transform = 'rotateY(-180deg)';
    });
  });

  ov.addEventListener('transitionend', finish, { once: true });
  setTimeout(finish, 750);
}

function turnPageBack(callback) {
  playPageFlipSound();
  const ov = pageTurnOv;
  ov.style.cssText = `
    position:absolute;
    left:0;
    top:0;
    width:var(--page-w);
    height:100%;
    transform-origin: right center;
    transform-style: preserve-3d;
    z-index:100;
    transform: rotateY(0deg);
    transition: transform 0.65s cubic-bezier(0.4, 0, 0.2, 1);
    backface-visibility:hidden;
    display:block;
  `;

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    ov.style.display = 'none';
    ov.style.transform = 'rotateY(0deg)';
    callback();
  };

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ov.style.transform = 'rotateY(180deg)';
    });
  });

  ov.addEventListener('transitionend', finish, { once: true });
  setTimeout(finish, 750);
}

/* ══════════════════════════════════════════════════════════════
   14. NAVIGATION DISPATCH
   ══════════════════════════════════════════════════════════════ */
function goNext() {
  if (isAnimating) return;

  if (currentSpread >= SPREADS.length - 1) {
    isAnimating = true;
    backBtn.disabled = true;
    nextBtn.disabled = true;

    const safetyTimer = setTimeout(() => {
      isAnimating = false;
      closeToBackCover();
    }, 1000);

    turnPageForward(() => {
      clearTimeout(safetyTimer);
      isAnimating = false;
      closeToBackCover();
    });
    return;
  }

  isAnimating = true;
  backBtn.disabled = true;
  nextBtn.disabled = true;

  const safetyTimer = setTimeout(() => {
    isAnimating = false;
    updateNav();
  }, 1000);

  turnPageForward(() => {
    clearTimeout(safetyTimer);
    currentSpread++;
    renderSpread(currentSpread);
    isAnimating = false;
    updateNav();
    if (currentSpread === SPREADS.length - 1) {
      triggerFinalCelebration();
      playFinalBirthdaySong();
    }
  });
}

function goBack() {
  if (isAnimating || currentSpread <= 0) return;
  isAnimating = true;
  backBtn.disabled = true;
  nextBtn.disabled = true;

  if (currentSpread === SPREADS.length - 1) {
    finalSparkle.style.display = 'none';
    finalSparkle.innerHTML = '';
    stopFinalBirthdaySong();
    hasStartedAudio = false;
    startAudioAutomatically();
  }

  const safetyTimer = setTimeout(() => {
    isAnimating = false;
    updateNav();
  }, 1000);

  turnPageBack(() => {
    clearTimeout(safetyTimer);
    currentSpread--;
    renderSpread(currentSpread);
    isAnimating = false;
    updateNav();
  });
}

function updateNav() {
  backBtn.disabled = currentSpread === 0;
  nextBtn.disabled = false;
  pageIndicator.textContent = `Spread ${currentSpread + 1} of ${SPREADS.length}`;
  const pct = ((currentSpread + 1) / SPREADS.length) * 100;
  progressFill.style.width = `${pct}%`;
  progressWrap.setAttribute('aria-valuemax', SPREADS.length);
  progressWrap.setAttribute('aria-valuenow', currentSpread + 1);
}

/* ══════════════════════════════════════════════════════════════
   15. 3D COVER OPEN & CLOSE TRANSITIONS
   ══════════════════════════════════════════════════════════════ */
let isBookOpening = false;
function openBook() {
  if (isBookOpening) return;
  isBookOpening = true;

  stopFinalBirthdaySong();
  hasStartedAudio = false;
  try { enterFullScreenAutomatically(); } catch (e) {}
  try { startAudioAutomatically(); } catch (e) {}
  try { playPageFlipSound(); } catch (e) {}
  try { playChimeSound(); } catch (e) {}

  const cover = $('cover-screen');
  const backCover = $('back-cover-screen');
  const cover3D = $('book-cover-3d');
  const reader = $('book-reader');

  if (backCover) {
    backCover.classList.remove('active');
    backCover.style.display = 'none';
  }

  if (cover3D) {
    cover3D.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.7s ease';
    cover3D.style.transform = 'rotateY(-140deg) scale(0.95)';
    cover3D.style.opacity = '0';
  }

  setTimeout(() => {
    if (cover) {
      cover.classList.add('hidden');
      cover.style.display = 'none';
    }
    if (reader) {
      reader.classList.add('active');
      reader.style.display = 'flex';
    }
    currentSpread = 0;
    renderSpread(0);
    isBookOpening = false;
  }, 450);
}
window.openBook = openBook;

function closeBook() {
  playPageFlipSound();
  stopFinalBirthdaySong();
  hasStartedAudio = false;
  startAudioAutomatically();
  const cover = $('cover-screen');
  const backCover = $('back-cover-screen');
  const cover3D = $('book-cover-3d');
  const reader = $('book-reader');

  if (finalSparkle) {
    finalSparkle.style.display = 'none';
    finalSparkle.innerHTML = '';
  }

  if (backCover) {
    backCover.classList.remove('active');
    backCover.style.display = 'none';
  }

  if (reader) {
    reader.classList.remove('active');
    reader.style.display = 'none';
  }

  if (cover) {
    cover.classList.remove('hidden');
    cover.style.display = 'flex';
  }

  if (cover3D) {
    cover3D.style.transition = 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.6s ease';
    cover3D.style.transform = 'rotateY(-8deg) rotateX(3deg) scale(1)';
    cover3D.style.opacity = '1';
  }
}

function closeToBackCover() {
  playPageFlipSound();
  const bdayAudio = $('final-bday-audio');
  if (bdayAudio && !bdayAudio.paused) {
    try { bdayAudio.volume = 0.55; } catch (e) {}
  }
  const cover = $('cover-screen');
  const backCover = $('back-cover-screen');
  const backCover3D = $('book-back-cover-3d');
  const reader = $('book-reader');

  if (finalSparkle) {
    finalSparkle.style.display = 'none';
    finalSparkle.innerHTML = '';
  }

  if (cover) {
    cover.classList.add('hidden');
    cover.style.display = 'none';
  }

  if (reader) {
    reader.classList.remove('active');
    reader.style.display = 'none';
  }

  if (backCover) {
    backCover.classList.add('active');
    backCover.style.display = 'flex';
  }

  if (backCover3D) {
    backCover3D.style.transition = 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.6s ease';
    backCover3D.style.transform = 'rotateY(8deg) rotateX(3deg) scale(1)';
    backCover3D.style.opacity = '1';
  }
}

/* ══════════════════════════════════════════════════════════════
   16. CELEBRATION EFFECTS
   ══════════════════════════════════════════════════════════════ */
function triggerConfettiBurst() {
  const container = finalSparkle;
  container.style.display = 'block';

  const colors = ['#ffd700', '#d4b26f', '#40916c', '#74c69d', '#e07a5f', '#c1121f'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-particle';
    const size = Math.random() * 8 + 4;
    p.style.cssText = `
      left:${Math.random() * 90 + 5}%;
      top:10%;
      width:${size}px;
      height:${size * (Math.random() > 0.5 ? 1 : 2)}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
      animation: confetti-fall ${2.5 + Math.random() * 3}s linear forwards;
    `;
    container.appendChild(p);
  }

  setTimeout(() => {
    container.innerHTML = '';
    container.style.display = 'none';
  }, 4000);
}

function triggerFinalCelebration() {
  playChimeSound();
  const container = finalSparkle;
  container.style.display = 'block';
  container.innerHTML = '';

  const colors = ['#ffd700', '#d4b26f', '#40916c', '#74c69d', '#e07a5f', '#c1121f', '#fff'];

  for (let i = 0; i < 90; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-particle';
    const size = Math.random() * 10 + 4;
    p.style.cssText = `
      left:${Math.random() * 100}%;
      width:${size}px;
      height:${size * (Math.random() > 0.5 ? 1 : 2.5)}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
      animation-duration:${3 + Math.random() * 4}s;
      animation-delay:${Math.random() * 1.5}s;
    `;
    container.appendChild(p);
  }

  for (let i = 0; i < 24; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle-star';
    s.textContent = ['✦', '✨', '⭐', '🌟', '💫', '👑'][Math.floor(Math.random() * 6)];
    s.style.cssText = `
      left:${Math.random() * 90 + 5}%;
      top:${Math.random() * 80 + 10}%;
      font-size:${16 + Math.random() * 20}px;
      animation-duration:${1.5 + Math.random() * 2}s;
      animation-delay:${Math.random() * 1.5}s;
    `;
    container.appendChild(s);
  }

  setTimeout(() => {
    container.style.display = 'none';
    container.innerHTML = '';
  }, 9000);
}

/* ══════════════════════════════════════════════════════════════
   17. MOBILE VIEW
   ══════════════════════════════════════════════════════════════ */
function updateMobilePageView() {
  if (!isMobile) {
    spreadCont.classList.remove('show-left', 'show-right');
    if (mobileToggle) mobileToggle.style.display = 'none';
    pageLeft.style.display = '';
    pageRight.style.display = '';
    return;
  }

  if (mobileToggle) mobileToggle.style.display = 'flex';
  if (showingLeft) {
    spreadCont.classList.add('show-left');
    spreadCont.classList.remove('show-right');
    togglePhoto.classList.add('active');
    toggleMessage.classList.remove('active');
    togglePhoto.setAttribute('aria-pressed', 'true');
    toggleMessage.setAttribute('aria-pressed', 'false');
  } else {
    spreadCont.classList.remove('show-left');
    spreadCont.classList.add('show-right');
    toggleMessage.classList.add('active');
    togglePhoto.classList.remove('active');
    togglePhoto.setAttribute('aria-pressed', 'false');
    toggleMessage.setAttribute('aria-pressed', 'true');
  }
}

/* ══════════════════════════════════════════════════════════════
   18. EVENT LISTENERS
   ══════════════════════════════════════════════════════════════ */
function setupEvents() {
  // Start audio & fullscreen on any first click
  document.addEventListener('click', () => {
    startAudioAutomatically();
  }, { once: true });

  $('open-book-btn').addEventListener('click', openBook);
  const backCover3D = $('book-back-cover-3d');
  if (backCover3D) {
    backCover3D.addEventListener('click', closeBook);
    backCover3D.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        closeBook();
      }
    });
  }
  nextBtn.addEventListener('click', goNext);
  backBtn.addEventListener('click', goBack);

  if (closeCoverBtn) closeCoverBtn.addEventListener('click', closeBook);

  if (curlHintRight) curlHintRight.addEventListener('click', goNext);
  if (curlHintLeft) curlHintLeft.addEventListener('click', goBack);

  if (togglePhoto) {
    togglePhoto.addEventListener('click', () => {
      showingLeft = true;
      updateMobilePageView();
    });
  }
  if (toggleMessage) {
    toggleMessage.addEventListener('click', () => {
      showingLeft = false;
      updateMobilePageView();
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    startAudioAutomatically();

    if (!bookReader.classList.contains('active')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goNext();
    }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goBack();
    }
    if (e.key === 'Escape') {
      closeBook();
    }
  });

  window.addEventListener('resize', () => {
    const wasMobile = isMobile;
    isMobile = window.innerWidth <= 768;
    if (wasMobile !== isMobile) updateMobilePageView();
  });
}

/* ══════════════════════════════════════════════════════════════
   19. INITIALIZATION
   ══════════════════════════════════════════════════════════════ */
function init() {
  document.documentElement.setAttribute('data-theme', 'emerald');
  preloadBookImages();
  initBgStars();
  setupEvents();
  pageTurnOv.style.display = 'none';
}

init();