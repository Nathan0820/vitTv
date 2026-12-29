# Welcome to VitTv!

A retro-style TV interface built with React and Vite. Flick between 12 themed stations, from news and cartoons to classic films, on a vintage TV set.

## Features

- Retro TV design with vintage aesthetics
- 12 named stations, each with its own line-up of YouTube videos
- On-screen station and program names, and a test card for channels that are off air
- Power on/off functionality
- Keyboard remote control
- Responsive design

## Stations

| Channel | Name | What's on |
| --- | --- | --- |
| 1 | Ad Break | 80s commercials |
| 2 | Newsline | News |
| 3 | Treehouse | Kids |
| 4 | Toon Time | Cartoons |
| 5 | The Easel | Art |
| 6 | Quiz Box | Game shows |
| 7 | Jukebox | Music |
| 8 | Skywatch | Weather |
| 9 | Wild Side | Nature |
| 10 | Golden Ads | 50s & 60s commercials |
| 11 | Byte TV | Computers & games |
| 12 | Midnight Movies | Classic films |

## Keyboard Controls

| Key | Action |
| --- | --- |
| `P` | Power on/off |
| `1` to `12` | Jump to a channel (type `1` then `2` for channel 12) |
| `←` / `→` | Previous / next channel |

If you click on the video, YouTube takes over the keyboard. Click anywhere outside it to use these keys again.

## Changing the Channels

Edit `src/channels.js`. Each station has a name, a genre, a color and a list of programs:

```js
{ title: 'Charade, 1963', videoId: 'VhGNhwOtbVs' }
```

The `videoId` is the part after `v=` in a YouTube link. Programs play in order and then start again, and coming back to a station starts its next program. Tuning in joins a program at a random moment in its first minute, as if it was already on. Videos that no longer work are skipped. Leave `programs` empty to show the "No signal" test card.

## Running Locally

```bash
npm install
npm run dev
```

## Testing the Website

Go try it on the website!

[Click here!](https://vit-tv.vercel.app/)


## Built With

- React
- Vite
- Tailwind CSS
