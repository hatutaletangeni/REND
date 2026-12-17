# REND: The Unwritten World — Prototype 0.13

A standalone 3D action-RPG prototype of the Neon Necropolis. No internet, packages, asset downloads, or installation are required. Open `index.html` in a WebGL 2-capable desktop browser (Edge, Chrome, Firefox). Enable graphics acceleration if needed. If file-based local storage is restricted, run `python -m http.server 8000` from this folder and open `http://localhost:8000`. The prototype uses a custom WebGL 2 renderer, not Unreal Engine.

## Controls
- WASD: movement; mouse: camera; arrow keys: alternative camera control.
- Shift: sprint; Space: jump; hold F while airborne: glide; G: tether to a nearby elevated anchor (press again to release).
- 1: Rendblade; 2: Echo pistol; left mouse or Z: attack; R: reload.
- V: toggle Aether-Sight; Q: Sever blast; X: Bind shield.
- E: interact with nearby objects; Escape: pause and save.
- **O**: board / disembark from a completed skyship. While flying, WASD steers, Space climbs and C descends.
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


## v0.2 — Neon Necropolis graphics and combat update
- Added façade trim, rooftop details, weathered materials, improved ground shading, atmospheric fog and a layered Rend sky.
- Separate static mesh buffers avoid re-uploading the city's geometry every frame.
- Added layered armor and split coat panels to Kaelen's procedural model.
- **C**: directional ground dodge (hold WASD for direction; defaults backward), costs 20 stamina, with a short invulnerability window and cooldown.
- 16 mock-WebGL regression checks cover the original quest, saving/loading, dodge and static rendering cache.

### Known limitations
GPU shader compilation, interactive visual quality and actual frame rates have not been verified. Dodge is keyboard-only in this version. All graphics remain procedural placeholders; no AAA asset pipeline is implemented. The original v0.1 save key is retained.


## v0.3 — Combat and street life
- Enemy attacks now have visible windups, range checks and recovery windows. Orange rings indicate impending attacks; cyan markers indicate stagger.
- **B**: timed blade parry, costs 12 stamina; 0.28-second window and 0.65-second cooldown. Face the attacker to stagger them.
- Melee attacks require stamina and cannot start during a dodge or parry.
- Articulated procedural arms and legs, idle-aware walking, body bob, sword swing and dodge poses.
- Added street lamps and crystalline planters without altering the deterministic city layout.
- 24 mock-WebGL logic checks pass, including attack timing, parry and original quest/save regression.

Real GPU visual validation remains outstanding. Parry and dodge are currently keyboard-only; the art is still procedural, not production-quality models. No bloom or dynamic shadow maps yet.


## v0.4 — Cinematic rendering pipeline
- High: 2048² player-local directional shadow map with 3×3 filtered sampling, plus separable half-resolution bloom.
- Performance: reduced internal resolution and bloom; shadow pass disabled.
- Low: direct rendering, no shadow or post-process passes.
- HDR uses RGBA16F where EXT_color_buffer_float and framebuffer completeness permit; otherwise RGBA8 bloom or direct rendering.
- Four nearest local lights illuminate geometry, including street lamps, anchor/relay and active Aether effects.
- 118 mock-WebGL assertions passed across HDR, LDR, incomplete framebuffer and unavailable framebuffer modes (shared gameplay checks repeated in each).
- `node test-logic.cjs` requires no dependencies. `npm install --no-save --package-lock=false playwright@1.51.1`, `npx playwright install chromium`, then `node test-browser.cjs` runs an actual Chromium smoke test and writes a screenshot. CI now includes this test.

Actual shader compilation and rendered frame quality are still pending verification in the new browser workflow. No measured performance claim is made. Shadows are directional and local, not ray tracing or omnidirectional point-light shadows. The save key and game logic remain unchanged.


## v0.5 — Character and creature art pass
- Five shared sculpted mesh profiles (torso, limb, head, plate and leaf) with tapered silhouettes and smooth radial normals.
- Kaelen has a shaped face, eyes, nose, brow, armor plates and equipment pouches. The Unfallen has heavier armor and crown-like spikes. Aether-Wraiths now use a separate floating spectral model with tendrils instead of humanoid legs.
- Deterministic crystalline saplings and roots decorate available open spaces; no change to the original city seed, quest locations or save format.
- 134 mock-WebGL assertions pass across four rendering capability configurations, including the new mesh and creature checks. These are not 134 unique gameplay tests.
- CI runner pinned to Ubuntu 24.04 after the Ubuntu 26.04 Playwright install failure. Browser results remain pending verification.

