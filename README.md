# The Brass Key — Escape Room

A complete escape-room game in one self-contained page: `game/index.html`.
No build step, no server, no internet, no external assets — all art is CSS/emoji,
all sound is generated with WebAudio, and all logic is inline JavaScript.

## Play

Open `game/index.html` in a desktop browser, or serve it locally:

```
node serve.ts   # then open http://localhost:8080
```

## The room

One room in a single frame, five linked locks, a clue hidden in plain sight,
a keypad and a dial, and an inventory of everything you find:

1. Painting-order sequence puzzle → Brass Key
2. Locked cabinet (use the key from inventory) → Screwdriver + Train Ticket
3. Set-the-clock puzzle (the time is on the ticket) → Battery
4. Radio repair + tuning dial → the safe code, spoken aloud
5. Safe keypad → Golden Key → the exit door

Plus a clue journal, a contextual objective line, progressive hints, a timer,
a move counter, locks-opened progress, sound toggle, restart, keyboard focus
states, aria labels, and a confetti win screen with your final time.

## Hand-in

`main.ts` (Node 22+, standard library only) copies `game/` and `screenshots/`
to the output folder and writes `dossier.json` with the vendored
`vendor/makefun-game.ts` library:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/uk45549-cpu/brass-key-escape-room/rank.svg)
![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/uk45549-cpu/brass-key-escape-room/reward.svg)
