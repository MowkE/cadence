<p align="center">
  <img src="https://raw.githubusercontent.com/MowkE/cadence/main/assets/icon.png" width="128" alt="Cadence">
</p>

<h1 align="center">Cadence</h1>

<p align="center">A floating, click-through desktop overlay for Spotify and YTmusic — synced karaoke lyrics, an audio-reactive visualizer, album-adaptive theming, a 3D tilt with holographic frames, and a pile of toggleable effects. Now with <b>listen along</b>: share a link and your friends see your lyrics live. Mac, Windows + Linux.</p>

<p align="center">
  <a href="https://github.com/MowkE/cadence/releases/latest/download/Cadence-mac-arm64.dmg"><img alt="Download for Mac (Apple Silicon)" src="https://img.shields.io/badge/Download-Mac%20%28Apple%20Silicon%29-1ed760?style=for-the-badge&logo=apple&logoColor=white"></a>
  &nbsp;
  <a href="https://github.com/MowkE/cadence/releases/latest/download/Cadence-mac-x64.dmg"><img alt="Download for Mac (Intel)" src="https://img.shields.io/badge/Download-Mac%20%28Intel%29-1ed760?style=for-the-badge&logo=apple&logoColor=white"></a>
  &nbsp;
  <a href="https://github.com/MowkE/cadence/releases/latest/download/Cadence-win-x64-Setup.exe"><img alt="Download for Windows" src="https://img.shields.io/badge/Download-Windows-1ed760?style=for-the-badge&logo=windows&logoColor=white"></a>
  &nbsp;
  <a href="https://github.com/MowkE/cadence/releases/latest/download/Cadence-linux-x86_64.AppImage"><img alt="Download for Linux" src="https://img.shields.io/badge/Download-Linux-1ed760?style=for-the-badge&logo=linux&logoColor=white"></a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/MowkE/cadence/main/assets/screenshots/cyberpunk.png" alt="Cyberpunk style with neon billboard frame">
  <em align="center">Cyberpunk — neon billboard with thrusters</em>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/MowkE/cadence/main/assets/screenshots/retro.png" alt="Retro terminal style floating over the desktop">
  <em align="center">Retro — CRT terminal with typewriter lyrics</em>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/MowkE/cadence/main/assets/screenshots/ethereal.png" alt="Ethereal style with aurora glass frame">
  <em align="center">Ethereal — aurora glass, album-adaptive fonts and colors</em>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/MowkE/cadence/main/assets/screenshots/hologram.png" alt="Hologram projector mode">
  <em align="center">Hologram projector — the overlay beams out of a lens at the bottom of the screen</em>
</p>

## Download

No terminal, no Python, no editor. Grab the installer for your machine:

