// ============================================================
//  BETWEEN WORLDS — ACT 1: "The Crack in Everything"
//  ~14 chapters | Alyx discovers her powers & meets Cass
//
//  HOW TO ADD A SCENE:
//  Each scene is an object in the ACT1_SCENES array.
//
//  Required fields:
//    id        — unique string key, e.g. "ch1_classroom"
//    chapter   — display label, e.g. "Chapter One"
//    title     — scene title
//    visual    — canvas preset: "classroom" | "hallway" | "house"
//                              | "revelation" | "outside" | "night"
//    narrative — main story text (supports <em> and <strong>)
//
//  Optional fields:
//    speech    — { speaker: "Name", text: "..." }
//    speech2, speech3 — additional speech blocks
//    narrative2, narrative3 — additional narrative paragraphs
//    choices   — array of choice objects (omit for auto-continue scenes)
//    isEnding  — true marks an act ending scene
//    endingType — "good" | "bittersweet" | "dark" (for act endings)
//
//  Choice object:
//    { text, next, trust, power, journal, relationships }
//    next         — id of the next scene
//    trust        — global trust delta (-2 to +2)
//    power        — power level delta (0 to +3)
//    journal      — string to add to Alyx's journal
//    relationships — object of { characterName: delta }
//                    e.g. { "Cass": -1, "Seren": 1 }
//
// ============================================================

