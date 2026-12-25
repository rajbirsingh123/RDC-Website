export interface PersonPhoto {
  src: string;
  alt: string;
  /** Where the faces are, so crops and zooms stay centred on them. */
  focus: string;
}

const photo = (name: string, alt: string, focus: string): PersonPhoto => ({ src: `/assets/people/${name}.webp`, alt, focus });

export const PEOPLE = {
  advisorClient: photo("advisor-client", "Smiling woman in a red blazer going over a document with a client", "72% 45%"),
  teamMeeting: photo("team-meeting", "Colleagues talking around a meeting table", "50% 22%"),
  teamCelebrating: photo("team-celebrating", "Colleagues celebrating good news around a laptop", "52% 38%"),
  advisorThumbsUp: photo("advisor-thumbs-up", "Smiling man in a suit giving a thumbs up at his desk", "50% 32%"),
  advisorsPhone: photo("advisors-phone", "Two men in suits smiling over a phone during a meeting", "74% 28%"),
  advisorSmiling: photo("advisor-smiling", "Smiling man in a blue jacket at a meeting table", "48% 28%"),
} satisfies Record<string, PersonPhoto>;

const ROTATION = Object.values(PEOPLE);

/** Spreads the photos evenly over a set of similar pages. */
export function personPhotoAt(index: number): PersonPhoto {
  return ROTATION[Math.max(index, 0) % ROTATION.length];
}
