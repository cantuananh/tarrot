export type Topic =
  | "tong-quat"
  | "tinh-yeu"
  | "cong-viec"
  | "tai-chinh"
  | "suc-khoe"
  | "gia-dinh"
  | "hoc-tap";

export type Suit = "wands" | "cups" | "swords" | "pentacles";
export type Element = "lua" | "nuoc" | "khi" | "dat";
export type YesNo = "co" | "khong" | "co-the";

export interface Pair {
  upright: string;
  reversed: string;
}

/** DESIGN.md mục 10.1 (ảnh lá bài sẽ thêm ở Giai đoạn 2) */
export interface Card {
  id: string;
  slug: string;
  arcana: "major" | "minor";
  suit: Suit | null;
  number: number;
  nameVi: string;
  nameEn: string;
  element: Element | null;
  keywords: { upright: string[]; reversed: string[] };
  summary: Pair;
  meaning: Record<Topic, Pair>;
  advice: Pair;
  yesNo: YesNo;
}