| | Download | Then |
|---|---|---|
| **Mac — Apple Silicon** (M1/M2/M3/M4) | [Cadence-mac-arm64.dmg](https://github.com/MowkE/cadence/releases/latest/download/Cadence-mac-arm64.dmg) | Open the DMG, drag Cadence to Applications |
| **Mac — Intel** | [Cadence-mac-x64.dmg](https://github.com/MowkE/cadence/releases/latest/download/Cadence-mac-x64.dmg) | Open the DMG, drag Cadence to Applications |
| **Windows** (64-bit) | [Cadence-win-x64-Setup.exe](https://github.com/MowkE/cadence/releases/latest/download/Cadence-win-x64-Setup.exe) | Run it — installs in a few seconds, no admin needed |
| **Linux** (64-bit) | [Cadence-linux-x86_64.AppImage](https://github.com/MowkE/cadence/releases/latest/download/Cadence-linux-x86_64.AppImage) | `chmod +x` it and run — no install |

All versions live on the [Releases page](https://github.com/MowkE/cadence/releases).

> **First launch, because the app isn't signed with a paid developer certificate:**
>
> - **Mac:** the first open says Apple can't verify it. Click **Done**, then go to **System Settings → Privacy & Security**, scroll down and press **Open Anyway** (once). If you'd rather use Terminal: `xattr -cr /Applications/Cadence.app`.
> - **Windows:** SmartScreen shows "Windows protected your PC". Click **More info → Run anyway** (once).
> - **Linux:** no warnings — just `chmod +x Cadence-linux-x86_64.AppImage` and run it. If it complains about FUSE, install `libfuse2` (Ubuntu: `sudo apt install libfuse2`).

Cadence lives in your **menu bar (Mac)** / **system tray (Windows & Linux)** — that's where *Show / Hide / Settings / Quit* are. On Windows it also keeps a **taskbar button**, and if the overlay ever gets dragged off the screen it snaps itself back — or use **Bring overlay back** in the tray menu.

## Features

- **No setup, no Premium** — reads Spotify on your Mac or PC directly, the app or open.spotify.com in your browser; no developer app or API keys needed. **YouTube Music** and **Apple Music** work too
- **Synced lyrics** from LRCLIB (karaoke-style line highlighting), with Genius as an automatic fallback
- **Make the words yours** — pick the lyric font (System, Rounded, Serif, Helvetica, Avenir, Futura, Didot, Mono), the text size, and your own colors for the lyrics, the current line and the song name. **Word by word** lights the sung word in a box and **Lens** curves the lines around the current one like glass
- **Your screen, your rules** — choose which monitor the overlay lives on, keep the screen awake while music plays, and turn off the full-screen takeover when you step away
- **Listen along** — start a session, share the code or `cadence://` link, and friends follow your lyrics live in their own overlay; Cadence can also play the same song on their speakers, in sync. See who's listening by name, and let them **request songs**
- **Karaoke & games** — full-screen karaoke, duets, guess the song, finish the line, lyric liar, hot mic; solo or with your session
- **Remix Studio** — press ✳ Remix on the overlay to drag the artwork, lyrics and label anywhere, pick a material (rain glass, liquid chrome, ink & paper, departure board), set the overlay's presence behavior, and save or share your look as an Edition — with Studio Ghibli–esque scenes, ten silly 8-bit playgrounds (capybara spa, toast train, tiny kaiju…) and pixel weather
- **Shortcuts and auto-hide** — global hotkeys to show/hide the overlay, and fade-out after N minutes of silence
- **Ten lyric styles** — Cyberpunk, Ethereal, Retro (terminal + typewriter), **Minimal** (the clean Spotify / Musixmatch look: one bold sans, no glow), **Marquee** (theatre bulbs chasing around the current line), **Ink** (handwriting with a highlighter), **Poster** (condensed capitals on a color band), **Hollow** (outlined letters that fill in as they are sung), **Gilded** (gold capitals that catch the light) and **Noir** (a film title card) — plus an **Auto** mode that picks a style and one of 30 fonts per track based on the album art
- **Album-adaptive theming**: colors extracted from the cover tint the lyrics, visualizer, and UI
- **3D parallax tilt** with per-style hover frames: neon billboard (with thrusters), CRT terminal, aurora glass
- **Hologram projector** mode — a lens at the bottom of the screen projects the overlay; click it to power the hologram down/up
- **Playback controls** on hover, plus **ring scrubbing**: drag the progress arc around the album art to seek
- **Layouts**: full, focus (3-line), mini ticker bar, and **Notch** — just the current line, pinned to the top-centre of the screen under the camera notch, nothing else; plus a **Lyrics only** switch that hides the album art, ring and visualizer in any layout
- **Extras**: lyric translation, chorus fireworks, portal transitions between songs, star field, vinyl spin, night shift, a shareable listening card (today or this month, in the friends window), ambient screensaver mode when idle
- **Mac, Windows and Linux**, one codebase, no Python or extra installs

## Setup: there isn't any

Cadence reads what's playing straight from Spotify on your computer, the desktop app or open.spotify.com in your browser — no developer app, no API keys, and **no Premium**. Install it, open Spotify, play something.

- **Mac:** the first time, macOS asks whether Cadence may control Spotify — click **Allow**. (Changed your mind later? System Settings → Privacy & Security → Automation.)
- **Windows:** nothing to approve. Cadence listens to the system media session Spotify already reports to — the same thing the volume flyout shows. Album art comes from a free iTunes/Deezer lookup, so it can occasionally differ from Spotify's.
- **Linux:** nothing to approve either. Cadence reads the MPRIS bus every desktop player announces itself on — the Spotify app works out of the box, controls included. (Needs a systemd desktop, i.e. almost every distro; the overlay's transparency needs a compositor, which GNOME and KDE have by default.)

Free accounts get everything: lyrics, visuals, and the play/pause/skip/seek controls in the overlay.

**Spotify in your browser** needs nothing switched on. On a Mac, macOS asks once whether Cadence may control the browser; that is how it tells the Spotify tab from the others. A song from a host opens in your tab and you press play. On Windows and Linux browsers do not say which site is playing, so pick **Spotify** as the source instead of Auto. In Firefox on Windows this works while the Spotify app is closed.

### YouTube Music

Cadence works with YouTube Music too — pick **YouTube Music** under gear → **Music source** (or leave it on **Auto**, which follows whichever of Spotify / YouTube Music / Apple Music / TIDAL is playing).

- **Mac:** Cadence reads the YouTube Music tab in your browser — Chrome, Brave, Edge, Arc, Vivaldi or Safari. The browser has to allow it once: in Chrome-style browsers, **View → Developer → Allow JavaScript from Apple Events**; in Safari, **Develop → Allow JavaScript from Apple Events** (turn on the Develop menu in Settings → Advanced). The first time Cadence spots a YouTube Music tab it can't read, a card in the overlay walks you through it step by step and closes itself once it connects. You get lyrics, art, exact timing and the play/pause/skip/seek controls.
- **Windows:** nothing to set up — the browser (or the YouTube Music desktop app) already reports to the system media session Cadence listens to.
- **Linux:** nothing to set up — Chromium and Firefox announce the YouTube Music tab over MPRIS and Cadence picks it up, controls included.

**Using Pear Desktop** (the YouTube Music desktop app, formerly *youtube-music*)? Turn on its **API Server** plugin (Settings → Plugins → API Server), and the first time Cadence asks, click **Allow** in the Pear Desktop window. From then on Cadence reads the song, timing and controls straight from Pear — on Mac, Windows and Linux alike, no browser needed. Pear's own Synced Lyrics plugin can stay on; Cadence draws its lyrics from the same source, just floating over everything.

**Playing along across services.** A guest follows any host's lyrics. To also hear the song, Cadence finds it where the guest listens:

| Guest listens on | Plays along with a host on any service? |
| --- | --- |
| Spotify app (Mac) | Spotify hosts, yes. Other hosts need Spotify Web API keys (the app has no search) |
| Spotify in a browser (Mac) | The song opens in your tab, you press play and Cadence keeps you in time |
| Spotify Web API keys | Yes, any host |
| YouTube Music in a browser (Mac) | Yes, any host |
| Pear Desktop | Yes, any host (Pear 3.5 or newer, with the API Server plugin) |
| Apple Music (Mac) | Songs already in your library |
| TIDAL, or any player on Windows and Linux without Spotify keys | Lyrics only |

Song requests and the room vote are Spotify links, so they need a Spotify host.

### Apple Music

Pick **Apple Music** under gear → **Music source**, or leave it on **Auto**.

- **Mac:** Cadence reads the Music app directly. The first time, macOS asks once to let Cadence control Music. Click Allow (or fix it later under System Settings → Privacy & Security → Automation).
- **Windows:** nothing to set up. The Apple Music app (and iTunes) report to the system media session Cadence listens to.
- **Linux:** Cider announces Apple Music over MPRIS and Cadence picks it up.

Album art comes from Apple's own catalog by song name, or from the artwork in the track itself. Apple Music songs have no Spotify link, so listen-along guests follow the lyrics and Cadence plays along only when the song is already in their own library.

### TIDAL

Pick **TIDAL** under gear → **Music source**, or leave it on **Auto**.

- **Mac:** Cadence reads the TIDAL app, or TIDAL playing in Safari or Chrome, through the system's Now Playing (the same thing Control Center shows). Play, pause, skip and seek work.
- **Windows:** the TIDAL app reports to the system media session Cadence listens to.
- **Linux:** TIDAL Hi-Fi, or listen.tidal.com in a browser, over MPRIS.

TIDAL can't be told to play a specific song from outside, so a TIDAL guest follows a listen-along host's lyrics without the audio.

### Optional: Spotify Web API keys

You can also connect through Spotify's Web API with your own keys (gear → 🔑). It adds two things: following playback on your *other* devices (phone, speakers), and — on Windows — playing along in a friend's listen-along session. **Since February 2026 Spotify requires a Premium account to create a developer app** (and caps each app at 5 users), so this is strictly opt-in.

1. Go to [developer.spotify.com/dashboard](https://developer.spotify.com/dashboard) and log in with your Spotify account
2. Click **Create app** — name and description can be anything (e.g. "Cadence")
3. Under **Redirect URIs**, add exactly:
   ```
   http://127.0.0.1:8888/callback
   ```
4. Save, then open the app's **Settings** to find your **Client ID** and **Client Secret**
5. In Cadence, gear → 🔑, paste both and press **Connect**. Your browser opens once for Spotify's approval.

The **Spotify** section in settings picks the source: **Auto** (the Web API while it's connected, otherwise Spotify on this computer), **Spotify**, or **Web API**.

## Listen along

Share your music with a friend who also has Cadence:

**Host:** open the friends window (gear → **Account → Open friends**, or the **Friends ↗** button that appears when you hover the overlay) → **Listen along** → **Start a session**. Cadence generates a code like `K7PM-3QXZ` and copies an invite (`cadence://join/K7PM-3QXZ`) to your clipboard. Paste it to a friend. The panel shows how many people are listening; **End** stops the session.

**Friend:** click the link (it opens Cadence) or paste the code into the friends window → **Listen along** → **Join**. Their overlay switches to your track and lyrics, in sync with where you are in the song — even if they haven't connected Spotify. With **Play on my Spotify too** on (default), Cadence also starts the same song on their Spotify at the same position, follows your skips, pauses and seeks, and pauses when they leave. That part needs the Spotify app open on their side; on Mac any account works, on Windows it needs Web API keys (see above).

**Names:** the host's panel lists who's listening by name. Cadence uses your Spotify display name (Web API) or your account name on this computer; it's your account name once you're signed in.

**Handoff:** each listener in the host's panel has a **Hand off 🎧→** button — press it and that friend becomes the host while you keep listening. If the host quits Cadence with people still listening, the session hands itself to the first listener instead of ending.

**The room picks the next song** (host toggle in the hosting panel): in the last 30 seconds of each song, the pending requests go to a 20-second vote on everyone's overlay — up to 4 options, one pick each — and the winner plays next, automatically. A single request just plays. Ties go to the earliest request; losing requests stay in the list for the next vote.

**Song requests:** guests paste a Spotify song link (Spotify → Share → Copy Song Link) or press **Request what I'm playing**. The host sees the request with album art and who asked, and can **▶ play it now**, **＋ queue it** (Web API only), or **✕ pass** — guests get told which happened.

How it works: your overlay publishes tiny "state" messages (track, position, playing) through [ntfy.sh](https://ntfy.sh), a public relay, only when something changes. Never your audio. Every message is encrypted on your computer with a key made from the session code, so the relay cannot read it. Anyone with the code can follow, so share it like a party invite. A guest on an older version of Cadence cannot join a host on this one until they update. Self-hosting? Point Cadence at your own ntfy server by adding `{ "relay": "https://ntfy.example.com" }` to `settings.json` in the app's data folder (Mac: `~/Library/Application Support/spotify-overlay/`, Windows: `%APPDATA%\spotify-overlay\`) or setting `CADENCE_RELAY`.

## Accounts & friends

New accounts pick their own **@handle** at first sign-in — it's permanent and unique.

Gear → **Account → Continue with Google**. Your Google name and picture come along; change either in the panel, upload your own picture, and pick a unique **@handle**.

**Friends:** everything social lives in the friends window (gear → **Account → Open friends**, or hover the overlay for **Friends ↗**): add people by @handle, chat and send song postcards, see what they're listening to, start or join listen-along sessions, open karaoke & games, and your listening card. When a friend is hosting a session, **Listen along** shows them under *Live right now* with a one-click **Join**. There's a little Discord icon up top, too. Your account name is what everyone sees in sessions and games.

After about five minutes of use Cadence asks you to sign in (see Sign-up below). What an account stores, and who can see it, is in [PRIVACY.md](PRIVACY.md).

## Sign-up

Cadence is free to try; after about 5 minutes of use it asks you to sign in (Google) and keeps asking until you do. Nothing else changes — same lyrics, same features — but your name, picture and friends come with you.

## Your data

The short version. The full account, written from an audit of the code, is in [PRIVACY.md](PRIVACY.md).

- **No analytics, telemetry, crash reports or ads.** Nothing reports how you use Cadence, and nothing is sold.
- **Lyrics lookups.** Each song's title, artist, album and length go to [LRCLIB](https://lrclib.net) to find lyrics (Genius only when LRCLIB has none). Artwork lookups go to Apple and Deezer for players that do not supply it.
- **What it reads on your computer.** The song that is playing, and how bright the screen is behind the overlay (a tiny picture that is measured and thrown away, never saved or sent). No keystrokes, no audio, no browsing history.
- **Accounts.** Google sign in gives Cadence your name, email and picture. The cloud keeps your profile, friends and messages. Your email is not stored in the database, and profiles cannot be listed, only looked up by @handle.
- **What you are playing** is shown to your friends while "Show friends what I am playing" is on. Switch it off in Settings, Account. It is cleared when you quit.
- **Discord status** is off by default. With "Show my song on Discord" on (Settings, System), the Discord app on your computer is given the song, artist and cover to show on your profile, and a join link while you host a session friends can see. Never lyrics.
- **Listen along is encrypted end to end** with a key made from the session code. The relay cannot read it. Whoever has the code can.
- **Statistics** (the listening card, recaps) are worked out and kept on your computer. They leave only when you send one to a friend.
- **Deleting.** Settings, Account has "Delete account", which removes everything the cloud holds about you, and "Delete my listening statistics". You can delete a message you sent, and removing a friend deletes the conversation.

## Updates

Cadence checks GitHub for a new version 15 seconds after launch and every 6 hours. On **Windows** it downloads quietly and installs the next time you open Cadence (or press *Restart to update*). On **Mac** it tells you in settings and the menu-bar icon and gives you a one-click download of the right DMG.

## Invite friends

Friends, chat, listen along, games and your listening card are open to everyone. Remix and pets open by bringing people in. Your invite link is in **gear → Account → Invite friends** (it is `cadence://invite/@yourhandle`, with a website link for people who don't have Cadence yet). When one friend installs Cadence and signs in with your handle, **Remix** opens for you. At two, **pets** open. Someone who was invited enters the handle once under **Account → Use invite**; it counts the moment they sign in. Accounts from before this existed keep everything, and anyone who already made a pet keeps it.

## Karaoke & games

Friends window → **Karaoke & games**. A setlist of room games that run on the synced lyric timing Cadence already has — no microphone, no extra accounts. Everyone in your listen-along session gets a colour, and that's how people show up in every game. The host starts the friends games; everyone's overlay follows.

| Game | Who | What |
| --- | --- | --- |
| **Karaoke** | anyone | The overlay goes full-screen: big lyrics that fill as each line plays, a countdown through instrumental gaps, the next line waiting below. |
| **Guess the song** | friends | The title and art hide for everyone but the host, who DJs. Friends race to name the song — first correct answer wins the round, earlier is worth more, the host drops hints at 20 s and 45 s. Skipping to the next song starts a new round. |
| **Duet** | friends | The host picks two people. Alternate lines, switch every verse, or *pass the mic* at random; chorus is for both. Your lines pulse in your colour. |
| **Hot mic** | friends | Every line is dealt to someone in the room, the chorus to everyone. Your name shows a line ahead, so you can see yours coming. |
| **Lyric liar** | friends | A line a little way ahead is hidden from everyone's lyrics. Each person writes a fake version, then the room votes on which is real. 3 points for spotting the real one, 2 for every vote your fake takes. Rounds are timed off the song itself. |
| **Finish the line** | friends | The last words of an upcoming line vanish from everyone's lyrics. Type them before the line plays — fastest correct answer wins it, everyone else who's right still scores. |

Press **Esc** to leave a game or close the panel.

## Usage

- **Drag the gear** to move the overlay; **click it** for settings
- **Shortcuts** (global, configurable in settings): **Ctrl/⌘ + Shift + H** shows or hides the overlay, **Ctrl/⌘ + Shift + L** opens settings from anywhere
- **Resize**: the Size slider in settings zooms everything; the **⤢ grip** just below the settings gear stretches the overlay's shape — drag right for wider, up for taller, each on its own (double-click it to reset). Small / Medium / Large put the normal proportions back, and you can keep up to three sizes of your own with the **+** slots under them
- **Auto-hide when paused**: pick 1 / 5 / 15 minutes and the overlay fades out after that long without music, fading back in when something plays; hover it to peek
- The window is click-through everywhere except its controls. If something underneath still isn't getting your clicks, turn on **Click-through lock** (settings, or the tray menu): the overlay then never takes the mouse unless a panel is open
- On Windows the overlay re-asserts itself above borderless/windowed-fullscreen apps (games, video). Exclusive-fullscreen games can't be overlaid by any window — switch the game to borderless
- On Windows the overlay never takes keyboard focus on its own, so a game underneath keeps the mouse locked while lines change. It only becomes focusable while a panel is open or you click into a text field, and drops it again when you click away. While it is click-through it has no taskbar button; the tray icon is its handle
- Hover the album art for playback controls; with Progress arc enabled, drag the ring around the art to scrub through the song
- Play music and go idle for a minute — Cadence becomes a full-screen ambient lyric display until you touch the mouse or keyboard
- Menu bar / tray icon: show, hide, open settings, copy the invite link while hosting, quit

## Community

Come hang in the Discord — requests, listen-along rooms, and whatever's next: **[discord.gg/w3GWuF3Psm](https://discord.gg/w3GWuF3Psm)** (also the little Discord icon at the top of the friends window).

## License

MIT
