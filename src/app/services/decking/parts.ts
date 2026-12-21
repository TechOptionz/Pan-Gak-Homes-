/* The six parts of a deck, from the ground up. */
export const deckParts: { name: string; text: string }[] = [
  {
    name: "Footing",
    text: "Carries the deck’s weight into the ground. Its size depends on the soil and the load.",
  },
  { name: "Post", text: "Lifts the structure clear of the ground and sets its level." },
  { name: "Bearer", text: "The main beam. It carries the joists and decides the span." },
  {
    name: "Joist",
    text: "Runs across the bearers at regular centres. Its spacing keeps the boards from flexing.",
  },
  {
    name: "Decking board",
    text: "The surface. Laid with an even gap so water drains and timber can move.",
  },
  {
    name: "Fixing",
    text: "Screws or hidden clips, in a material that will not corrode or stain the timber.",
  },
];