The new models are procedural prototypes, not authored production-quality characters. Skeletal animation, textured clothing, additional creature species and full interior exploration are still outstanding.


## v0.6 — Enterable ruins and urban salvage
- Three existing towers now have enterable ground-floor interiors (Memory Clinic, Transit Archive and Relay Workshop), furnished with terminals, shelving and lighting. Enter through the illuminated south-facing doorway; recover the memory cache using E.
- Added abandoned vehicles, destructible crates/barriers, climbing vegetation and denser crystalline growth. Vehicles and intact props block ground movement; destroyed props clear their collision.
- Melee, ranged attacks (when not targeting an enemy) and Sever Weaving damage nearby eligible props. Broken props produce bouncing debris and salvage loot. Destruction and collected interior caches persist in the original save format via optional fields.
- Added expanding magical shockwaves and transient effect lights; refined coat panels. Effects have bounded particle/debris counts.
- 218 simulated assertions pass across the four rendering capability modes. Previous v0.5 GitHub Actions run #13 passed both logic and actual Chromium WebGL smoke tests after the runner fix.

Limitations: the new interiors occupy ground floors only; full multi-story interiors, stairs, authored textures, skeletal animation, additional creature species and large-scale structural destruction remain unfinished. Props have simple box collision; furniture is largely decorative. The new v0.6 browser run must still be verified. Existing saves load without requiring new fields.


## v0.7 — Upper archives and creature diversity
- The three enterable buildings now contain walkable second floors, eighteen-step staircases, upper archive caches, extra lighting and indoor camera adjustments. Walk up the stairs at the right side of each building; press E near an archive cache.
- Breakable glass-like partitions on upper floors have collision, produce debris and persist across saves. Upper archive rewards are one-time and save-compatible.
- Gargoyles, Gutterlings and Glasshorns have different procedural silhouettes, animated limbs, health, speed, attack reach, windup and damage; they replace selected existing hostile encounters without changing the eight original save slots. Glasshorns in this prototype are territorial enemies, not simulated wildlife.
- Added blade energy inlay, grip and pommel, pistol barrel and grip details, and animated shield rings.
- 282 simulated assertions pass across four rendering configurations, including walking up stairs, save persistence, glass destruction and creature geometry. Existing saves remain supported.

Limitations: the new creature models use procedural geometry, not skinned skeletal meshes. Glass is an opaque stylized material; whole-building collapse and full tower interiors are not implemented. Actual v0.7 Chromium verification is pending. The stairs and upper floor are tested through simulated movement, not manually playtested.


## v0.8 — Resonance and material detail
- Added local-coordinate procedural cloth weave, scratched metal, skin grain and stone shading with distinct specular responses; textures require no external assets.
- **J** cycles four Weave patterns, **H** casts the selected pattern: Bind/Motion staggers nearby enemies (16 sickness), Invert/Motion pushes them away (19), Manifest/Memory awakens archive resonances (12), and Sever/Matter retains the original area attack (21). Q and X remain direct shortcuts.
- Optional quest: The Three Remember. Use Aether-Sight on the second floors of the Memory Clinic, Transit Archive and Relay Workshop, select Manifest/Memory and cast near each unawakened resonance. All three grant a one-time reward of five Essences and sixteen reserve rounds. Puzzle progress and selected pattern persist in saves.
- Gargoyles resist physical damage outside windup/stagger windows; Aether bypasses this defense. Wounded Gutterlings retreat during recovery. Glasshorns telegraph a collision-checked charge toward a recorded target; stagger interrupts it. The charge is currently resolved in a short discrete movement sequence, not a fully animated continuous dash.
- 354 simulated assertions pass across four capability modes (shared checks repeated per mode). v0.7 workflow #20 passed both logic and Chromium rendering; v0.8 browser verification is still pending.

Limitations: material detail is procedural shader work, not hand-painted textures or physically based asset scans. The modular Weave system uses four curated patterns rather than a fully composable spell grammar. Skeletal animation, expanded Myth-Forge choices, large-scale destruction and new world regions remain unfinished. Existing saves remain compatible.


