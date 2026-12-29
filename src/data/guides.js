import { devices } from './devices';

/**
 * Install guides, one per supported device. The steps stay app-neutral: the
 * Solid IPTV team says which login type applies (Xtream Codes, M3U link or MAG portal)
 * and which player runs best on each customer's hardware.
 */

const loginStep = {
  title: 'Type in your login',
  body: 'Enter the [login type](/support/getting-started/#login-details) we sent you: Xtream Codes (server address, username and password) or an M3U link. Go slowly, because logins are case-sensitive and a stray space after the password causes most “login failed” errors.',
};

const firstLoadStep = {
  title: 'Wait for the first load, then star favourites',
  body: 'The first sign-in pulls down the channel list and the TV guide, which can take a minute or two. Open a group, start a channel and mark the ones you watch every day as favourites.',
};

const sharedRequirements = [
  'An active Solid IPTV plan or free trial, plus the login we sent on WhatsApp',
  'A steady internet line (on a TV, a network cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Type the details by hand rather than pasting them. Check capitals, zero against the letter O, and that the server address starts with “http://” and ends with its port. Still refused? Send a screenshot via the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: 'Restart the device and the router, use a cable where possible and pause any big downloads. Also make sure you stay within the screen limit of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) lists every check in order.',
  },
  {
    q: 'The TV guide shows nothing',
    a: 'Guide data may arrive a few minutes after the first sign-in. If it stays blank, look for “Refresh EPG” or “Update guide” in the app settings, or follow the [blank guide fix](/support/troubleshooting/#blank-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns nearly any HDMI television into a Solid IPTV screen. Install one player from the Amazon Appstore, add your [login](/support/getting-started/#login-details) a single time and the channel list is ready whenever the TV comes on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV that is signed in to an Amazon account'],
    steps: [
      { title: 'Use Find, then Search', body: 'On the Fire TV home screen, move to Find and pick Search. You can also hold the microphone button and say the name of the player our team suggested.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait until the button says Open. If you are unsure which player to choose, [ask us](/contact/) first.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player stutters or quits on its own', a: 'Go to Settings, Applications, Manage Installed Applications, select the player, then Clear cache and Force stop. After that restart through Settings, My Fire TV, Restart. A stick with almost no free space is the usual culprit, so remove apps you never open.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and the NVIDIA Shield all install players directly from Google Play. Once you are signed in it behaves like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device that is signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, go to the Apps tab and choose Search for apps. Older Android TV models start the Play Store from the row of apps.' },
      { title: 'Install the player', body: 'Search for the player our team named (see [getting started](/support/getting-started/)), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its start logo', a: 'Open Settings, Apps, choose the player and clear its cache and its storage. Restart via Settings, System, Restart and sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen, and its store carries several IPTV players. Some take your Solid IPTV login right on the TV, while others display a device code that you activate on the player’s own website. [LG owners](/installation/lg-tv/) take almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on the remote, open Apps and use the magnifier to look up the player our team mentioned.' },
      { title: 'Install and open it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or log in', body: 'For apps with a device code, open the player’s website on a phone or computer, enter the code and add your M3U link or Xtream details. Other apps let you log in directly on the TV. You can also pass the code to the [team](/contact/) for a check.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'App lists vary with country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs use webOS and the LG Content Store. Install a player from there and Solid IPTV plays on the television itself with no extra box. The steps resemble those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label just Apps.' },
      { title: 'Install the player', body: 'Search for the player we suggested, select Install and launch it from the home bar once it finishes.' },
      { title: 'Register the TV or log in', body: 'If the app displays a MAC address or device key, register it together with your playlist on the player’s website. If not, type your login straight into the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture menu and connect a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) shows why a wired link holds up better.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Solid IPTV runs inside an App Store player that you drive with the Siri Remote, which makes one of the neatest living-room setups. Other screens are covered in the [install guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS'],
    steps: [
      { title: 'Launch the App Store', body: 'From the home screen, open the App Store and pick Search.' },
      { title: 'Get the player', body: 'Find the player we named, select Get and open it when the download completes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app refuses to open after a tvOS update', a: 'Hold the TV button and choose Restart, or use Settings, System, Restart. If that does not help, delete and reinstall the app, then [let us know](/contact/) if it comes back.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads Solid IPTV from a portal that identifies the box by its MAC address. We attach the box to your plan and send a [portal address](/support/getting-started/#login-details) for you to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the label under the box (it usually begins 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the label [on WhatsApp](/contact/). We link it to your plan and reply with your portal URL.' },
      { title: 'Go to the portal settings', body: 'On the box, open Settings, System settings, Servers, Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “Solid IPTV”, enter the portal URL exactly as we sent it and press OK.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The channel list loads while it starts.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows at start-up', a: 'Compare the MAC address you sent with the label one character at a time, check the portal URL for typing mistakes and restart. The [login help](/support/getting-started/#login-details) explains how portals work.' },
    ],
  },
  iphone: {
    intro: 'With a player from the App Store, Solid IPTV travels with your iPhone or iPad: the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Playback stops on mobile data', a: 'Open Settings, Mobile Data (Cellular) and let the player use data. Live TV eats a lot of it, so the [buffering guide](/blog/fix-iptv-buffering/) has tips for keeping usage down.' },
    ],
  },
  android: {
    intro: 'Google Play offers many IPTV players for Android phones and tablets, so Solid IPTV can go anywhere you have a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback ends when the screen switches off', a: 'Open Settings, Apps, choose your player, then Battery, and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On Windows, use an IPTV player from the Microsoft Store or load your playlist into a media player such as VLC. The [Mac guide](/installation/mac/) is nearly the same.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media, Open Network Stream, paste your [M3U link](/support/getting-started/#login-details) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to show the whole playlist. A dedicated IPTV player adds groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'VLC only plays a single channel', a: 'Open View, Playlist (Ctrl + L) to list every channel and move between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Solid IPTV in a native Mac App Store player or open the playlist in VLC, the same idea as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we recommended from the Mac App Store, or get VLC from its official site.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your login. In VLC, choose File, Open Network, paste your [M3U link](/support/getting-started/#login-details) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app from opening', a: 'Software from outside the App Store may need approval under System Settings, Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player should I use on ${d.short}?`,
          a: 'Player apps change often, so the [Solid IPTV team](/contact/) names one that runs well on your exact model right now. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Is one plan enough for ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you own. How many can stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
