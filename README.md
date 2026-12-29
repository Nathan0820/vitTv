# Welcome to VitTv!

A retro-style TV interface built with React and Vite. Watch vintage shows or commercials by changing channels on a vintage TV set.

## Features

- Retro TV design with vintage aesthetics
- Channel switching to browse different YouTube videos
- On-screen channel names, and a test card for channels that are off air
- Power on/off functionality
- Keyboard remote control
- Responsive design

## Keyboard Controls

| Key | Action |
| --- | --- |
| `P` | Power on/off |
| `1` to `12` | Jump to a channel (type `1` then `2` for channel 12) |
| `←` / `→` | Previous / next channel |

If you click on the video, YouTube takes over the keyboard. Click anywhere outside it to use these keys again.

## Changing the Channels

Edit `src/channels.js`. Each channel has a name, a YouTube video ID and a color. Leave `videoId` empty to show the "No signal" test card.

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
