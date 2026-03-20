// ============================================================
//  BETWEEN WORLDS — ACT 3: "[ Your Act Title Here ]"
//  ~14 chapters | [ Brief arc description ]
//
//  See act1.js for full documentation on scene structure.
//
//  ACT 3 STORY NOTES:
//  - Alyx has full understanding of who she is
//  - She must choose: comply with the Architects, fight them, or
//    find a third path her mother couldn't imagine
//  - Cass's fate is determined by relationship score
//  - Multiple endings based on accumulated trust + power
//
//  ENDING TYPES (set endingType on your final scene):
//    "good"        — Alyx defeats the Architects, reunited with Seren
//    "bittersweet" — Victory with loss; Cass sacrifices herself / Seren stays behind
//    "dark"        — Alyx opens the door; the Architects win (but Alyx survives)
//    "secret"      — Unlocked only if power >= 6 AND Cass relationship >= 1:
//                    Alyx rewrites the suppressor into a weapon
//
// ============================================================

const ACT3_SCENES = [

  // ── Chapter 29 ─────────────────────────────────────────────
  {
    id: 'ch29_placeholder',
    chapter: 'Chapter Twenty-Nine',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Twenty-Nine — Act Three opens. Alyx knows the full truth. What does she do with it? ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch30_placeholder' }
    ]
  },

  {
    id: 'ch30_placeholder',
    chapter: 'Chapter Thirty',
    title: '[ Your Title Here ]',
    visual: 'outside',
    narrative: `<em>[ Chapter Thirty — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch31_placeholder' }
    ]
  },

  {
    id: 'ch31_placeholder',
    chapter: 'Chapter Thirty-One',
    title: '[ Your Title Here ]',
    visual: 'house',
    narrative: `<em>[ Chapter Thirty-One — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch32_placeholder' }
    ]
  },

  {
    id: 'ch32_placeholder',
    chapter: 'Chapter Thirty-Two',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Thirty-Two — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch33_placeholder' }
    ]
  },

  {
    id: 'ch33_placeholder',
    chapter: 'Chapter Thirty-Three',
    title: '[ Your Title Here ]',
    visual: 'night',
    narrative: `<em>[ Chapter Thirty-Three — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch34_placeholder' }
    ]
  },

  {
    id: 'ch34_placeholder',
    chapter: 'Chapter Thirty-Four',
    title: '[ Your Title Here ]',
    visual: 'outside',
    narrative: `<em>[ Chapter Thirty-Four — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch35_placeholder' }
    ]
  },

  {
    id: 'ch35_placeholder',
    chapter: 'Chapter Thirty-Five',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Thirty-Five — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch36_placeholder' }
    ]
  },

  {
    id: 'ch36_placeholder',
    chapter: 'Chapter Thirty-Six',
    title: '[ Your Title Here ]',
    visual: 'house',
    narrative: `<em>[ Chapter Thirty-Six — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch37_placeholder' }
    ]
  },

  {
    id: 'ch37_placeholder',
    chapter: 'Chapter Thirty-Seven',
    title: '[ Your Title Here ]',
    visual: 'night',
    narrative: `<em>[ Chapter Thirty-Seven — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch38_placeholder' }
    ]
  },

  {
    id: 'ch38_placeholder',
    chapter: 'Chapter Thirty-Eight',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Thirty-Eight — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch39_placeholder' }
    ]
  },

  {
    id: 'ch39_placeholder',
    chapter: 'Chapter Thirty-Nine',
    title: '[ Your Title Here ]',
    visual: 'outside',
    narrative: `<em>[ Chapter Thirty-Nine — The climax begins. Alyx faces the Architects. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch40_placeholder' }
    ]
  },

  {
    id: 'ch40_placeholder',
    chapter: 'Chapter Forty',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Forty — The climax peaks. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch41_placeholder' }
    ]
  },

  {
    id: 'ch41_placeholder',
    chapter: 'Chapter Forty-One',
    title: '[ Your Title Here ]',
    visual: 'outside',
    narrative: `<em>[ Chapter Forty-One — The resolution begins. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch42_finale' }
    ]
  },

  // ── Chapter 42 — Final Scene ───────────────────────────────
  // The engine will auto-select the ending based on state.
  // You can write all four ending variants here and let the
  // engine pick based on (power, trust, relationships.Cass).

  {
    id: 'ch42_finale',
    chapter: 'Chapter Forty-Two',
    title: 'Between Worlds',
    visual: 'revelation',
    narrative: `<em>[ Chapter Forty-Two — The ending. Write all four variants below and the engine will select based on Alyx\'s accumulated power, trust, and relationships. See ENDINGS in engine.js for how selection works. ]</em>`,
    isEnding: true,
    endingType: 'bittersweet', // default; engine may override
    choices: null,

    // Optional: ending variants keyed by type
    // The engine checks these in order: secret → good → bittersweet → dark
    endings: {
      secret: {
        title: 'Rewritten',
        narrative: `<em>[ SECRET ENDING — Unlocked when power >= 6 and Cass relationship >= 1. Write here. ]</em>`
      },
      good: {
        title: 'Home',
        narrative: `<em>[ GOOD ENDING — Write here. ]</em>`
      },
      bittersweet: {
        title: 'Between Worlds',
        narrative: `<em>[ BITTERSWEET ENDING — Write here. ]</em>`
      },
      dark: {
        title: 'The Door Opens',
        narrative: `<em>[ DARK ENDING — Write here. ]</em>`
      }
    }
  }

];

if (typeof module !== 'undefined') module.exports = ACT3_SCENES;
