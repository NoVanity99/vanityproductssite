// Every product on the site is defined here, and only here.
//
// To add a product: copy one entry, give it a new `slug`, and put its icon in
// public/icons/ and its screenshots in public/screenshots/<slug>/.
// The home page card, the header link, the product page, the download buttons
// and the social preview image are all built from this list.

export type DeviceFrame = "desktop" | "phone" | "tv";

export type Screenshot = {
  /** Path under public/. Any image type works (PNG, JPG, WebP). */
  src: string;
  /** The device frame drawn around the image. */
  frame: DeviceFrame;
  /** Describes the image for screen readers. */
  alt: string;
  /** Short text shown under the frame. */
  caption: string;
};

export type Product = {
  /** The page address: /<slug> */
  slug: string;
  name: string;
  /** Short label for the header. */
  navLabel: string;
  tagline: string;
  description: string;
  /** GitHub repository as "owner/name". Downloads come from its latest release. */
  repo: string;
  /** Path under public/. */
  icon: string;
  /**
   * The product's colour. `accent` fills buttons (white text sits on it), and
   * `accentOnDark` is the lighter tint used for coloured text in dark mode.
   */
  accent: string;
  accentOnDark: string;
  features: { title: string; text: string }[];
  screenshots: Screenshot[];
};

export const site = {
  name: "Vanity",
  title: "Vanity – apps for play, music, movies and your home screen",
  description:
    "Vanity Launcher, Vanity Player, VanityTV and Vanity Wallpaper. Free apps with no ads and no tracking. Download the latest version of each for your device.",
  github: "https://github.com/NoVanity99",
};

