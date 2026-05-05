// Macbeth's psychological state data across the play
const COLORS = {
    ambition: '#3fb950',
    guilt: '#f85149',
    paranoia: '#a371f7',
    decay: '#f0883e',
    text: '#e6edf3',
    textDim: '#b1bac4',
    border: '#30363d',
    bg: '#161b22'
};

// Timeline data: emotional intensities per act/scene (0-100 scale)
const timelineData = [
    { act: 1, scene: 1, label: "I.i", ambition: 10, guilt: 0, paranoia: 5, decay: 0, event: "Witches appear — seeds of prophecy planted" },
    { act: 1, scene: 3, label: "I.iii", ambition: 50, guilt: 5, paranoia: 15, decay: 0, event: "Prophecy delivered — 'All hail, Macbeth, that shalt be king hereafter!'" },
    { act: 1, scene: 5, label: "I.v", ambition: 70, guilt: 15, paranoia: 10, decay: 5, event: "Lady Macbeth reads the letter — ambition ignites" },
    { act: 1, scene: 7, label: "I.vii", ambition: 60, guilt: 40, paranoia: 20, decay: 10, event: "'If it were done when 'tis done' — moral wrestling" },
    { act: 2, scene: 1, label: "II.i", ambition: 75, guilt: 50, paranoia: 40, decay: 15, event: "The dagger hallucination — 'Is this a dagger which I see before me?'" },
    { act: 2, scene: 2, label: "II.ii", ambition: 40, guilt: 90, paranoia: 60, decay: 25, event: "Duncan murdered — 'Will all great Neptune's ocean wash this blood?'" },
    { act: 3, scene: 1, label: "III.i", ambition: 55, guilt: 50, paranoia: 75, decay: 40, event: "Orders Banquo's murder — 'To be thus is nothing, but to be safely thus'" },
    { act: 3, scene: 4, label: "III.iv", ambition: 35, guilt: 80, paranoia: 90, decay: 55, event: "Banquo's ghost at the banquet — terror and exposure" },
    { act: 4, scene: 1, label: "IV.i", ambition: 60, guilt: 30, paranoia: 85, decay: 70, event: "Returns to witches — seeks certainty through dark powers" },
    { act: 4, scene: 2, label: "IV.ii", ambition: 45, guilt: 20, paranoia: 80, decay: 85, event: "Slaughter of Macduff's family — conscience nearly extinguished" },
    { act: 5, scene: 1, label: "V.i", ambition: 20, guilt: 60, paranoia: 70, decay: 80, event: "Lady Macbeth's sleepwalking — guilt's contagion" },
    { act: 5, scene: 3, label: "V.iii", ambition: 15, guilt: 40, paranoia: 65, decay: 90, event: "'I have lived long enough' — existential despair" },
    { act: 5, scene: 5, label: "V.v", ambition: 5, guilt: 30, paranoia: 50, decay: 95, event: "'Tomorrow, and tomorrow, and tomorrow' — nihilism complete" }
];

// Mind map data per act
const mindmapData = {
    1: {
        center: "MACBETH\nAct I: The Temptation",
        nodes: [
            { label: "Ambition Awakens", color: COLORS.ambition, children: ["Prophecy as catalyst", "\"Stars, hide your fires\"", "Desire vs. duty"] },
            { label: "Lady Macbeth's Influence", color: COLORS.ambition, children: ["\"Unsex me here\"", "Challenges his manhood", "Provides the plan"] },
            { label: "Moral Resistance", color: COLORS.guilt, children: ["Duncan's virtues", "\"If chance will have me king\"", "Loyalty as thane"] },
            { label: "Seeds of Paranoia", color: COLORS.paranoia, children: ["\"Why do I yield to that suggestion?\"", "Horrid imaginings", "Fear of discovery"] }
        ]
    },
    2: {
        center: "MACBETH\nAct II: The Deed",
        nodes: [
            { label: "Hallucination", color: COLORS.paranoia, children: ["The floating dagger", "\"Thou marshall'st me\"", "Reality fractures"] },
            { label: "Overwhelming Guilt", color: COLORS.guilt, children: ["Cannot say 'Amen'", "\"Sleep no more!\"", "Neptune's ocean insufficient"] },
            { label: "Point of No Return", color: COLORS.decay, children: ["Murder committed", "Innocence destroyed", "\"What's done is done\""] },
            { label: "Fragile Composure", color: COLORS.ambition, children: ["Must maintain facade", "Lady Macbeth steadies him", "Coronation ahead"] }
        ]
    },
    3: {
        center: "MACBETH\nAct III: The Tyrant Emerges",
        nodes: [
            { label: "Deepening Paranoia", color: COLORS.paranoia, children: ["Banquo knows too much", "Fears Fleance's lineage", "\"Unsafe the while\""] },
            { label: "Calculated Violence", color: COLORS.decay, children: ["Hires murderers", "Manipulates them", "No longer hesitates"] },
            { label: "Banquo's Ghost", color: COLORS.guilt, children: ["Public breakdown", "\"Thou canst not say I did it\"", "Terror at the feast"] },
            { label: "Isolation", color: COLORS.paranoia, children: ["Lady Macbeth sidelined", "\"I am in blood stepp'd in so far\"", "No way back"] }
        ]
    },
    4: {
        center: "MACBETH\nAct IV: The Descent",
        nodes: [
            { label: "Seeking Dark Knowledge", color: COLORS.decay, children: ["Returns to witches", "Demands answers", "False security from apparitions"] },
            { label: "Indiscriminate Violence", color: COLORS.decay, children: ["Macduff's family massacred", "No strategic purpose", "\"The very firstlings of my heart\""] },
            { label: "Numbing of Conscience", color: COLORS.decay, children: ["Guilt recedes", "Empathy extinguished", "Mechanical cruelty"] },
            { label: "Hubris", color: COLORS.ambition, children: ["\"None of woman born\"", "Birnam Wood impossible", "Invincibility delusion"] }
        ]
    },
    5: {
        center: "MACBETH\nAct V: The Reckoning",
        nodes: [
            { label: "Existential Despair", color: COLORS.decay, children: ["\"Tomorrow and tomorrow\"", "Life as \"tale told by an idiot\"", "Meaning collapses"] },
            { label: "Lady Macbeth's Collapse", color: COLORS.guilt, children: ["Sleepwalking confession", "\"Out, damned spot!\"", "Guilt destroys her"] },
            { label: "Defiant Nihilism", color: COLORS.paranoia, children: ["\"I 'gin to be aweary of the sun\"", "Fights despite hopelessness", "Bear-like cornered"] },
            { label: "Final Recognition", color: COLORS.guilt, children: ["Prophecies unravel", "\"Of all men else I have avoided thee\"", "Dies knowing truth"] }
        ]
    }
};

