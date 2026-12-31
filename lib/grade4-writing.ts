import type { Question } from "./questions";

type Genre = "Informational" | "Narrative" | "Opinion";
const assignments: Record<number, [Genre, string]> = {
  2: ["Opinion", "Should Harbor View add an outdoor learning space? Explain your recommendation to the Harbor View Community Planning Committee."],
  3: ["Narrative", "Minutes before the student news begins, a reporter spots a mistake. Write a story for the school planning team about what the news crew does next."],
  4: ["Informational", "Write an article for families explaining why lunch lines can slow down, what the school tried and what the results show."],
  5: ["Informational", "Explain to town residents how shielded LED streetlights affect energy use and visibility. What did the trial reveal, and what is still uncertain?"],
  6: ["Informational", "Write a guide for students explaining what makes an outdoor courtyard a good place to read. Describe a problem and a way to address it."],
  7: ["Narrative", "Write a story for the park newsletter about two artists who arrive at the community art wall with different plans for the same spot."],
  8: ["Narrative", "Write a story for library visitors about a student who needs a quiet place to read just as a group activity begins. How do the visitors share the space?"],
  9: ["Narrative", "On the first day of a new pocket park, a visitor notices a problem the planners missed. Tell the story of the discovery and how neighbors respond."],
  10: ["Opinion", "Should the school switch to reusable food containers? Write a letter to the principal weighing the benefits against the difficulties of running the program."],
  11: ["Informational", "Write a guide explaining how students could borrow and return costumes. Use the trial results to explain why the rules matter."],
  12: ["Opinion", "Should students share garden tools? Tell the garden club what you think and which rules would matter most."],
  13: ["Informational", "Explain to families how a bicycle shelter could change parking at school. Describe what the trial shows about benefits and problems."],
  14: ["Narrative", "A student finds something surprising in the box of reusable art supplies. Write a story for your classmates about how this discovery changes an art project."],
  15: ["Opinion", "Should the center offer repair workshops? Write to the director explaining how the results of the trial support your position."],
  16: ["Informational", "Write a museum newsletter article explaining how audio guides affect different visitors. Compare two findings and explain the limits of the trial."],
  17: ["Narrative", "A student arrives at the observation platform hoping to see something special. Tell a story in which a park rule changes the student’s plans and leads to an unexpected discovery."],
  19: ["Informational", "Write a nature center article for young visitors. Explain why birds fly into glass, how window markings may help, and what the counts can and cannot tell us."],
  20: ["Narrative", "Write a story for the island newspaper from Kit’s point of view. Tell what happens as she waits for the ferry and helps solve the parcel mix-up before the parade."],
  18: ["Opinion", "Should the school expand its theater program? Write to the school board. Explain how the evidence supports your position and respond to a concern someone might raise."],
};

export function writingGenre(test: number): Genre {
  return test === 1 ? "Informational" : assignments[test][0];
}

const guidance = {
  Informational: ["4", "W.4.2", "Introduce a main idea, group related facts and explain them in your own words. Connect ideas and finish with a conclusion.", "a focused main idea and logically grouped information", "accurate facts from multiple sources explained with examples and precise words"],
  Narrative: ["2", "W.4.3", "Introduce the setting and characters. Show how the problem unfolds through actions, dialogue and descriptions. Give the story an ending that follows from the events.", "a clear setting, characters, a connected sequence of events and a fitting ending", "meaningful actions, dialogue, thoughts and sensory details that make the events vivid"],
  Opinion: ["7", "W.4.1", "State your opinion. Link reasons to evidence, consider a different view and end with a conclusion. Respect the requirements in the sources.", "a sustained opinion with logically ordered reasons and a fitting conclusion", "specific evidence from multiple sources explained in support of the writer’s reasons"],
};

export function fullWrite(test: number) {
  const [genre, prompt] = assignments[test];
  const [target, standard, directions, focus, development] = guidance[genre];
  const sources = genre === "Narrative"
    ? "Weave details from the sources into your story. You may invent characters and events."
    : "Use evidence from at least two sources. Identify the sources you use.";
  const trait = genre === "Narrative" ? "Development/Elaboration" : "Evidence/Elaboration";
  return {
    target, standard,
    questionText: prompt + "\n\n" + directions + " " + sources + " Check spelling, punctuation and grammar.",
    correctAnswer: "Responses vary. Use the " + genre.toLowerCase() + " writing rubric.",
    rubric: [
      "Task to assess — " + prompt,
      ...(genre === "Opinion" ? ["Check how the writer addresses a different view and the planning requirements. Either position can earn full credit."] : []),
      "Organization/Purpose (1–4) — Look for " + focus + ". Check the opening, transitions and ending.",
      trait + " (1–4) — Look for " + development + ". " + sources,
      "Score each trait separately. 4 = effective and sustained throughout. 3 = clear and mostly developed with minor gaps. 2 = uneven or loosely connected, with important gaps. 1 = little focus or support, with only scattered details.",
      "Conventions (0–2) — 2 = consistent control of sentences, punctuation, spelling and grammar. 1 = partial control with recurring errors. 0 = little control, with frequent distracting errors.",
      "NS — insufficient original writing, copied, off-topic, off-purpose or in another language.",
    ].join("\n\n"),
    explanation: "A strong response shows " + focus + " and uses " + development + ".",
    scoringRule: { kind: "manual-rubric" as const }, points: 10,
  } satisfies Partial<Question>;
}
