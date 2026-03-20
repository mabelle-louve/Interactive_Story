// ============================================================
//  BETWEEN WORLDS — ACT 2: "[ Your Act Title Here ]"
//  ~14 chapters | [ Brief arc description ]
//
//  See act1.js for full documentation on scene structure.
//
//  ACT 2 STORY NOTES:
//  - Alyx is now in her birth world, with Seren
//  - She learns the full truth about why she was hidden
//  - She discovers Cass's true allegiances (or chooses to trust her anyway)
//  - The Architects close in
//  - Act ends with a major betrayal or sacrifice
//
// ============================================================

const ACT2_SCENES = [

  // ── Chapter 15 ─────────────────────────────────────────────
  {
    id: 'ch15_arrival',
    chapter: 'Chapter Fifteen',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Fifteen — Alyx\'s first full day in Seren\'s world. What does she see? How does Seren treat her? What feels familiar vs. alien? ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch16_placeholder' }
    ]
  },

  {
    id: 'ch16_placeholder',
    chapter: 'Chapter Sixteen',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Sixteen — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch17_placeholder' }
    ]
  },

  {
    id: 'ch17_placeholder',
    chapter: 'Chapter Seventeen',
    title: '[ Your Title Here ]',
    visual: 'outside',
    narrative: `<em>[ Chapter Seventeen — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch18_placeholder' }
    ]
  },

  {
    id: 'ch18_placeholder',
    chapter: 'Chapter Eighteen',
    title: '[ Your Title Here ]',
    visual: 'house',
    narrative: `<em>[ Chapter Eighteen — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch19_placeholder' }
    ]
  },

  {
    id: 'ch19_placeholder',
    chapter: 'Chapter Nineteen',
    title: '[ Your Title Here ]',
    visual: 'night',
    narrative: `<em>[ Chapter Nineteen — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch20_placeholder' }
    ]
  },

  {
    id: 'ch20_placeholder',
    chapter: 'Chapter Twenty',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Twenty — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch21_placeholder' }
    ]
  },

  {
    id: 'ch21_placeholder',
    chapter: 'Chapter Twenty-One',
    title: '[ Your Title Here ]',
    visual: 'outside',
    narrative: `<em>[ Chapter Twenty-One — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch22_placeholder' }
    ]
  },

  {
    id: 'ch22_placeholder',
    chapter: 'Chapter Twenty-Two',
    title: '[ Your Title Here ]',
    visual: 'house',
    narrative: `<em>[ Chapter Twenty-Two — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch23_placeholder' }
    ]
  },

  {
    id: 'ch23_placeholder',
    chapter: 'Chapter Twenty-Three',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Twenty-Three — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch24_placeholder' }
    ]
  },

  {
    id: 'ch24_placeholder',
    chapter: 'Chapter Twenty-Four',
    title: '[ Your Title Here ]',
    visual: 'night',
    narrative: `<em>[ Chapter Twenty-Four — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch25_placeholder' }
    ]
  },

  {
    id: 'ch25_placeholder',
    chapter: 'Chapter Twenty-Five',
    title: '[ Your Title Here ]',
    visual: 'outside',
    narrative: `<em>[ Chapter Twenty-Five — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch26_placeholder' }
    ]
  },

  {
    id: 'ch26_placeholder',
    chapter: 'Chapter Twenty-Six',
    title: '[ Your Title Here ]',
    visual: 'house',
    narrative: `<em>[ Chapter Twenty-Six — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch27_placeholder' }
    ]
  },

  {
    id: 'ch27_placeholder',
    chapter: 'Chapter Twenty-Seven',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Twenty-Seven — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch28_act2_ending' }
    ]
  },

  // ── Act 2 Ending ───────────────────────────────────────────
  // Multiple endings possible based on relationship scores
  {
    id: 'ch28_act2_ending',
    chapter: 'Chapter Twenty-Eight',
    title: '[ Act Two Ending ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Twenty-Eight — Act Two closing scene. This should feel like the ground giving way — a major revelation, betrayal, or sacrifice that redefines everything. ]</em>`,
    isEnding: true,
    endingType: 'dark',
    choices: null
  }

];

if (typeof module !== 'undefined') module.exports = ACT2_SCENES;
