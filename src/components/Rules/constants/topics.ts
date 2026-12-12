import { GROUP_TITLES } from "../../TopicSelector/components/TopicList/constants/group-titles";
import { RULE2, RULE3 } from "./rules";

export type TRule = {
  id: number;
  name: string;
  rules: string;
};

/** Только группы, для которых есть отдельный текст правил. */
export const RULES_MAP: Map<number, TRule> = new Map([
  [
    2,
    {
      id: 2,
      name: `Группа ${2}: ${GROUP_TITLES[2]}`,
      rules: RULE2,
    },
  ],
  [
    3,
    {
      id: 3,
      name: `Группа ${3}: ${GROUP_TITLES[3]}`,
      rules: RULE3,
    },
  ],
]);

export const RULES = Array.from(RULES_MAP.values());

export const DEFAULT_RULE_ID = RULES[0]?.id ?? 2;
