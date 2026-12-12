import { memo } from "react";
import { GroupButton } from "./components/GroupButton";

type TProps = {
  groups: number[];
  selectedGroup: number | null;
  onGroupSelect: (group: number) => void;
};

export const GroupList = memo(
  ({ groups, selectedGroup, onGroupSelect }: TProps) => (
    <ul style={{
      listStyle: "none",
      display: "flex",
      flexDirection: "column",
      margin: 0,
      padding: 0,
      gap: "10px",
    }}
    >
      {groups.map((group) => (
        <li key={`group_${group}`}>
          <GroupButton
            group={group}
            selectedGroup={selectedGroup}
            onClick={onGroupSelect}
          />
        </li>
      ))}
    </ul>
  ),
);
