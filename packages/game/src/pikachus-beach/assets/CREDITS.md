# Pikachu's Beach placeholder art

Every PNG in this directory is an original placeholder drawn by `scripts/generate-sprites.ts`. They exist so the game
boots and plays with zero external assets; the renderer treats each file as optional and falls back to simple shapes
when one is missing.

## Swapping in real art

Drop a replacement PNG over any of these files and reload the page. Keep the file names, keep transparency, and keep the
pixel dimensions (or close to them) so the layout still lines up:

| File               | Size    | Drawn at                   |
| ------------------ | ------- | -------------------------- |
| `pikachu.png`      | 20 x 16 | centered on the surf lane  |
| `surfboard.png`    | 24 x 7  | under Pikachu's feet       |
| `cloud-a.png`      | 24 x 10 | sky, drifting clouds       |
| `cloud-b.png`      | 16 x 8  | sky, small yellow cloud    |
| `palm.png`         | 16 x 16 | HUD band and victory scene |
| `pikachu-head.png` | 8 x 8   | HUD progress marker        |

Regenerate the placeholders at any time with:

```sh
node src/pikachus-beach/scripts/generate-sprites.ts
```

## Licensing note

Pikachu and Pokémon are trademarks of Nintendo, Creatures Inc., and GAME CREATURE Inc. The placeholder shapes here are
this project's own crude drawings. If you replace them with traced or ripped sprites, do so only for private,
non-commercial use; ship original or licensed art otherwise.