## v0.9 — Myth-Forge, Lost Crossing and faction influence
- At the Myth-Forge press **K** to select a recipe and **E** to craft or equip it. Oathbreaker (2 Essences) boosts weapons; Swift Predator (3) reduces stamina costs; Defiance (4) grants 35% extra damage against elite enemies; Last Breath (3) reduces damage taken at or below 35 health by 35%. One enchantment is active at a time; owned enchantments can be re-equipped for free. Old Oathbreaker saves migrate automatically.
- The Lost Crossing: travel south from the starting plaza to the elevated skyway at z=39 using the Spindle tether. Activate Sight and cast Manifest/Memory near the first platform to reconstruct the 10-metre crossing. Walk across to recover 3 Essences and 8 reserve rounds. Bridge and cache persist in saves.
- Faction supply post at x=-4, z=30: **L** selects one of five factions, **E** supplies two Essences in exchange for eight reserve rounds, reputation and district influence. The post changes color to reflect the leading faction. This is a local influence prototype, not autonomous warfare or territory capture.
- The Unfallen now enters an enraged second phase below half health, with faster regular attacks and a telegraphed area slam that can be avoided or interrupted.
- 462 simulated assertions pass across four graphics capability modes. The previous v0.8 GitHub Actions run #23 succeeded. The expanded Chromium test now exercises crafting, faction support, reconstruction, traversal and saved state; v0.9 CI results remain pending.

Limitations: the enchantments use a shared Essence currency rather than individually collected conceptual ingredients. The bridge is a persistent authored reconstruction, not arbitrary mesh reconstruction. No new biome, skeletal rigging, full building collapse or autonomous faction war yet. Existing save format and offline WebGL implementation retained.


## v0.10 — Verdant Cathedral and regional faction activity
- Walk south beyond z=103 from the Neon Necropolis to enter a contiguous crystalline forest, with deterministic trees, roots, foliage, shrine lighting, physical trunk collision and a sanctuary at Rootgate (x=0, z=122). The playable southern boundary now extends to z=228.
- The Roots Remember: use V to activate Aether-Sight, then E at three living-memory shrines. Defeat the Heart Guardian near the southern Heart, then commune with the Heart to earn six Essences and sixteen reserve rounds. This is independent of the original city quest. Forest discoveries and defeated forest enemies persist.
- Once the forest is visited, five patrols and five supply convoys simulate at half-second intervals during active gameplay, even while the player returns to the city. Rival patrols exchange damage, respawn after defeat, and can capture three territorial points after uncontested occupation. Convoy deliveries and battles redistribute faction influence. Territory beacons display their owner's color.
- At Rootgate, L selects a faction and U accepts a supply contract. Follow the gold destination marker and press U near the destination to deliver cargo; receive three Essences, twelve reserve rounds and 25 reputation. Each faction contract is one-time. Contract, patrol, convoy and territory state persists.
- 566 simulated assertions pass across four rendering modes; previous v0.9 workflow #29 passed both logic and Chromium browser jobs. Expanded browser checks now exercise forest entry, contracts, memory shrines and forest rendering, with city and forest screenshot artifacts. Latest v0.10 browser result pending.

Limitations: forest terrain is largely flat with procedural vegetation, not a finished biome with authored assets. The guardian is an elite Glasshorn, not the full Mother of Roots boss. Faction NPCs fight one another but cannot yet be attacked or recruited by the player; convoys follow fixed routes and the simulation runs only during gameplay. No new weapon classes, full cinematic campaign, skeletal rigs or large-scale structural collapse in this update. Original save key remains supported.


## v0.11 — Mother of Roots and faction combat
- Added a triangulated elevation mesh with smooth normals, raised forest flanks, collision-ground support and a winding stylized stream with animated surface ripples. The central forest valley and existing quest locations stay flat for save compatibility.
- The Mother of Roots replaces the elite Glasshorn guardian in the existing forest encounter slot, retaining 125 health and existing defeated-guardian save compatibility. Its unique procedural bark-and-branch model has a glowing crown. Targeted root strikes are telegraphed; below half health the boss gains faster windups and a radial canopy pulse. Move outside the warning rings or stagger the boss.
- At Rootgate, select a faction with L and pledge or return to neutral with Y. While pledged, sword and pistol attacks can target hostile patrols and convoys. Allies are excluded from faction targeting. Provoked patrols retaliate, and defeated patrols or intercepted convoys transfer influence, grant Essence and reputation. Disabled convoys recover after eighteen seconds. Allegiance, interceptions and combat counts persist.
- 658 simulated assertions passed across four rendering modes, including the new terrain, boss, faction target selection, retaliation and save tests. v0.10 workflow #37 passed. The expanded Chromium suite includes Mother of Roots and faction combat checks and a boss screenshot artifact; latest v0.11 result pending.

Limitations: stream is a stylized animated surface, not fluid simulation; no swimming, waterfall or hydraulic erosion. Terrain height support uses an analytic surface approximated by the rendered mesh. Faction combat is opt-in, with simple pursuit/retaliation and no full convoy escort, recruitment or formations. The Mother uses procedural articulated geometry, not a skinned authored rig. Ashen Expanse, merchants, additional weapon classes and cinematic campaign expansion are still pending.