const ACT1_SCENES = [

  // ── Chapter 1 ──────────────────────────────────────────────
  {
    id: 'ch1_intro',
    chapter: 'Chapter One',
    title: 'The Accident',
    visual: 'outside',
    narrative: `&emsp; The girls get into Tania's car; Morgan sits in the passenger seat while Alyx sits in the back. Tania slowly pulls out of the parking lot, and they head down the street.
    "So Lexy, when do you think you will start driving classes?" Morgan asks, breaking the silence. Alyx shrugs. "I don't know. I haven't gotten to talk with mom yet."
    \n
    \n
     &emsp; Tania glances back at her through the rearview mirror. "Well, you should probably start soon. You don't want to be the only one in our grade who can't drive." Alyx nods, but doesn't say anything else. 
     "Did you ever tell her you passed the written test ages ago? "Morgan asks. "I did, but she was more interested in that stupdi case she's working on. I don't think she even remembers that I passed it." Alyx says, her voice flat.
     Tania: "Girl, I don't know how you put up with that. Papa lives far away but he is still more involved than your mom" Alyx doesn't respond. She is staring out the window, watching the trees and houses go by.
     Morgan gives Tania a sidelong glance, "Look Lexy, you're smart. 
     if anyone can figure out a way to get through to your mom, it's you. You can't just give up on her. "
     "It's like since we lost dad, mom hasn't been the same. Dad was the glue that held us together, and now that he's gone, it's like we're all just drifting apart. I don't know how to fix it." Alyx says, her voice breaking slightly.
     Tania reaches back and gives Alyx's shoulder a reassuring squeeze. "I know it's hard, but you have to try. Maybe you can talk to her about how you're feeling. She might not even realize that she's been distant." Alyx nods, but still looks out the window, lost in thought.
     \n
     \n
     &emsp; As Tania turns back to look at the road, Morgan sees a blob of black and white in the middle of the road. "Tania, watch out!" she yells. Tania slams on the brakes, but it's too late, unable to stop in time, Tania tries to swerve but the car plunged over the curb barely missing the streetlight.
     
     "Did we hit it?" Tania asks, her voice trembling. Morgan looks out the window "I don't see anything." Alyx doesn't say anything, she steps out of the car and looks around. "it's not moving." Alyx says, the girls get out of the car and look where Alyx is pointing. They see a small cat lying by the curb. "I don't see any blood" Morgan says, "Maybe it's just unconscious." Tania says, "We should take it to the vet, maybe it can be saved." Alyx nods, "Yeah, let's go." Alyx picks up the cat and gently holds her in her arms. The cat slowly opens her eyes and looks up at ALyx. "It's okay, we're going to help you." Alyx says softly. The cat drifts back to sleep in her arms. As they drive to the vet, traffic was getting heavier. Alyx kept glancing down at the cat in her arms, making sure it was still breathing............`,

     choices: [
      { text: 'Continue', next: 'ch1_classroom' }
    ]

  },
      
  {
    id: 'ch1_classroom',
    chapter: 'Chapter One',
    title: 'The Crack in Everything',
    visual: 'outside',
    narrative: `It happens during third period.

Alyx is sitting in the back of AP History, half-listening to Mr. Donovan drone about the fall of empires, when the girl three rows up drops her phone. It skids under a desk. Nobody moves to get it.

<em>I should pick that up,</em> Alyx thinks absently — and then the phone <em>slides back</em> across the floor on its own, returning to the girl's hand like it was never dropped at all.

The girl blinks. Alyx blinks harder.

The edges of her vision shimmer. She grips the desk. The fluorescent lights above her flicker once, twice, and then every window in the classroom shows a different sky. Not the grey Missouri afternoon outside. Something violet. Something <em>vast.</em>

Then, just as fast: it's gone. Normal. Wednesday.

Nobody noticed. Nobody except the girl with the phone, who is now staring directly at Alyx with an expression that isn't surprise.

It's <strong>recognition.</strong>`,
    choices: [
      {
        text: 'Hold still. Pretend nothing happened. Watch the girl.',
        next: 'ch1_watch',
        relationships: { 'Cass': 0 },
        journal: 'Something happened in History today. I moved something without touching it. The windows showed a different sky — violet, like nothing I\'ve ever seen. A girl saw. She looked like she already knew.'
      },
      {
        text: 'Grab your bag and get out of class — you need air.',
        next: 'ch1_hallway_escape',
        relationships: { 'Cass': 0 },
        journal: 'I ran out of class today. I don\'t know what else to do when reality stops making sense.'
      },
      {
        text: 'Lean forward. Make eye contact. See what she does.',
        next: 'ch1_eye_contact',
        trust: 1,
        relationships: { 'Cass': 1 },
        journal: 'I made eye contact with her. She nodded — like she\'d been waiting for me to notice her.'
      }
    ]
  },

  // ── Chapter 1 branches ─────────────────────────────────────
  {
    id: 'ch1_watch',
    chapter: 'Chapter One',
    title: 'Still Water',
    visual: 'classroom',
    narrative: `Alyx keeps her eyes on her notebook and her breathing even. She's good at this — at making herself small, unreadable. Seventeen years of practice.

But from the corner of her eye, she watches.

The girl — dark hair, silver earrings shaped like moons — doesn't look away for a full minute. Then she turns back to the front of the class, and something about her stillness feels deliberate. <em>Staged.</em>

After the bell, the girl waits at the door.`,
    speech: { speaker: 'Unknown Girl', text: '"You dropped something," she says, holding out a folded piece of paper.' },
    narrative2: `Alyx didn't drop anything. She takes it anyway.

Inside: a hand-drawn symbol — a circle bisected by a crescent — and below it, an address. And beneath that, in handwriting that slants like it's trying to run:

<strong>"You're not safe here. But I can explain. — Cass"</strong>`,
    choices: [
      {
        text: 'Go to the address after school.',
        next: 'ch2_house',
        trust: 1,
        relationships: { 'Cass': 1 },
        journal: 'She gave me a note. An address. She signed it "Cass." I\'m going.'
      },
      {
        text: 'Throw the note away. This feels like a trap.',
        next: 'ch1_denial',
        trust: -1,
        relationships: { 'Cass': -1 },
        journal: 'I threw the note away. But I memorized the address first. I hate that I memorized the address first.'
      }
    ]
  },

  {
    id: 'ch1_hallway_escape',
    chapter: 'Chapter One',
    title: 'Outside the Frame',
    visual: 'hallway',
    narrative: `The hallway smells like floor wax and old lunch. Alyx leans against the lockers and presses her palms flat against the cool metal.

<em>Breathe.</em>

She closes her eyes and she can still see it — that purple sky, those impossible clouds, the way the light <em>moved</em> differently there. Like it had weight.

When she opens her eyes, a girl is standing six feet away, leaning against the opposite wall. Not in a threatening way. In a <em>waiting</em> way.

Dark hair. Silver moon earrings. She shouldn't be out of class either.`,
    speech: { speaker: 'Cass', text: '"You shouldn\'t have been able to do that. Not yet. Something\'s breaking loose."' },
    choices: [
      {
        text: '"Do what? I didn\'t do anything."',
        next: 'ch1_denial_hallway',
        relationships: { 'Cass': 0 }
      },
      {
        text: '"Who are you? How long have you been watching me?"',
        next: 'ch1_who_are_you',
        relationships: { 'Cass': 0 },
        journal: 'She was waiting for me in the hallway. She knew what happened before I could explain it.'
      }
    ]
  },

  {
    id: 'ch1_eye_contact',
    chapter: 'Chapter One',
    title: 'Mutual Recognition',
    visual: 'classroom',
    narrative: `Alyx leans forward just slightly — enough. The girl's chin lifts. A small, careful nod.

<em>She knows something.</em>

The rest of class passes at geological speed. When the bell finally rings, the girl is already at Alyx's desk before Alyx has her bag zipped. She's close enough that Alyx can see the moon-shaped earrings, the faint scar above her left brow.`,
    speech: { speaker: 'Cass', text: '"My name is Cass. I\'ve been looking for you for a very long time, Alyx. We need to talk — not here."' },
    narrative2: `She says Alyx's name like she already knew it. Like she's said it a hundred times before, in empty rooms, practicing.`,
    choices: [
      {
        text: '"How do you know my name? I\'ve never met you."',
        next: 'ch1_who_are_you',
        relationships: { 'Cass': 0 }
      },
      {
        text: 'Go with her. Something in your gut says to trust this.',
        next: 'ch2_house',
        trust: 1,
        relationships: { 'Cass': 2 },
        journal: 'I went with her. I don\'t know why. Something about her felt like a door I\'d been looking for.'
      }
    ]
  },

  {
    id: 'ch1_denial',
    chapter: 'Chapter One',
    title: 'Denial',
    visual: 'night',
    narrative: `The note goes in the first trash can Alyx passes.

She tells herself it was a prank. Senior year is full of weirdos. She almost believes it.

That night, she can't sleep. Every time she closes her eyes she sees that violet sky — breathtaking and terrifying and somehow <em>familiar</em>, like a word she's forgotten how to say.

At 2am, her bedroom mirror fogs over from the inside. Letters form in the condensation, slow and deliberate:

<strong>YOU CANNOT UNSEE IT</strong>

Then a symbol — a circle, bisected by a crescent.

Alyx stares at it for a long time. Then she picks up her phone and searches the address from memory. She wrote it down before she threw the note away.

<em>She knew she would.</em>`,
    choices: [
      {
        text: 'Go to the address in the morning.',
        next: 'ch2_house',
        power: 1,
        journal: 'The mirror wrote to me last night. I\'m done pretending. Going to the address.'
      }
    ]
  },

  {
    id: 'ch1_denial_hallway',
    chapter: 'Chapter One',
    title: 'The Lie Doesn\'t Fit',
    visual: 'hallway',
    narrative: `Cass smiles — not unkindly.`,
    speech: { speaker: 'Cass', text: '"The phone came back to that girl\'s hand. The windows showed a different sky. You felt it when it happened — that vertigo, like stepping off a ledge." She tilts her head. "Do you want to keep pretending, or do you want to know what you are?"' },
    choices: [
      {
        text: '"Fine. Talk. But I\'m not promising to believe you."',
        next: 'ch2_house',
        relationships: { 'Cass': 0 }
      },
      {
        text: '"Leave me alone. I mean it."',
        next: 'ch1_denial',
        trust: -1,
        relationships: { 'Cass': -1 }
      }
    ]
  },

  {
    id: 'ch1_who_are_you',
    chapter: 'Chapter One',
    title: 'The Watcher',
    visual: 'hallway',
    narrative: `Cass doesn't flinch.`,
    speech: { speaker: 'Cass', text: '"Long enough to know what you can do. Long enough to know that today wasn\'t the first time — just the first time you noticed." She glances down the empty hallway. "I know your name because your real name is older than that one. Alyx is just what they called you here."' },
    narrative2: `Something cold moves through Alyx's chest. Not fear exactly. Something more like recognition meeting dread.`,
    choices: [
      {
        text: '"My \'real name\'? What does that mean?"',
        next: 'ch2_house',
        trust: 1,
        relationships: { 'Cass': 1 }
      },
      {
        text: '"I think you should stay away from me."',
        next: 'ch1_denial',
        trust: -1,
        relationships: { 'Cass': -1 }
      }
    ]
  },

  // ── Chapter 2 ──────────────────────────────────────────────
  {
    id: 'ch2_house',
    chapter: 'Chapter Two',
    title: 'The House on Delmar',
    visual: 'house',
    narrative: `The address leads to a narrow house wedged between a laundromat and a shuttered diner on Delmar. The porch light is on even though it's barely 4pm.

Cass opens the door before Alyx knocks.

Inside: maps on the walls. Not city maps — <em>star</em> maps, constellation charts, and hand-drawn diagrams of things that have no name. Candles on every flat surface, some burned to stubs.

Cass pours two cups of tea Alyx didn't ask for and sits across from her at a small table.`,
    speech: { speaker: 'Cass', text: '"I\'m going to tell you something and you\'re going to want to call me crazy. I need you to wait until I\'m finished."' },
    narrative2: `She leans forward. Her eyes are steady. Whatever she is, she's not afraid.`,
    speech2: { speaker: 'Cass', text: '"You\'re not from here, Alyx. Not from this world. You were brought to Earth when you were two years old. There\'s a suppressor woven into you — something that\'s been holding back your power. But it\'s fracturing now. That\'s what happened in class today."' },
    choices: [
      {
        text: '"Taken from my mother? By who — and why would they want me?"',
        next: 'ch2_architects',
        trust: 1,
        power: 1,
        relationships: { 'Cass': 1 },
        journal: 'She says I\'m not from here. That something inside me has been holding my power back. I believed her before she finished the sentence. That scares me.'
      },
      {
        text: '"That\'s insane. What proof do you have?"',
        next: 'ch2_proof',
        trust: -1,
        relationships: { 'Cass': 0 }
      }
    ]
  },

  {
    id: 'ch2_architects',
    chapter: 'Chapter Two',
    title: 'The Architects',
    visual: 'house',
    narrative: `Cass wraps her hands around her tea cup.`,
    speech: { speaker: 'Cass', text: '"They call themselves the Architects. They collect people like you — people with the ability to bend reality. You were brought here because of what you\'d become. Because in your world, you\'re... significant."' },
    narrative2: `<em>Significant.</em> The word lands strangely. Alyx has spent her whole life feeling like background noise.`,
    speech2: { speaker: 'Cass', text: '"The suppressor they put in you was designed to keep your power locked down until they needed you. Something\'s disrupting it now — I think it\'s your age. You\'re reaching the threshold."' },
    narrative3: `Alyx feels it then — a low hum behind her sternum, like a string being plucked. Something waking up.`,
    choices: [
      {
        text: '"You said my mother. Is she still alive?"',
        next: 'ch3_mother_alive',
        trust: 2,
        power: 1,
        relationships: { 'Cass': 1, 'Seren': 1 },
        journal: 'She mentioned my mother. I didn\'t know I\'d been waiting my whole life for someone to say those words until she said them.'
      },
      {
        text: '"What do the Architects want me to do for them?"',
        next: 'ch2_leverage',
        relationships: { 'Cass': 0 }
      }
    ]
  },

  {
    id: 'ch2_proof',
    chapter: 'Chapter Two',
    title: 'Show Me',
    visual: 'house',
    narrative: `Cass sets down her tea and holds out her hand, palm up.

On her wrist: the same symbol from the note. Not a tattoo — it seems to move slightly, like something breathing beneath the skin.`,
    speech: { speaker: 'Cass', text: '"I can\'t show you your world. Not yet. But I can show you what the suppressor looks like."' },
    narrative2: `She reaches across the table — carefully, waiting for permission — and presses two fingers to Alyx's collarbone.

The world goes sideways.

For three seconds, she can <em>see</em> it: a lattice of something dark, woven into her like stitching, embedded deep. It pulses wrongly. It doesn't belong.

Then it's gone.`,
    speech2: { speaker: 'Cass', text: '"Still think I\'m crazy?"' },
    choices: [
      {
        text: '"No. But I have questions. A lot of them."',
        next: 'ch2_architects',
        trust: 1,
        power: 1,
        journal: 'She showed me the suppressor. I could see it — inside me, like black thread. It felt wrong. Like it was never supposed to be there.'
      }
    ]
  },

  {
    id: 'ch2_leverage',
    chapter: 'Chapter Two',
    title: 'Leverage',
    visual: 'house',
    narrative: `Cass hesitates. Just a beat — but Alyx catches it.`,
    speech: { speaker: 'Cass', text: '"There\'s a door. Between this world and yours. It can only be opened by someone with your specific ability. They want you to open it — wide enough that they can move through."' },
    narrative2: `The candles flicker. Alyx thinks about the windows in class, showing that violet sky. She thinks about how <em>easy</em> it felt.

She thinks about what could walk through a door like that.`,
    choices: [
      {
        text: '"And if I refuse?"',
        next: 'ch2_refuse',
        relationships: { 'Cass': 0 }
      },
      {
        text: '"So you\'re here to warn me. Or to recruit me."',
        next: 'ch2_warn_recruit',
        trust: -1,
        relationships: { 'Cass': -1 },
        journal: 'She wants me to open a door between worlds. I don\'t know whose side she\'s on.'
      }
    ]
  },

  {
    id: 'ch2_refuse',
    chapter: 'Chapter Two',
    title: 'Consequence',
    visual: 'house',
    narrative: `Cass looks at her steadily.`,
    speech: { speaker: 'Cass', text: '"If you refuse, they find another way." She slides a folded photograph across the table. "This is your mother. Her name is Seren. And the Architects didn\'t kidnap you from her — she\'s the one who hid you here."' },
    choices: [
      {
        text: '"You\'re saying she chose to give me away?"',
        next: 'ch3_mother_truth',
        trust: -1,
        relationships: { 'Seren': -1 }
      },
      {
        text: '"What aren\'t you telling me about yourself, Cass?"',
        next: 'ch3_cass_mask',
        trust: -1,
        relationships: { 'Cass': -2 },
        journal: 'Something is off about her. Too smooth. Too prepared for every question I ask.'
      }
    ]
  },

  {
    id: 'ch2_warn_recruit',
    chapter: 'Chapter Two',
    title: 'Intentions',
    visual: 'house',
    narrative: `Cass tilts her head. Something shifts in her expression — Alyx can't quite read it, which unsettles her more than anything else.`,
    speech: { speaker: 'Cass', text: '"Does it matter which? Both, if you want to be technical. I\'m here because the situation is moving faster than expected. And because you deserve to know what you are before someone else defines it for you."' },
    narrative2: `<em>Reasonable words. Too reasonable.</em>

Alyx looks at the maps on the walls. The candles. The practiced ease of everything Cass says and does. This doesn't feel like a rescue. It feels like a recruitment pitch.`,
    choices: [
      {
        text: '"Tell me about my mother. The real story."',
        next: 'ch3_mother_truth',
        relationships: { 'Cass': -1, 'Seren': 1 }
      },
      {
        text: '"I think I need to find things out on my own."',
        next: 'ch3_cass_mask',
        trust: -2,
        relationships: { 'Cass': -2 },
        power: 1,
        journal: 'I\'m done letting her control the information. I\'m going to find out what\'s real myself.'
      }
    ]
  },

  // ── Chapter 3 ──────────────────────────────────────────────
  {
    id: 'ch3_mother_alive',
    chapter: 'Chapter Three',
    title: 'The Hardest Question',
    visual: 'house',
    narrative: `Something crosses Cass's face. Not quite pain. Something more complicated.`,
    speech: { speaker: 'Cass', text: '"Yes. She\'s alive." A pause. "She\'s been looking for you since the day you were taken."' },
    narrative2: `Alyx doesn't say anything. She's afraid that if she opens her mouth, something she can't take back will come out — grief she didn't know she was holding, or rage, or both.

A mother. She has a <em>mother</em> who looked for her.`,
    speech2: { speaker: 'Cass', text: '"I can help you find her. I know how to get you back. But Alyx —" Cass hesitates. "There are things you should know about her first. About why she never came herself."' },
    choices: [
      {
        text: '"Tell me everything. Right now."',
        next: 'ch3_mother_truth',
        trust: 1,
        relationships: { 'Cass': 1, 'Seren': 1 },
        journal: 'My mother is alive. She looked for me. I have to hold that carefully or I think it will break me open.'
      },
      {
        text: '"Take me to her first. I\'ll ask her myself."',
        next: 'ch3_crossing',
        power: 1,
        relationships: { 'Seren': 2 }
      }
    ]
  },

  {
    id: 'ch3_mother_truth',
    chapter: 'Chapter Three',
    title: 'The Truth About Her Mother',
    visual: 'revelation',
    narrative: `Cass sets down her cup. She looks, for a moment, like she'd rather be anywhere else.`,
    speech: { speaker: 'Cass', text: '"Your mother is Seren. She\'s old, Alyx. Ancient. She has power that makes yours look like a candle next to a star." A pause. "She has enemies. The worst kind — the kind who would use you to get to her."' },
    narrative2: `<em>Oh.</em>

The thought arrives slowly, like water finding cracks.`,
    speech2: { speaker: 'Cass', text: '"She didn\'t put you here because she didn\'t want you. She put you here because it was the only place they couldn\'t easily reach you. She hid your power to keep you from glowing like a beacon." Cass\'s voice is careful, precise. "Alyx — the Architects didn\'t take you from your mother. Your mother is the one who hid you here."' },
    narrative3: `The room is very quiet.

Alyx stares at her hands. She thinks about the note that slid itself back across a classroom floor. She thinks about the sky on the other side of glass.

<em>She hid you. Because she loved you. And someone has been lying to you about which part of that to be angry at.</em>`,
    choices: [
      {
        text: '"Then who is Cass, really — why does she know all this?"',
        next: 'ch3_cass_mask',
        trust: -2,
        power: 2,
        relationships: { 'Cass': -2 },
        journal: 'My mother hid me. She wasn\'t taken from — she did the hiding. That means everything Cass told me before was shaped to lead me somewhere. Why?'
      },
      {
        text: '"I want to go home. To my real home."',
        next: 'ch3_crossing',
        power: 2,
        relationships: { 'Seren': 2 },
        journal: 'I want to meet her. I want to look my mother in the face and understand why. I\'m ready.'
      }
    ]
  },

  {
    id: 'ch3_cass_mask',
    chapter: 'Chapter Three',
    title: 'The Mask Slips',
    visual: 'revelation',
    narrative: `Alyx watches Cass's face very carefully as she asks the question.

And there it is — a fraction of a second where the composure cracks. Something behind the eyes recalculating.`,
    speech: { speaker: 'Alyx', text: '"You\'re not just someone who found me. You\'re not even on my side, are you? You\'re one of them."' },
    narrative2: `The candles flicker. The temperature drops two degrees.

Cass is quiet for a long moment. When she speaks, her voice has changed — less warm. More measured.`,
    speech2: { speaker: 'Cass', text: '"I\'m someone who was given a job. The job was to get close to you, earn your trust, and make sure that when the time came, you\'d walk through that door willingly." She meets Alyx\'s gaze. "But I\'ve been watching you for six months. And I think you deserve the truth even if it means I\'ve failed."' },
    narrative3: `The room is very still.

<em>She's telling the truth now. That's the terrifying part.</em>`,
    choices: [
      {
        text: '"What IS the truth, then? All of it."',
        next: 'ch3_mother_truth',
        trust: 0,
        power: 2,
        relationships: { 'Cass': 1 },
        journal: 'She admitted it. She was sent to manipulate me. And then she told me anyway. I don\'t know what to do with that.'
      },
      {
        text: 'Stand up. Walk to the door. You need space to think.',
        next: 'ch3_outside',
        trust: -1,
        power: 2,
        relationships: { 'Cass': -1 },
        journal: 'I needed air. I needed to be somewhere she wasn\'t.'
      }
    ]
  },

  {
    id: 'ch3_outside',
    chapter: 'Chapter Three',
    title: 'What You Carry',
    visual: 'outside',
    narrative: `The evening air hits her face. Alyx walks until the house is half a block behind her, then stops on the sidewalk and looks up.

The sky over Delmar is orange and grey. Ordinary. And somehow, for the first time, she can see past it — like a scrim on a stage, and behind it: <strong>violet.</strong>

Her power isn't a mistake. It isn't something the Architects gave her or stole from her or contained. It was always there, waiting. Her mother put it there, built into her like a heartbeat.

Hidden so no one could use it.

Hidden so <em>she</em> could find it herself.

Alyx lifts her hand. Looks at her palm. And rewrites just a small piece of the sky — a break in the clouds, a single shaft of that violet light pouring through, warm and ancient and <strong>hers.</strong>`,
    choices: [
      {
        text: 'Go back inside. There\'s more to learn.',
        next: 'ch3_crossing',
        power: 3,
        journal: 'I made a crack in the sky tonight. Just a small one. Just to see if I could. I could. I\'m going back in.'
      }
    ]
  },

  {
    id: 'ch3_crossing',
    chapter: 'Chapter Three',
    title: 'Crossing',
    visual: 'revelation',
    narrative: `Cass stands. She moves to the center of the room and sweeps aside a rug, revealing the same symbol drawn on the floorboards in something that shimmers faintly.`,
    speech: { speaker: 'Cass', text: '"It will feel like falling sideways. Don\'t fight it."' },
    narrative2: `She reaches out her hand.

Alyx looks at it. Looks at the symbol. Feels the hum behind her sternum grow louder — something in her <em>recognizing</em> this, knowing it the way she knows her own heartbeat.

She takes Cass's hand.

The floor dissolves. The world goes violet.

And then — light. Warm, golden light. Air that smells like rain on stone and something sweet she doesn't have a name for.

And standing in the middle of it all: a woman who has her eyes.

The woman's face does something terrible and wonderful all at once.`,
    speech2: { speaker: 'Seren', text: '"My girl,"' },
    narrative3: `she says, like a prayer she's said ten thousand times.

Alyx stands at the threshold of everything she's been.

<em>She steps forward.</em>`,
    isEnding: true,
    endingType: 'bittersweet',
    choices: null
  },

  // ── Chapters 4–14 SCAFFOLD ────────────────────────────────
  // Add your scenes below following the same structure.
  // Each scene needs at minimum: id, chapter, title, visual, narrative, choices

  {
    id: 'ch4_placeholder',
    chapter: 'Chapter Four',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Four — Write your scene here. ]</em>

Alyx has crossed into Seren's world. What does she see first? How does the world feel different from Earth? What does Seren say to her?`,
    choices: [
      { text: '[ Continue to Chapter Five ]', next: 'ch5_placeholder' }
    ]
  },

  {
    id: 'ch5_placeholder',
    chapter: 'Chapter Five',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Five — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch6_placeholder' }
    ]
  },

  {
    id: 'ch6_placeholder',
    chapter: 'Chapter Six',
    title: '[ Your Title Here ]',
    visual: 'house',
    narrative: `<em>[ Chapter Six — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch7_placeholder' }
    ]
  },

  {
    id: 'ch7_placeholder',
    chapter: 'Chapter Seven',
    title: '[ Your Title Here ]',
    visual: 'outside',
    narrative: `<em>[ Chapter Seven — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch8_placeholder' }
    ]
  },

  {
    id: 'ch8_placeholder',
    chapter: 'Chapter Eight',
    title: '[ Your Title Here ]',
    visual: 'classroom',
    narrative: `<em>[ Chapter Eight — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch9_placeholder' }
    ]
  },

  {
    id: 'ch9_placeholder',
    chapter: 'Chapter Nine',
    title: '[ Your Title Here ]',
    visual: 'house',
    narrative: `<em>[ Chapter Nine — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch10_placeholder' }
    ]
  },

  {
    id: 'ch10_placeholder',
    chapter: 'Chapter Ten',
    title: '[ Your Title Here ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Ten — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch11_placeholder' }
    ]
  },

  {
    id: 'ch11_placeholder',
    chapter: 'Chapter Eleven',
    title: '[ Your Title Here ]',
    visual: 'outside',
    narrative: `<em>[ Chapter Eleven — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch12_placeholder' }
    ]
  },

  {
    id: 'ch12_placeholder',
    chapter: 'Chapter Twelve',
    title: '[ Your Title Here ]',
    visual: 'night',
    narrative: `<em>[ Chapter Twelve — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch13_placeholder' }
    ]
  },

  {
    id: 'ch13_placeholder',
    chapter: 'Chapter Thirteen',
    title: '[ Your Title Here ]',
    visual: 'house',
    narrative: `<em>[ Chapter Thirteen — Write your scene here. ]</em>`,
    choices: [
      { text: '[ Continue ]', next: 'ch14_act1_ending' }
    ]
  },

  {
    id: 'ch14_act1_ending',
    chapter: 'Chapter Fourteen',
    title: '[ Act One Ending ]',
    visual: 'revelation',
    narrative: `<em>[ Chapter Fourteen — This is the Act One ending scene. Write the moment that closes this act and propels Alyx into Act Two. ]</em>`,
    isEnding: true,
    endingType: 'bittersweet',
    choices: null
  }

];

// Export for use by the engine
if (typeof module !== 'undefined') module.exports = ACT1_SCENES;
