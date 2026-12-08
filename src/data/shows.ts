import type { GenreCategory, MediaItem } from '../types/media';
import { CURATED_MOVIES, HERO_FEATURED_MOVIES, LATEST_RELEASES } from './movies';

const DEMO_STREAMS = {
  sintel: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  tearsOfSteel: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  elephantsDream: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  bigBuckBunny: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
};

export const CURATED_SHOWS: MediaItem[] = [
  {
    id: 'peaky-blinders',
    tmdbId: 60574,
    type: 'tv',
    title: 'Peaky Blinders',
    year: 2013,
    rating: 8.8,
    genres: ['Crime', 'Drama'],
    seasons: 6,
    episodesCount: 36,
    description:
      'A gangster family epic set in 1900s England, centering on a gang who sew razor blades in the peaks of their caps, and their fierce boss Tommy Shelby.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/w780/wiE9doxiLwq3WCGamDIOb2PqBqc.jpg',
    trailerYoutubeId: 'oVzVdvGIC7U',
    demoVideoUrl: DEMO_STREAMS.tearsOfSteel,
    directorOrCreator: 'Steven Knight',
    maturityRating: 'TV-MA',
    episodes: [
      { number: 1, title: 'Episode 1', duration: '57m', synopsis: 'Thomas Shelby plans to fix a horse race in 1919 Birmingham while a stolen cache of guns draws Inspector Campbell.' },
      { number: 2, title: 'Episode 2', duration: '58m', synopsis: 'Tommy meets Inspector Campbell to strike a dangerous bargain while expanding the Shelby betting empire.' },
      { number: 3, title: 'Episode 3', duration: '55m', synopsis: 'Tommy invites Grace to Cheltenham races as tensions escalate with Billy Kimber.' },
    ],
  },
  {
    id: 'loki',
    tmdbId: 84958,
    type: 'tv',
    title: 'Loki',
    year: 2021,
    rating: 8.2,
    genres: ['Sci-Fi', 'Fantasy', 'Adventure'],
    seasons: 2,
    episodesCount: 12,
    description:
      'After stealing the Tesseract during the events of Avengers: Endgame, an alternate version of Loki is brought to the mysterious Time Variance Authority.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/voHUmluYmKyleFkTu3lOXQG702u.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/w780/q3jHCb4dMfYF6ojikKuHd6LscxC.jpg',
    trailerYoutubeId: 'nW948Va-l10',
    demoVideoUrl: DEMO_STREAMS.elephantsDream,
    directorOrCreator: 'Michael Waldron',
    maturityRating: 'TV-14',
    episodes: [
      { number: 1, title: 'Glorious Purpose', duration: '52m', synopsis: 'Loki finds himself standing before the Time Variance Authority after picking up the Tesseract.' },
      { number: 2, title: 'The Variant', duration: '54m', synopsis: 'Mobius puts Loki to work tracking a dangerous fugitive variant across shattered timelines.' },
    ],
  },
  {
    id: 'breaking-bad',
    tmdbId: 1396,
    type: 'tv',
    title: 'Breaking Bad',
    year: 2008,
    rating: 9.5,
    genres: ['Crime', 'Drama', 'Thriller'],
    seasons: 5,
    episodesCount: 62,
    description:
      'A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family’s future.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/w780/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg',
    trailerYoutubeId: 'HhesaQXLuRY',
    demoVideoUrl: DEMO_STREAMS.tearsOfSteel,
    directorOrCreator: 'Vince Gilligan',
    maturityRating: 'TV-MA',
  },
  {
    id: 'chronicles-of-narnia',
    tmdbId: 411,
    type: 'tv',
    title: 'The Chronicles of Narnia',
    year: 2024,
    rating: 8.1,
    genres: ['Fantasy', 'Adventure', 'Mystery'],
    seasons: 3,
    episodesCount: 24,
    description:
      'Step through the wardrobe into a magical realm locked in eternal winter, where four siblings unite with the noble lion Aslan to fulfill an ancient prophecy.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/iREd0rNCjYdf5Ar0vfaW32yrkm.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/w780/2u7zbn8EudG6kLlBzUYqP8RyFU4.jpg',
    trailerYoutubeId: 'usEkWKBbz0w',
    demoVideoUrl: DEMO_STREAMS.sintel,
    directorOrCreator: 'Andrew Adamson',
    maturityRating: 'TV-PG',
  },
  {
    id: 'money-heist',
    tmdbId: 71446,
    type: 'tv',
    title: 'Money Heist',
    year: 2017,
    rating: 8.2,
    genres: ['Crime', 'Drama', 'Thriller'],
    seasons: 5,
    episodesCount: 41,
    description:
      'To carry out the biggest heist in history, a mysterious man called The Professor recruits a band of eight robbers who have a single characteristic: none of them has anything to lose.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/original/xGexTKCJDkl12dTW4YCBDXWb1AD.jpg',
    trailerYoutubeId: '_InqQJRqGW4',
    demoVideoUrl: DEMO_STREAMS.tearsOfSteel,
    directorOrCreator: 'Álex Pina',
    maturityRating: 'TV-MA',
  },
  {
    id: 'attack-on-titan',
    tmdbId: 1429,
    type: 'tv',
    title: 'Attack on Titan',
    year: 2013,
    rating: 8.7,
    genres: ['Action', 'Adventure', 'Fantasy'],
    seasons: 4,
    episodesCount: 89,
    description:
      'Several hundred years ago, humans were nearly exterminated by Titans. Eren Yeager vows to cleanse the earth of every last Titan after tragedy strikes his hometown.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/w780/rqbCbjB19amtOtFQbb3K2lgm2zv.jpg',
    trailerYoutubeId: 'MGRm4IzK1SQ',
    demoVideoUrl: DEMO_STREAMS.sintel,
    directorOrCreator: 'Hajime Isayama',
    maturityRating: 'TV-MA',
  },
  {
    id: 'stranger-things',
    tmdbId: 66732,
    type: 'tv',
    title: 'Stranger Things',
    year: 2016,
    rating: 8.6,
    genres: ['Mystery', 'Sci-Fi', 'Drama'],
    seasons: 4,
    episodesCount: 34,
    description:
      'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/w780/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
    trailerYoutubeId: 'b9EkMc79ZSU',
    demoVideoUrl: DEMO_STREAMS.elephantsDream,
    directorOrCreator: 'The Duffer Brothers',
    maturityRating: 'TV-14',
  },
  {
    id: 'one-piece',
    tmdbId: 111110,
    type: 'tv',
    title: 'One Piece',
    year: 2023,
    rating: 8.3,
    genres: ['Adventure', 'Action', 'Fantasy'],
    seasons: 1,
    episodesCount: 8,
    description:
      'With his straw hat and ragtag crew, young pirate Monkey D. Luffy goes on an epic voyage for treasure in this live-action adaptation of the popular manga.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/rVX05xRKS5JhEYQFObCi4lAnZT4.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/original/qD211Hb5XwFxrszzBBe5EUYJerh.jpg',
    trailerYoutubeId: 'Ades3pQbeh8',
    demoVideoUrl: DEMO_STREAMS.bigBuckBunny,
    directorOrCreator: 'Matt Owens & Steven Maeda',
    maturityRating: 'TV-14',
  },
  {
    id: 'the-witcher',
    tmdbId: 71912,
    type: 'tv',
    title: 'The Witcher',
    year: 2019,
    rating: 8.1,
    genres: ['Fantasy', 'Action', 'Adventure'],
    seasons: 3,
    episodesCount: 24,
    description:
      'Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/w780/jBJWaqoSCiARWtfV0GlqHrcdidd.jpg',
    trailerYoutubeId: 'ndl1W4ltcmg',
    demoVideoUrl: DEMO_STREAMS.sintel,
    directorOrCreator: 'Lauren Schmidt Hissrich',
    maturityRating: 'TV-MA',
  },
  {
    id: 'wednesday',
    tmdbId: 119051,
    type: 'tv',
    title: 'Wednesday',
    year: 2022,
    rating: 8.5,
    genres: ['Mystery', 'Comedy', 'Fantasy'],
    seasons: 1,
    episodesCount: 8,
    description:
      'Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends — and foes — at Nevermore Academy.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/w780/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg',
    trailerYoutubeId: 'Di310WS8zLk',
    demoVideoUrl: DEMO_STREAMS.elephantsDream,
    directorOrCreator: 'Tim Burton',
    maturityRating: 'TV-14',
  },
  {
    id: 'house-of-the-dragon',
    tmdbId: 94997,
    type: 'tv',
    title: 'House of the Dragon',
    year: 2022,
    rating: 8.4,
    genres: ['Drama', 'Fantasy', 'Action'],
    seasons: 2,
    episodesCount: 18,
    description:
      'The Targaryen dynasty is at the absolute apex of its power, with more than 15 dragons under their yoke. Most empires crumble from such heights.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/7QMsOTMUswlwxJP0rTTZfmz2tX2.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/w780/etj8E2o0Bud0HkONVQPjyCkIvpv.jpg',
    trailerYoutubeId: 'DotnJ7tTA34',
    demoVideoUrl: DEMO_STREAMS.sintel,
    directorOrCreator: 'Ryan Condal',
    maturityRating: 'TV-MA',
  },
];

