# Tales of Nepal 3D

These two original, fictional stories share a third-person game engine. The city takes inspiration from the Kathmandu Valley about seven centuries ago. The streets, characters and events are imagined. The mountain valley and archive are fictional too.

## Play

Open [/games/](../) on the deployed website. Use `#kathmandu` or `#secrets` for direct entry. The separate [illustrated edition](../illustrated.html) has its own saves. The 3D edition requires WebGL 2. Sound starts on the first touch or keypress in the game.

- Move with WASD or the arrow keys. Hold Shift to run, press Space to jump and F to interact. Drag to turn, or use Q and E. Scroll to adjust the camera distance.
- On a phone, use the left stick and push it all the way to run. Drag on the world to look around. Tap the up arrow to jump and use the named action button when it appears.
- Follow gold markers. M opens the map. Escape opens the pause menu. Turn on सजिलो खेल (Relaxed play) to remove the timer and add a walking path across the cave pool.
- Each journey has five optional keepsakes and three endings. Saves are local to this browser and device.

## Build

The published files are self-contained and require no server application. From the root of a local checkout, run the following commands to rebuild after editing the source.

```sh
npm install --no-save three@0.180.0 esbuild@0.25.10
npx esbuild games/src/main.js --bundle --minify --target=es2020 --outfile=games/expedition.js
python3 -m http.server 8000
```

Visit [the local game](http://localhost:8000/games/). Serve the files over HTTP so the voice banks can be loaded. Commit the rebuilt bundle along with source changes.

## Audio and art

The 3D edition has 31 Nepali lines for five characters. Rishab Dev (ऋषभ देव) is the playable character in both stories. The voice files are ne-*.mp3 and the original Panche Baja-inspired instrumental loops are panche0.mp3 and panche1.mp3. The voices are synthetic character performances. The illustrated edition retains its original English text and score. Each entry in `speech.json` gives the bank, caption, start time and duration in seconds, then a 30 Hz amplitude envelope for the animated mouth. Captions advance using the playback clock. Missing or blocked audio falls back to timed captions. The game uses original generated music and illustrations, procedural character models, architecture, props, movement, lighting and synthesized sound effects. See [the Three.js MIT license](THREE-LICENSE.txt) and the font licenses in the art folder.