// Sequential panels data
const panelsData = [
    {
        number: 1,
        title: "The Noble Warrior",
        theme: "ambition-theme",
        quote: "For brave Macbeth—well he deserves that name.",
        analysis: "Macbeth begins as a hero celebrated for valor. His identity is rooted in honor and service to the king. The seeds of ambition lie dormant.",
        emotions: { ambition: 10, guilt: 0, paranoia: 0, decay: 0 }
    },
    {
        number: 2,
        title: "The Prophecy's Hook",
        theme: "ambition-theme",
        quote: "If chance will have me king, why, chance may crown me.",
        analysis: "The witches' words awaken something Macbeth already harbored. Note the passive construction—he wants it to happen TO him, avoiding moral responsibility.",
        emotions: { ambition: 50, guilt: 5, paranoia: 15, decay: 0 }
    },
    {
        number: 3,
        title: "The Moral Struggle",
        theme: "guilt-theme",
        quote: "I have no spur to prick the sides of my intent, but only vaulting ambition.",
        analysis: "Shakespeare's most honest moment: Macbeth KNOWS he has no justification. His self-awareness here makes the subsequent choice truly tragic—he sees clearly and still chooses wrongly.",
        emotions: { ambition: 65, guilt: 40, paranoia: 20, decay: 10 }
    },
    {
        number: 4,
        title: "The Breaking Point",
        theme: "guilt-theme",
        quote: "Will all great Neptune's ocean wash this blood clean from my hand?",
        analysis: "Immediately after Duncan's murder, guilt overwhelms ambition. The imagery of infinite ocean vs. finite blood suggests Macbeth grasps the permanence of his transgression.",
        emotions: { ambition: 30, guilt: 90, paranoia: 55, decay: 20 }
    },
    {
        number: 5,
        title: "The Paranoid King",
        theme: "paranoia-theme",
        quote: "To be thus is nothing, but to be safely thus.",
        analysis: "Power achieved brings no peace. Macbeth discovers that illegitimate power requires endless violence to maintain. Each murder necessitates the next.",
        emotions: { ambition: 40, guilt: 55, paranoia: 80, decay: 45 }
    },
    {
        number: 6,
        title: "The Ghost Within",
        theme: "paranoia-theme",
        quote: "Thou canst not say I did it: never shake thy gory locks at me.",
        analysis: "Banquo's ghost is Macbeth's conscience made visible. His public breakdown reveals that guilt cannot be murdered—it haunts from within.",
        emotions: { ambition: 30, guilt: 80, paranoia: 90, decay: 55 }
    },
    {
        number: 7,
        title: "The Conscience Dies",
        theme: "decay-theme",
        quote: "The very firstlings of my heart shall be the firstlings of my hand.",
        analysis: "The crucial turning point: Macbeth resolves to act without thinking. He deliberately kills the gap between impulse and action where conscience lives.",
        emotions: { ambition: 45, guilt: 20, paranoia: 75, decay: 80 }
    },
    {
        number: 8,
        title: "The Hollow Crown",
        theme: "decay-theme",
        quote: "Tomorrow, and tomorrow, and tomorrow, creeps in this petty pace from day to day.",
        analysis: "Complete moral decay arrives as nihilism. Having destroyed meaning through his choices, Macbeth concludes life itself is meaningless—the final self-deception of a man who cannot face what he has become.",
        emotions: { ambition: 5, guilt: 30, paranoia: 50, decay: 95 }
    }
];
