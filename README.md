# WebPlatformer

A 16-bit-inspired browser platformer with a physics core written in **WebAssembly Text Format (WAT)** and original, hand-coded SVG artwork.

## Play

Serve the repository root with any static HTTP server and open `index.html`. The game loads its SVG art from `assets/` and instantiates the precompiled `src/game.wasm` binary. If the binary cannot be loaded, it falls back to compiling `src/game.wat` in the browser with WABT.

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

- `src/game.wasm` — precompiled WebAssembly physics module loaded directly by the game.
- `src/game.wat` — readable WAT version of the physics module.
- `src/game.c` — C source used to build the checked-in WASM binary.
- `main.js` — SVG asset loading, WAT compilation, input, platform landing, collectibles, camera, and game loop.
- `index.html` — game shell and WABT browser compiler.
- `style.css` — responsive interface and game presentation.

The game uses `src/game.wasm` by default, so it does not need to compile WAT at startup. WABT is loaded from jsDelivr only for the WAT fallback. The checked-in binary can be rebuilt from `src/game.c` with a WebAssembly-targeting Clang toolchain, for example: `clang --target=wasm32 -O2 -nostdlib -fno-builtin -Wl,--no-entry -Wl,--export-memory -Wl,--strip-all -Wl,--allow-undefined -o src/game.wasm src/game.c`.

## Run locally

For example, with Python installed:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

You can also use any static hosting provider that serves the repository over HTTPS.

## License

Project code and assets are subject to the [ElkDives License](LICENSE.md). Third-party tools such as WABT remain under their own licenses.