export const products: Product[] = [
  {
    slug: "launcher",
    name: "Vanity Launcher",
    navLabel: "Launcher",
    tagline: "Every game you own, in one library.",
    description:
      "Vanity Launcher finds the games from Steam, Epic, GOG, EA, Ubisoft and your own folders and puts them in one cover-art library. Press Play and it starts the game, keeps track of your time, and stays out of the way.",
    repo: "NoVanity99/Vanity",
    icon: "/icons/launcher.svg",
    accent: "#D93A2B",
    accentOnDark: "#FF7A6B",
    features: [
      {
        title: "One library",
        text: "Steam, Epic, GOG, EA, Ubisoft and custom folders on a PC, and every installed game on an Android phone.",
      },
      {
        title: "Playtime and stats",
        text: "Totals, streaks, a 14-day chart, your most played games, and a year-in-review you can play back as a story.",
      },
      {
        title: "Big Picture mode",
        text: "A full-screen couch view built for a controller, with play, ratings and details all reachable from the d-pad.",
      },
      {
        title: "Help choosing",
        text: "Tell Vibe Check how much time you have and your mood, and it suggests three games from your library with reasons.",
      },
      {
        title: "Make it yours",
        text: "Collections, 15 colour themes, 25 fonts, and your own artwork for any game.",
      },
      {
        title: "Always up to date",
        text: "Installed copies check for a new version by themselves and update in the background.",
      },
    ],
    screenshots: [
      {
        src: "/screenshots/launcher/library.png",
        frame: "desktop",
        alt: "The Vanity Launcher library: a grid of game covers with a sidebar of collections.",
        caption: "Library",
      },
      {
        src: "/screenshots/launcher/game.png",
        frame: "desktop",
        alt: "A game page in Vanity Launcher with a Play button, playtime and details.",
        caption: "Game page",
      },
      {
        src: "/screenshots/launcher/stats.png",
        frame: "desktop",
        alt: "The Stats page in Vanity Launcher with a 14-day playtime chart and most played games.",
        caption: "Stats",
      },
    ],
  },
  {
    slug: "player",
    name: "Vanity Player",
    navLabel: "Player",
    tagline: "Your music, streamed or saved for offline.",
    description:
      "Vanity Player streams your own music library from the cloud and downloads the songs you want to keep with you. It looks and feels like a streaming app, with no ads and no analytics.",
    repo: "NoVanity99/Music-Player",
    icon: "/icons/player.svg",
    accent: "#7A3FE0",
    accentOnDark: "#B49CFF",
    features: [
      {
        title: "Stream and download",
        text: "Play straight from your cloud library, or download songs to listen with no connection.",
      },
      {
        title: "Phone and desktop",
        text: "Bottom tabs and a mini player on a phone. A sidebar, player bar and a queue and lyrics panel on a wide window.",
      },
      {
        title: "Made for you",
        text: "Daily mixes such as Forgotten favorites, Deep cuts, Time machine and Never played, built from your own listening.",
      },
      {
        title: "Your stats",
        text: "Time listened, plays, streaks and your top artists, songs and albums for 7 days, 30 days or all time.",
      },
      {
        title: "The details",
        text: "An Up Next queue, crossfade, playback speed, a sleep timer that fades out, and synced lyrics.",
      },
      {
        title: "Private by design",
        text: "No ads and no analytics. The app updates itself from signed, checksummed downloads.",
      },
    ],
    screenshots: [
      {
        src: "/screenshots/player/desktop-home.png",
        frame: "desktop",
        alt: "Vanity Player on a desktop: the Home page with daily mixes, a sidebar and a player bar.",
        caption: "Home on desktop",
      },
      {
        src: "/screenshots/player/phone-now-playing.png",
        frame: "phone",
        alt: "The Now Playing screen in Vanity Player on a phone, with album art and playback controls.",
        caption: "Now Playing",
      },
      {
        src: "/screenshots/player/phone-library.png",
        frame: "phone",
        alt: "The Library tab in Vanity Player on a phone, showing playlists and downloaded songs.",
        caption: "Library",
      },
    ],
  },
  {
    slug: "tv",
    name: "VanityTV",
    navLabel: "TV",
    tagline: "Your movies and shows, on every screen.",
    description:
      "VanityTV plays the movies and TV shows on your own Jellyfin server, with an interface made for the couch. Pick up where you left off on the TV, a computer or your phone.",
    repo: "NoVanity99/VanityTV",
    icon: "/icons/tv.svg",
    accent: "#2563EB",
    accentOnDark: "#7CB0FF",
    features: [
      {
        title: "Your own library",
        text: "Connects to your Jellyfin server and shows your movies and shows with their artwork and details.",
      },
      {
        title: "Continue watching",
        text: "Your progress is saved to the server as you watch, so every screen knows where you stopped.",
      },
      {
        title: "Made for a remote",
        text: "Every screen works with arrow keys, Enter and Back, and the media keys on TV remotes are supported.",
      },
      {
        title: "Next up",
        text: "The next episode of each show you follow is waiting on the Home screen.",
      },
      {
        title: "Search",
        text: "Find a movie, a show or an episode across all your libraries.",
      },
      {
        title: "Runs on older TVs",
        text: "Built to work on TV browsers from several years ago, not only the newest ones.",
      },
    ],
    screenshots: [
      {
        src: "/screenshots/tv/tv-home.png",
        frame: "tv",
        alt: "The VanityTV Home screen on a television with a Continue watching row.",
        caption: "Home on a TV",
      },
      {
        src: "/screenshots/tv/tv-details.png",
        frame: "tv",
        alt: "A movie page in VanityTV on a television with Play and Resume buttons.",
        caption: "Movie page",
      },
      {
        src: "/screenshots/tv/phone-home.png",
        frame: "phone",
        alt: "The VanityTV Home screen on a phone.",
        caption: "Home on a phone",
      },
    ],
  },
  {
    slug: "wallpaper",
    name: "Vanity Wallpaper",
    navLabel: "Wallpaper",
    tagline: "Live wallpapers that react to your touch.",
    description:
      "Vanity Wallpaper is a collection of 50 original animated wallpapers. Each one is drawn live, so it is sharp on any screen, loops forever and takes a few kilobytes. Change the colours and the speed until it is yours.",
    repo: "NoVanity99/Wallpapers",
    icon: "/icons/wallpaper.svg",
    accent: "#0E7C70",
    accentOnDark: "#4FD1C0",
    features: [
      {
        title: "50 originals",
        text: "Abstract, Space, Nature, Neon, Minimal and Retro, with live previews, search and category filters.",
      },
      {
        title: "Customize everything",
        text: "Colours, speed, brightness, contrast and each wallpaper's own sliders. Changes apply live.",
      },
      {
        title: "Touch reactive",
        text: "Most wallpapers ripple, scatter or glow where you touch them. You can switch that off.",
      },
      {
        title: "Home, lock or both",
        text: "Set a wallpaper for the home screen, the lock screen, or a different one for each.",
      },
      {
        title: "Easy on the battery",
        text: "A wallpaper only draws while you can see it, and battery saver freezes it when power is low.",
      },
      {
        title: "No ads, no tracking",
        text: "New wallpapers arrive in the catalog without an app update.",
      },
    ],
    screenshots: [
      {
        src: "/screenshots/wallpaper/phone-browse.png",
        frame: "phone",
        alt: "The Browse tab in Vanity Wallpaper showing a grid of animated wallpapers by category.",
        caption: "Browse",
      },
      {
        src: "/screenshots/wallpaper/phone-preview.png",
        frame: "phone",
        alt: "A full-screen wallpaper preview with Download and Set as Wallpaper buttons.",
        caption: "Preview",
      },
      {
        src: "/screenshots/wallpaper/phone-customize.png",
        frame: "phone",
        alt: "The Customize panel with colour swatches and sliders over a live wallpaper.",
        caption: "Customize",
      },
      {
        src: "/screenshots/wallpaper/desktop-browse.png",
        frame: "desktop",
        alt: "The wallpaper catalog shown in a desktop window.",
        caption: "The catalog",
      },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
