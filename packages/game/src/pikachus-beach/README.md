# Pikachu's Beach

A browser clone of the Pikachu's Beach minigame from Pokémon Yellow's Game Boy Color compatibility mode, built with
React and a 2D canvas. Pikachu surfs swells toward the shore; hold the control pad to spin flips in the air, stick the
landing, and reach the beach before your endurance runs out.

The original minigame is described at [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Pikachu%27s_Beach).

## Running it

From the repository root, with the workspace installed:

```sh
npm --workspace=packages/game run start
```

Then visit `http://localhost:3000/pikachus-beach/`.

## Controls

| Input                    | Action                                 |
| ------------------------ | -------------------------------------- |
| Left or right arrow, A D | Hold to spin flips while airborne      |
| Enter, Space, Z, Up, W   | Start, confirm, continue               |
| Down, S                  | Answer NO on the title screen          |
| Escape, Backspace        | Quit a run                             |
| Touch or click           | Left half spins left, right half right |

The title screen's YES and NO boxes answer the original's "Pi-Ka-chu knows surf?" gate: tap them, or press Up/W (YES)
and Down/S (NO).

## Rules

- Endurance (HP) starts at 6000 and drains one point per frame; it is also the run timer.
- Waves roll in from the front at variable heights. A swell's leading face lifts Pikachu as it flows under him, then the
  crest throws him off its peak; flips can only be spun after he leaves the crest.
- Each completed rotation is a flip: 50 for one, 150 for two in the same direction, 180 for two in opposite directions,
  350 for three in the same direction, 500 for three mixed.
- Releasing the pad snaps the spin to a stop. Land with the spin settled to bank the points and speed up; land while
  still spinning fast and Pikachu wipes out, losing 400 endurance and some distance.
- Reach the shore for the victory screen. The final score is radness plus remaining endurance, and the high score is
  kept in local storage.

## Layout

- `index.tsx`, `index.html`, `index.css`: the page shell and the React root.
- `game/pikachus-beach.tsx`: the React component; owns the canvas, the fixed-timestep loop, audio, and the menu state
  machine.
- `game/state.ts`, `game/waves.ts`, `game/scoring.ts`: the pure simulation.
- `game/render.ts`, `game/font.ts`, `game/sprites.ts`: canvas drawing.
- `game/input.ts`, `game/audio.ts`: keyboard/touch input and WebAudio synth.
- `scripts/generate-sprites.ts`: regenerates the placeholder PNGs in `assets/` (see `assets/CREDITS.md` for swapping in
  real art).

## Tests

Unit tests cover the scoring table and the simulation:

```sh
npm --workspace=packages/game run vitest:run -- src/pikachus-beach
```
