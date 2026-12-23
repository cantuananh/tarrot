import type { Topic } from "./card";

export interface DrawnCard {
  cardId: string;
  reversed: boolean;
  positionIndex: number;
  /** vị trí của lá trong vòng bài lúc rút (dùng cho hiệu ứng) */
  fanIndex: number;
}

/** DESIGN.md mục 10.3 — sẽ lưu vào nhật ký ở Giai đoạn 2 */
export interface Reading {
  id: string;
  createdAt: string;
  topic: Topic;
  question: string;
  spreadSlug: string;
  deckId: "rws";
  cards: Omit<DrawnCard, "fanIndex">[];
  interpretation: { source: "static"; text: string };
}
