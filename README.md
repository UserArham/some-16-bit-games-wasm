# WebPlatformer

A 16-bit-inspired browser platformer with a physics core written in **WebAssembly Text Format (WAT)** and original, hand-coded SVG artwork.

## Play

Serve the repository root with any static HTTP server and open `index.html`. The game loads its SVG art from `assets/`, fetches `src/game.wat`, compiles it in the browser with WABT, and instantiates the resulting WebAssembly module.

No Node.js build step is required. A local web server is required because browsers generally block `fetch()` from `file://` pages.

## Controls

| Action | Keyboard |
| --- | --- |
| Move left | A / ← |
| Move right | D / → |
| Jump | Space / W / ↑ |
| Start / restart | Enter or the on-screen button |

## Artwork

All game visuals are hand-authored SVG files in `assets/`:

- `player.svg` — pixel-style adventurer.
- `coin.svg` — animated collectible coin.
- `tiles.svg` — repeating grass-and-soil platform tile.
- `background.svg` — layered valley scenery, clouds, and sun.
- `flag.svg` — level finish marker.

The SVGs are loaded as images and rendered to the game canvas. No generated images, external sprite packs, or placeholder rectangles are used for the main game characters and objects.

## Architecture

- `src/game.wat` — player movement, acceleration, friction, gravity, jumping, and physics state.
- `main.js` — SVG asset loading, WAT compilation, input, platform landing, collectibles, camera, and game loop.
- `index.html` — game shell and WABT browser compiler.
- `style.css` — responsive interface and game presentation.

The browser loads WABT from jsDelivr. The WAT source remains the editable source of truth; the browser compiles it to a WebAssembly binary at startup.

## Run locally

For example, with Python installed:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

You can also use any static hosting provider that serves the repository over HTTPS.

## License

Project code and assets are subject to the [ElkDives License](LICENSE.md). Third-party tools such as WABT remain under their own licenses.