## v0.12 — Ashen Expanse and sanctuary trading
- Travel south beyond z=238 to the contiguous Ashen Expanse; southern movement bounds now extend to z=362. A separate triangulated dune heightfield, rock obstacles, petrified vegetation, warm atmospheric fog, obelisks and a vault provide the new region. The main valley remains level.
- Sandstorms cycle every 80 seconds of active desert time, reducing speed by up to 22%, draining stamina and suppressing recovery at full intensity. Exhaustion causes damage. The Ashen Outpost shelters players within eight units.
- The Broken Horizon: read both obelisks with Aether-Sight and E, defeat the elite vault guardian, then interact with the skyship archive for six Essences and twenty reserve rounds. Quest and enemy defeat state persists independently of previous regions.
- At Rootgate or Ashen Outpost, M cycles goods and N purchases/equips. Gravhammer and Threadbow cost five Essences each; ammunition (16 reserve rounds) costs one, restoration tonic costs two. Weapons are permanent purchases. Select using 1–4 or cycle with T. Gravhammer is a slow area melee attack with stagger; Threadbow is a long-range Aether attack using the shared ammunition pool. Existing weapons and enchantments remain compatible.
- 754 simulated assertions passed across four graphics capability configurations. v0.11 workflow #43 passed both logic and Chromium tests. New browser tests exercise desert entry, weapon purchases, echo discoveries and sandstorm rendering, with an additional screenshot artifact.

Limitations: desert terrain and assets are procedural, sandstorm visuals are particles rather than volumetric weather, and the vault guardian is an elite existing creature, not the full Walking Horizon boss. The traders are interaction points rather than animated merchant NPCs. Bow uses hitscan and shared ammo, not ballistic projectiles. Convoy escorts, companions, waterfalls, cinematic campaign and structural destruction remain pending. Latest v0.12 browser workflow is not yet confirmed.


## v0.13 — The Walking Horizon

The v0.13 development branch introduces the next campaign layer while retaining the original offline-first WebGL 2 build and the v0.12 save key.

- **The Walking Horizon:** a large, three-phase desert boss with a telegraphed ground rupture, armour phases and an expanded health pool. It appears after both horizon echoes are recovered.
- **Recruitable companions:** Mira, Rook and Sable can be recruited at the forest and desert camps for two Essences each. Recruited allies follow Kaelen and assist against nearby enemies.
- **Convoy escort:** start the Ashen Expanse convoy at the route entrance, protect its health while it travels to the vault, and receive Essences and ammunition on arrival.
- **Skyship construction and flight:** after defeating the desert boss and recovering the archive, construct a skyship at the vault for five Essences. Press O nearby to board; WASD steers, Space climbs and C descends.
- **The Crown of Clouds:** flying above the Ashen Expanse reveals three cloud-memory beacons. Recover all three to complete the region's first objective and unlock its reward.
- **Cinematic campaign beats:** boss arrival, convoy departure and arrival, skyship launch and Crown discovery now receive title-card sequences.
- **Animation pass:** companion locomotion, boss gait, convoy wheels and skyship hover / flight effects are animated procedurally.
- **Structural destruction:** Crown bridge supports are destructible; breaking one triggers a connected support collapse with debris and a cinematic warning.

### Accessing the new content

1. Travel through the Ashen Expanse and activate both horizon obelisks with Aether-Sight. The Walking Horizon appears after the second echo.
2. Defeat the boss, return to the horizon vault and interact to recover the skyship archive. Interact again at the vault to construct the ship.
3. Recruit companions by approaching Mira at the Verdant Cathedral camp, or Rook and Sable at the Ashen Outpost, then press E. Each recruit costs two Essences.
4. Start the convoy escort by approaching the marked carriage north of the Ashen Outpost and pressing E. Clear nearby threats while it moves toward the vault.
5. Board the completed skyship with O. Fly above the desert to discover the Crown of Clouds, then approach each glowing memory beacon and press E.
6. Attack the Crown bridge's marked supports to test the structural collapse system.

The v0.13 branch is an incremental gameplay prototype. Character and vehicle meshes remain procedural, the skyship flight model is intentionally arcade-like, the Crown is a first-pass floating region, and the convoy is a lightweight escort simulation rather than a full traffic / faction simulation. Actual device playtesting and browser rendering validation are still required. Existing v0.12 saves remain readable; v0.13 progression is stored in an optional nested save field.
