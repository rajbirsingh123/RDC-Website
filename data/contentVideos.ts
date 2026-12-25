/** Files live in public/assets/content-videos. `tall` ones were filmed upright and keep a 4:5 frame. */
export const CONTENT_VIDEOS = {
  "document-review": { label: "People reviewing documents together", tall: false },
  "client-meeting": { label: "Two people going over a contract at a desk", tall: true },
  "team-planning": { label: "A team planning around a table", tall: false },
  boardroom: { label: "Three people reviewing papers at a meeting table", tall: true },
} as const;

export type ContentVideoName = keyof typeof CONTENT_VIDEOS;

const ROTATION = Object.keys(CONTENT_VIDEOS) as ContentVideoName[];

/** Spreads the videos evenly over a set of similar pages. */
export function contentVideoAt(index: number): ContentVideoName {
  return ROTATION[Math.max(index, 0) % ROTATION.length];
}
