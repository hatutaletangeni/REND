# REND: The Unwritten World — Prototype 0.1

A standalone 3D action-RPG prototype of the Neon Necropolis. No internet, packages, asset downloads, or installation are required. Open `index.html` in a WebGL 2-capable desktop browser (Edge, Chrome, Firefox). Enable graphics acceleration if needed. If file-based local storage is restricted, run `python -m http.server 8000` from this folder and open `http://localhost:8000`. The prototype uses a custom WebGL 2 renderer, not Unreal Engine.

## Controls
- WASD: movement; mouse: camera; arrow keys: alternative camera control.
- Shift: sprint; Space: jump; hold F while airborne: glide; G: tether to a nearby elevated anchor (press again to release).
- 1: Rendblade; 2: Echo pistol; left mouse or Z: attack; R: reload.
- V: toggle Aether-Sight; Q: Sever blast; X: Bind shield.
- E: interact with nearby objects; Escape: pause and save.
- Touch controls are provided for coarse-pointer devices; drag the scene to look around. Not device-tested.

## First quest
1. Leave the starting plaza and use Aether-Sight to follow the cyan trail to the forgotten echo (purple minimap marker). Press E to read it.
2. Travel north to the relay (gold marker). Activate it using E.
3. Fight The Unfallen at the ascent gate. Melee, gunfire, and Sever damage the boss; Bind helps absorb incoming damage.
4. Approach the gate and press E to complete the prototype. Continue exploring afterward.

The cyan pylon near the starting point is a Reality Anchor, which reduces Aether-Sickness and restores vitality. Defeated creatures drop Essences. Collect two and use E at the Myth-Forge (east of the starting plaza) to unlock the Oathbreaker upgrade. High corruption can spawn Wraiths.

## Scope and limitations
This is an early prototype with procedural geometry, simple humanoid models, stylized lighting, approximate collision, simplified AI, basic combat animations, and one authored quest. It has no full Aethelburg interior, full faction simulation, final quality assets, soundtrack, advanced narrative boss logic, or Unreal Engine project. The HTML includes all source code. The three graphics settings adjust render resolution. The browser in the development environment did not expose WebGL 2, so shader rendering and actual frame rate remain unverified. JavaScript syntax checks and eight game logic tests with a mocked graphics backend passed; these do not establish end-to-end playability or visual quality.

## Development roadmap
Next: verify real GPU rendering; improve art, camera, collision and character animation; add dodge/parry and boss myth mechanics; expand modular weaving and interior exploration; then move to a production engine if pursuing the full AAA vision.

Run the included logic tests with `node test-logic.cjs` (Node.js 18+). No dependencies required.
