/** Marketing content blocks. Every claim here must stay accurate for Solid IPTV. */

export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Live sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from many leagues', text: 'Club leagues, cup nights and national-team weeks sit in their own groups, and the guide shows kick-off times ahead of the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'American sport, game by game', text: 'Basketball, hockey, baseball and gridiron are listed by network and by fixture, so a busy evening is easy to scan.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Race weekends, boxing cards and MMA events are grouped together and appear when the event is on air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'Recent releases and older favourites are spread across 200,000+ VOD titles, with a poster, a rating and a short synopsis on each.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series by season', text: 'Every series is split into seasons and episodes, so you can begin at the pilot or return to the exact episode you left.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Ultra HD shelves', text: '4K channels and titles are collected in one place, with Full HD copies close by for older screens and slower connections.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'Continuous news', text: 'Domestic and international news channels run all day, from the first morning bulletin to late breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big national networks and their local stations are grouped by city, each showing what is airing now and what comes next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music, cooking', text: 'Nature, travel, food, reality and music channels fill the evenings when there is no big match on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ programming have separate groups, and many player apps can lock them away from adult sections with a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and family-friendly titles in the VOD library make a ready-made Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia help households that follow more than one language.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Prefer to test first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Send the order on WhatsApp', text: 'Your selection becomes a pre-written message. When payment is settled, your [login details](/support/getting-started/#login-details) come back in the same chat.', href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Install the app and play', text: 'Open the [guide for your device](/installation/), enter the login and the line-up loads. The team is on WhatsApp if anything blocks you.', href: '/installation/', cta: 'Find your guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'sl-01': [1920, 958], 'sl-02': [1920, 951], 'sl-03': [1920, 955], 'sl-04': [1920, 949], 'sl-05': [1920, 952],
  'sl-06': [1920, 959], 'sl-07': [1920, 947], 'sl-08': [1920, 946], 'sl-09': [1920, 920], 'sl-10': [1920, 925],
  'sl-11': [1920, 950], 'sl-12': [1920, 974],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'us-news-group', tag: 'US channels', image: S('sl-01'), title: 'A US channel group', text: 'A group of American channels on the left and a live feed on the right, with the programme panel underneath.' },
  { id: 'match-live', tag: 'Football', image: S('sl-02'), title: 'A football match in progress', text: 'A live league game playing in the preview window, with the sports channel list beside it.' },
  { id: 'news-live', tag: 'News', image: S('sl-03'), title: 'Breaking-news coverage', text: 'A news channel on air with an on-screen report, in the same window as the channel list.' },
  { id: 'baseball', tag: 'Baseball', image: S('sl-04'), title: 'Baseball package', text: 'Every baseball game listed on its own line, with a pitcher shown in the player.' },
  { id: 'basketball', tag: 'Basketball', image: S('sl-05'), title: 'Basketball fixtures', text: 'Basketball games named by teams, with a live game and its scoreboard playing.' },
  { id: 'gridiron', tag: 'American football', image: S('sl-06'), title: 'Gridiron on a sports network', text: 'A gridiron game on screen while other fixtures stay listed in the group.' },
  { id: 'movie-1', tag: 'Movies', image: S('sl-07'), title: 'A film playing from VOD', text: 'An on-demand film in the player with its title, timeline and controls.' },
  { id: 'movie-2', tag: 'Movies', image: S('sl-08'), title: 'Another VOD feature', text: 'A recent film playing full window, with the progress bar and volume controls shown.' },
  { id: 'posters', tag: 'VOD shelf', image: S('sl-09'), title: 'A poster shelf', text: 'A grid of film posters in a Spanish-language VOD category, sorted by date added.' },
  { id: 'replay', tag: 'Football', image: S('sl-10'), title: 'Match replay channel', text: 'A replay channel showing a league match, with the replay group in the list.' },
  { id: 'nl-news', tag: 'Dutch news', image: S('sl-11'), title: 'News from the Netherlands', text: 'A Dutch-language news programme playing, next to a European channel group.' },
  { id: 'match-2', tag: 'Football', image: S('sl-12'), title: 'Another live match', text: 'A football game in the Spanish-language sports group, a player at the corner flag in view.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Sharp 4K where it exists', text: 'Many channels and titles stream in 4K and the rest in Full HD. What you see also depends on your device and [your connection speed](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'An EPG that fills in', text: 'Supported apps show the [programme guide](/support/troubleshooting/#blank-guide), so you can see tonight’s schedule at a glance.' },
  { icon: 'devices', title: 'No extra hardware', text: 'Add a player app to a [screen you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG', text: 'Three login formats cover almost every app. [Getting started](/support/getting-started/#login-details) explains which one suits yours.' },
  { icon: 'grid', title: 'Groups that make sense', text: 'Channels are sorted by genre and country, which keeps the [line-up](/channels/) quick to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Install on as many devices as you like. The [screens on your plan](/pricing/) decide how many play at once.' },
  { icon: 'chat', title: 'A person replies', text: 'Write to the [support team](/support/) at any hour and someone checks your setup with you.' },
  { icon: 'gift', title: 'Test it first', text: 'Ask for a [free trial](/free-trial/) and see how it runs on your own television and internet line.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Trial before payment', text: 'Watch Solid IPTV on your own screen through a [free trial](/free-trial/) before you spend anything.' },
  { icon: 'plans', title: 'Clear pricing', text: 'Every [plan](/pricing/) lists its total, its length and its screens. No contract and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) covers 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels from every part of the world.' },
];

/** Region tiles for the home page (replaces a poster strip on this site). */
export const regions = [
  { title: 'USA', text: 'Local network stations by city, the main US sports networks and game-by-game channels for the major leagues.' },
  { title: 'Canada', text: 'Canadian networks and sports, plus the US feeds many households already follow, in English and French groups.' },
  { title: 'Europe', text: 'National channels, league football and news from across the continent, grouped by country and language.' },
];
