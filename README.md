# Between Worlds — Project Guide

An interactive story engine for Alyx's three-act novel.

---

## File Structure

```
alyx-story/
├── index.html   ← The engine (UI, styles, logic). Don't edit unless changing design.
├── act1.js      ← All Act One scenes (~14 chapters)
├── act2.js      ← All Act Two scenes (~14 chapters)
├── act3.js      ← All Act Three scenes (~14 chapters)
└── README.md    ← This file
```

**To run:** Open `index.html` in any browser. No server needed.

---

## How to Write a Scene

Every scene is a JavaScript object inside the `ACT1_SCENES`, `ACT2_SCENES`, or `ACT3_SCENES` array in the appropriate file.

### Minimal scene (no choices — auto-continue)
```js
{
  id: 'ch5_forest',
  chapter: 'Chapter Five',
  title: 'The Silver Trees',
  visual: 'revelation',
  narrative: `Alyx steps into the forest. The trees are silver.`,
  choices: [
    { text: 'Keep walking.', next: 'ch5_clearing' }
  ]
}
```

### Full scene with all options
```js
{
  id: 'ch7_confrontation',
  chapter: 'Chapter Seven',
  title: 'Face to Face',
  visual: 'house',
  narrative: `The main story text. Supports <em>italics</em> and <strong>bold</strong>.`,
  speech: { speaker: 'Cass', text: '"Dialogue goes here."' },
  narrative2: `More story after the first speech block.`,
  speech2: { speaker: 'Alyx', text: '"Alyx\'s reply."' },
  narrative3: `Final beat of the scene.`,
  speech3: { speaker: 'Seren', text: '"Third speaker if needed."' },
  choices: [
    {
      text: 'Trust her.',
      next: 'ch7_trust',
      trust: 1,                          // global trust delta
      power: 1,                          // power level delta (triggers flash)
      relationships: { 'Cass': 2 },      // character relationship deltas
      journal: 'Text added to journal.'  // Alyx's journal entry
    },
    {
      text: 'Walk away.',
      next: 'ch7_walkaway',
      trust: -1,
      relationships: { 'Cass': -1 }
    }
  ]
}
```

---

## Scene ID Conventions

Use a consistent naming pattern:
- `ch1_classroom` — chapter number + short description
- `ch7_confrontation_a` — use `_a`, `_b` for branch variants
- `ch14_act1_ending` — mark ending scenes clearly

IDs must be **unique across all three act files**.

---

## Visual Presets

The `visual` field picks a canvas atmosphere. Choose the one that fits the mood:

| Value | Description |
|-------|-------------|
| `classroom` | Dark classroom, violet window sky |
| `hallway` | Vanishing-point school corridor |
| `house` | Candlelit room with star maps |
| `revelation` | Violet otherworld with light shafts |
| `outside` | Dusk sky with crack of violet light |
| `night` | Star-filled night, mirror suggestion |

---

## State System

### Power (0–7)
Tracks how much of Alyx's ability has awakened.

| Level | Label |
|-------|-------|
| 0 | Suppressed |
| 1 | Stirring |
| 2 | Awakening |
| 3 | Fracturing |
| 4 | Surging |
| 5 | Unbound |
| 6 | Sovereign |
| 7 | Sovereign |

Add power with `power: 1` (or 2, 3) in a choice. Triggers purple screen flash.

### Trust (global)
A hidden -3 to +3 score. Used alongside power to select the Act 3 ending.

Add/subtract with `trust: 1` or `trust: -1` in a choice.

### Relationships
Per-character scores, displayed in the side panel — **but only once Alyx has met them.** Before a character is encountered, they don't appear in the panel at all. The moment a choice includes their name in `relationships`, they're revealed with a "Character met" toast notification, and stay visible for the rest of the story.

Characters appear in the order they're first met, not alphabetically.

```js
relationships: { 'Cass': 1, 'Seren': -1 }
```

To add a new character, just use their name in any choice's `relationships` object — the engine auto-registers them on first encounter. No other changes needed.

### Journal
Alyx's personal notes, shown in the side panel. Add an entry with:
```js
journal: 'What Alyx writes in her journal about this moment.'
```
Entries are shown newest-first with the chapter as a label.

---

## Act Endings

Mark a scene as an ending with `isEnding: true`. The engine will show an "End of Act" screen and a "Begin Act 2 →" button (or "Begin Again" for Act 3).

### Multiple endings (Act 3 only)
Add an `endings` object with four variants. The engine picks automatically:

```js
isEnding: true,
endingType: 'bittersweet', // default fallback
endings: {
  secret:      { title: '...', narrative: '...' }, // power >= 6 AND Cass >= 1
  good:        { title: '...', narrative: '...' }, // power >= 4 AND trust >= 1
  bittersweet: { title: '...', narrative: '...' }, // power >= 2
  dark:        { title: '...', narrative: '...' }  // fallback
}
```

---

## Adding New Characters to the Relationship Panel

Just use their name in any choice:
```js
relationships: { 'Mira': 1 }
```
The engine will automatically create the tracker entry. No other changes needed.

---

## Tips

- **Branch IDs must exist.** If a choice points to `next: 'ch5_forest'` and that scene doesn't exist in any act file, the engine will show an error message instead of crashing.
- **Scene order in the array doesn't matter** — scenes are indexed by `id`, not position.
- **Placeholder scenes** are already scaffolded in all three act files. Just replace the narrative text and choices.
- **Test often.** Open `index.html` in a browser and click through your new scenes as you write them.
