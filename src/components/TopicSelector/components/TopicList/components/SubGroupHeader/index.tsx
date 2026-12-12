import { memo } from "react";
import { GROUP_EMOJIS } from "../../constants/group-emojis";
import { GROUP_TITLES } from "../../constants/group-titles";

type TProps = {
  group: number;
};

export const SubGroupHeader = memo(
  ({ group }: TProps) => (
    <h2
      style={{
        textAlign: "left",
      }}
    >
      {`${GROUP_EMOJIS[group]}\u00A0Группа\u00A0${group}: ${GROUP_TITLES[group] ?? ""}`}
    </h2>
  ),
);
