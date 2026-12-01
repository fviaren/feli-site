export type Point = {
  /** The point's short summary, shown on its own line like a small heading,
      so it's a complete phrase without closing punctuation */
  lead: string;
  /** Complete sentences that stand on their own after the lead */
  detail: string;
};
