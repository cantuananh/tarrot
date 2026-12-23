import type { Topic } from "./card";

/** DESIGN.md mục 10.2 — toạ độ tính theo đơn vị lá bài */
export interface SpreadPosition {
  index: number;
  label: string;
  meaning: string;
  x: number;
  y: number;
  rot?: number;
}

export interface Spread {
  slug: string;
  nameVi: string;
  description: string;
  cardCount: number;
  positions: SpreadPosition[];
  topics: Topic[];
  phase: 1 | 2 | 3 | 4;
}
