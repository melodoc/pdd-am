/* eslint-disable import/no-extraneous-dependencies */
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useCallback, useMemo, useState } from "react";
import "./styles.css";
import { DEFAULT_RULE_ID, RULES, RULES_MAP } from "./constants/topics";
import { getRulesPanelOpen, saveRulesPanelOpen } from "../../utils/local-storage-helper";

function Rules() {
  const [isOpen, setIsOpen] = useState(getRulesPanelOpen);
  const [selectedRuleId, setSelectedRuleId] = useState(DEFAULT_RULE_ID);

  const selectedRule = useMemo(
    () => RULES_MAP.get(selectedRuleId)?.rules ?? "",
    [selectedRuleId],
  );

  const toggleOpen = useCallback(() => {
    setIsOpen((prevState) => {
      const next = !prevState;
      saveRulesPanelOpen(next);
      return next;
    });
  }, []);

  const handleSelectChange = useCallback((event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextId = Number(event.target.value);
    if (RULES_MAP.has(nextId)) {
      setSelectedRuleId(nextId);
    }
  }, []);

  const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;

  return (
    <>
      <button
        type="button"
        onClick={toggleOpen}
        style={{
          color: isDarkMode ? "white" : "#1a1a1a",
        }}
      >
        {isOpen ? "Скрыть правила" : "Показать правила"}
      </button>
      {isOpen && (
        <>
          <select
            value={selectedRuleId}
            onChange={handleSelectChange}
            style={{
              backgroundColor: "transparent",
              borderRadius: "8px",
              fontFamily: "inherit",
              fontSize: "1em",
              fontWeight: "500",
              marginTop: "16px",
              minHeight: "42px",
              textAlign: "left",
              width: "100%",
            }}
          >
            {RULES.map((rule) => (
              <option key={rule.id} value={rule.id}>
                {rule.name}
              </option>
            ))}
          </select>
          <Markdown
            className={isDarkMode ? "container-white" : "container-black"}
            remarkPlugins={[[remarkGfm, { singleTilde: false }]]}
          >
            {selectedRule}
          </Markdown>
        </>
      )}
    </>
  );
}

export default Rules;
