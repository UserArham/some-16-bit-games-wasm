# WebPlatformer

A 16-bit-inspired browser platformer with a physics core written in **WebAssembly Text Format (WAT)**.

## Play

Serve the repository root with any static HTTP server and open `index.html`. The game fetches `src/game.wat`, compiles it in the browser with WABT, and instantiates the resulting WebAssembly module. A local web server is required because browsers generally block `fetch()` from `file://` pages.

No Node.js build step is required.

## Controls

| Action | Keyboard |
| --- | --- |
| Move left | A / ← |
| Move right | D / → |
| Jump | Space / W / ↑ |
| Start / restart | Enter or the on-screen button |

## Architecture

- `src/game.wat` — player movement, acceleration, friction, gravity, jumping, and physics state.
- `main.js` — loads WAT, initializes WebAssembly, handles input, platform landing, coins, camera, and the game loop.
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
