import { HYDRAULICS_LESSONS } from "./hydraulics.js?v=20270101c";
import { STRUCTURE_LESSONS } from "./structure.js?v=20270101c";
import { CHEMISTRY_LESSONS } from "./chemistry.js?v=20270101c";
import { HAZMAT_LESSONS } from "./hazmat.js?v=20270101c";
import { SAFETY_LESSONS } from "./safety.js?v=20270101c";
import { LAW_LESSONS } from "./law.js?v=20270101c";

export const SUBJECTS = [
  { id: "hydraulics", name: "소방수리학 (6강)" },
  { id: "structure", name: "소방시설 구조원리 (8강)" },
  { id: "chemistry", name: "약제화학 (4강)" },
  { id: "hazmat", name: "위험물 성상·시설 (5강)" },
  { id: "safety", name: "소방안전관리론 (4강)" },
  { id: "law", name: "소방관련법령 (3강)" },
];

export const CURRICULUM = [
  ...HYDRAULICS_LESSONS,
  ...STRUCTURE_LESSONS,
  ...CHEMISTRY_LESSONS,
  ...HAZMAT_LESSONS,
  ...SAFETY_LESSONS,
  ...LAW_LESSONS,
];