export const TRENDING_MIXED: MediaItem[] = [
  HERO_FEATURED_MOVIES[3], // Avatar: The Way of Water
  CURATED_MOVIES[5],       // Dune
  CURATED_SHOWS[5],        // Attack on Titan
  CURATED_SHOWS[2],        // Breaking Bad
  HERO_FEATURED_MOVIES[0], // The Batman
  CURATED_MOVIES[6],       // Joker
  CURATED_MOVIES[1],       // Oppenheimer
  CURATED_SHOWS[9],        // Wednesday
];

export const MOST_WATCHED_FEATURED: MediaItem = CURATED_SHOWS[4]; // Money Heist

export const MOST_WATCHED_DECK: MediaItem[] = [
  LATEST_RELEASES[5], // The Last of Us
  CURATED_SHOWS[6],   // Stranger Things
  CURATED_SHOWS[0],   // Peaky Blinders
  CURATED_SHOWS[9],   // Wednesday
];

export const GENRE_CATEGORIES: GenreCategory[] = [
  {
    id: 'adventure',
    name: 'Adventure',
    imageUrl: 'https://image.tmdb.org/t/p/original/qD211Hb5XwFxrszzBBe5EUYJerh.jpg',
    featuredTitleId: 'one-piece',
    tagline: 'Voyages across uncharted oceans, distant worlds, and legendary realms.',
  },
  {
    id: 'action',
    name: 'Action',
    imageUrl: 'https://image.tmdb.org/t/p/original/h8gHn0OzBoaefsYseUByqsmEDMY.jpg',
    featuredTitleId: 'john-wick-4',
    tagline: 'High-octane stunts, relentless choreography, and adrenaline-fueled set pieces.',
  },
  {
    id: 'crime',
    name: 'Crime',
    imageUrl: 'https://image.tmdb.org/t/p/w780/wiE9doxiLwq3WCGamDIOb2PqBqc.jpg',
    featuredTitleId: 'peaky-blinders',
    tagline: 'Mastermind heists, ruthless syndicates, and gritty detective noir.',
  },
  {
    id: 'comedy',
    name: 'Comedy',
    imageUrl: 'https://image.tmdb.org/t/p/original/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg',
    featuredTitleId: 'deadpool-wolverine',
    tagline: 'Sharp wit, irreverent humor, and feel-good laughs for every mood.',
  },
  {
    id: 'fantasy',
    name: 'Fantasy',
    imageUrl: 'https://image.tmdb.org/t/p/w780/x2RS3uTcsJJ9IfjNPcgDmukoEcQ.jpg',
    featuredTitleId: 'lord-of-the-rings',
    tagline: 'Mythic kingdoms, ancient prophecies, and arcane worlds reimagined.',
  },
  {
    id: 'mystery',
    name: 'Mystery',
    imageUrl: 'https://image.tmdb.org/t/p/w780/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg',
    featuredTitleId: 'wednesday',
    tagline: 'Twisting puzzles, cryptic clues, and atmospheric suspense.',
  },
  {
    id: 'thriller',
    name: 'Thriller',
    imageUrl: 'https://image.tmdb.org/t/p/w780/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    featuredTitleId: 'oppenheimer',
    tagline: 'Edge-of-your-seat tension where every second counts.',
  },
];

export const ALL_CATALOG_ITEMS: MediaItem[] = Array.from(
  new Map(
    [
      ...HERO_FEATURED_MOVIES,
      ...LATEST_RELEASES,
      ...CURATED_MOVIES,
      ...CURATED_SHOWS,
    ].map((item) => [item.id, item])
  ).values()
);
