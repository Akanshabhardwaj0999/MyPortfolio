import type { Project, ProjectCategory } from '../types'

export const projects: Project[] = [
  {
    slug: 'nexa',
    name: 'NEXA',
    tagline: 'Listen to the same song, at the same moment, and chat while you do.',
    type: 'Personal Project',
    year: '2026',
    categories: ['Real-time', 'Music'],
    summary:
      'A shared music room for two. Create a room, send the invite link, play, pause, seek and queue songs together in sync, and chat while you listen.',
    description:
      'NEXA is a collaborative listening app. One person creates a music room and shares a six-character code or invite link. Both listeners then control a single shared player and queue, and every play, pause, seek and track change reaches the other person within moments. A built-in room chat lets them talk about the music without leaving the app.',
    problem:
      'Listening "together" over a call means counting down and pressing play at the same time, then drifting apart within a minute. Pausing, skipping or seeking breaks the moment completely.',
    solution:
      'NEXA keeps one shared room state in Supabase and broadcasts every playback action over a Realtime channel. One listener acts as the clock and sends a heartbeat while music plays, and the other corrects itself whenever the two drift more than 0.6 seconds apart.',
    features: [
      { title: 'Rooms with invite links', detail: 'Six-character room codes without look-alike characters (no 0/O or 1/I), plus a shareable join link that uses the native share sheet on phones.' },
      { title: 'Synchronised playback', detail: 'Play, pause, seek, next, previous and auto-advance stay in sync for both listeners.' },
      { title: 'Shared queue', detail: 'Add and remove songs from one queue stored in the database, with optimistic UI updates.' },
      { title: 'Discover & search', detail: 'Six curated categories (Bollywood, Romantic, Punjabi, New & latest, 90s, 80s & retro), search with smart fallbacks, and "load more".' },
      { title: 'Built for two', detail: 'Presence shows when your friend is online. The database allows only two people per room, and a third visitor gets a friendly "Room is full" dialog.' },
      { title: 'Resume where you left off', detail: 'The last playback state is saved, so a room reopens on the same song even when nobody else is online.' },
      { title: 'Mobile mini-player', detail: 'A compact player appears on scroll, with lock-screen controls through the Media Session API.' },
      { title: 'Real-time room chat', detail: 'Message your friend while you listen. Messages arrive instantly, the last 100 reload when you reopen the room, and Enter sends while Shift+Enter adds a new line.' },
    ],
    architecture: [
      'React 19 + TypeScript single-page app with routes for home, create, join and /room/:roomCode.',
      'Supabase Postgres stores rooms, room members, the playlist and the last playback state (row-level security enabled).',
      'One Supabase Realtime channel per room carries playback, playlist, sync-request and chat events, while Presence tracks who is online.',
      'Chat messages are broadcast for instant delivery and saved to a room_messages table. The sender creates each message ID, so the live copy and the saved copy can be matched.',
      'The listener who joined first acts as the clock and broadcasts its position every 4 seconds while music plays.',
      'Late joiners broadcast a sync request and receive the live position in a reply addressed only to them.',
      'The iTunes Search API supplies the song catalogue, and the YouTube IFrame Player handles playback. The YouTube video chosen for each song is cached to save API quota.',
      'A Vercel Edge Function sends song searches on to iTunes and caches the answers at the edge for an hour.',
    ],
    challenges: [
      {
        title: 'Browsers block autoplay',
        problem: 'A listener who joins mid-song cannot start audio before interacting with the page, so they silently fall out of sync.',
        solution: 'If playback has not started 3 seconds after it was requested, NEXA shows a "Tap to listen along" overlay. The tap starts playback and immediately asks the room for the live position.',
      },
      {
        title: 'Drift and stale heartbeats',
        problem: 'A heartbeat sent just before a local pause or seek could arrive late and drag the listener back.',
        solution: 'Heartbeats are ignored for 2.5 seconds after any local action. Corrections only happen past a 0.6 s drift tolerance, and the estimated network delay is factored in.',
      },
      {
        title: 'Finding the right audio',
        problem: 'A text search can match covers, remixes, karaoke versions or videos that cannot be embedded.',
        solution: 'Candidate videos are scored (official audio and Topic channels score higher, covers and remixes lower). When the chosen video fails, the next match is tried, up to three times.',
      },
      {
        title: 'Song search broke on iPhones',
        problem: 'Apple answers requests that look like they come from an iPhone with a redirect to the Music app instead of search results, and heavy use risks its rate limit.',
        solution: 'Searches go through a small Vercel Edge Function that calls iTunes with its own user agent. The edge caches answers for an hour, and the client also runs at most three requests at once.',
      },
      {
        title: 'Keeping rooms to two people',
        problem: 'Two people opening the same invite at the same moment could both pass a check done in the app and squeeze a third person into the room.',
        solution: 'A Postgres trigger locks the room row while it counts members, so joins are checked one at a time. A third person is turned away with a clear "Room is full" message.',
      },
    ],
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Supabase Realtime', 'PostgreSQL', 'YouTube IFrame API', 'iTunes Search API', 'Vercel Edge Functions', 'React Router'],
    github: 'https://github.com/Akanshabhardwaj0999/nexa',
    liveUrl: 'https://nexa-wine.vercel.app/',
    screenshots: [],
    theme: { from: '#8B5CF6', to: '#22D3EE', glow: 'color-mix(in srgb, var(--accent) 16%, transparent)' },
  },
  {
    slug: 'clash5',
    name: 'CLASH5',
    tagline: '5 games. 2 players. 1 winner.',
    type: 'Personal Project',
    year: '2026',
    categories: ['Real-time', 'Gaming'],
    summary:
      'A real-time head-to-head game for two devices. Five mini-game levels of five rounds each. Reflexes, memory, aim, maths and strategy decide the winner.',
    description:
      'Clash5 pits two players against each other on their own devices. One player creates a room and shares the code, both mark themselves ready in the lobby, and the match runs through five mini-games. Win more rounds than your opponent to take the level. Take the most levels to win, and the loser picks a reward for the winner.',
    problem:
      'Most quick two-player browser games are either single-device hot-seat or need a dedicated game server to stay fair and in sync.',
    solution:
      'Clash5 keeps the entire match state in one Supabase row and streams changes to both devices through Realtime. Player 1’s client runs the game, and conditional database updates make judging race-safe without a custom server.',
    features: [
      { title: 'Reaction Duel', detail: '"NOW" appears after a random 2–4 second delay. The fastest tap takes the round.' },
      { title: 'Memory Chaos', detail: 'Memorise a five-emoji sequence shown for 3 seconds, then rebuild it. You score only if you are right and your opponent is wrong.' },
      { title: 'Target Smash', detail: 'A target appears at a random spot on screen. The first player to hit it wins the round.' },
      { title: 'Calculation Clash', detail: 'Solve a +, − or × problem from three options. The first correct answer wins, and wrong picks just flash.' },
      { title: 'Tic Tac Toe', detail: 'Classic X vs O played across two devices. A draw awards no point.' },
      { title: 'Rooms, lobby & ready-up', detail: 'Six-character room codes, a "room already full" check, a lobby where both players ready up, and a how-to-play intro before each level.' },
      { title: 'Scoring & winner reveal', detail: 'Five rounds per level and one point per level won. The final screen lets the loser pick a reward for the winner.' },
      { title: 'Responsive, bold UI', detail: 'A chunky neo-brutalist design with thick borders and hard shadows that works on phones and desktops.' },
    ],
    architecture: [
      'React 19 + Vite app with routes for home, create, join, /lobby/:roomCode and /game/:roomCode.',
      'A single Supabase rooms row holds players, ready flags, the current level and round, scores and per-game state.',
      'Lobby and game screens subscribe to Supabase Realtime postgres_changes for their room code.',
      'Player 1’s client runs the game: it starts rounds, judges results and advances levels. Player 2 writes only its own moves.',
      'Updates apply only if a column still has the expected value, which keeps judging idempotent when both players act at once.',
      'Calculation questions are generated from a seeded random function, so both devices build the same problem without sending it.',
    ],
    challenges: [
      {
        title: 'Race-safe judging without a server',
        problem: 'Both players can answer within milliseconds of each other, and a naive update would let both "win".',
        solution: 'Writes are conditional (for example, "only if this round has not been processed"), so only the first valid result is accepted.',
      },
      {
        title: 'Same puzzle on both screens',
        problem: 'Sending every generated question through the database adds latency and extra writes.',
        solution: 'A hash-based seeded random number generator keyed on the room and round produces the same calculation on both devices.',
      },
      {
        title: 'Stale ready flags between levels',
        problem: 'Ready flags left over from the previous level could start the next level before a player had read the rules.',
        solution: 'Each ready flag records which level it belongs to, and a level starts only when both players are ready for that level.',
      },
      {
        title: 'Turn validation in Tic Tac Toe',
        problem: 'Two devices can disagree about whose turn it is.',
        solution: 'The current turn is worked out from the board itself (how many cells are filled), not from a separate turn counter.',
      },
    ],
    limitations: [
      'Reaction Duel and Target Smash compare each device’s own clock, so a large clock difference between devices can affect who wins a round.',
    ],
    tech: ['React 19', 'JavaScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Supabase Realtime', 'PostgreSQL', 'React Router'],
    github: 'https://github.com/Akanshabhardwaj0999/clash5',
    liveUrl: 'https://clash5-cyan.vercel.app/',
    screenshots: [],
    theme: { from: '#6C4EFF', to: '#FFCE4A', glow: 'color-mix(in srgb, var(--accent) 16%, transparent)' },
  },
]

export const projectCategories: ('All' | ProjectCategory)[] = ['All', 'Real-time', 'Music', 'Gaming']

export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug)
