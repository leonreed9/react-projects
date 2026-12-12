import { useState } from "react";
export default function Tabs({ tabs }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="tab-list">
        {tabs.map((t, i) => (
          <button key={i} onClick={() => setActive(i)} className={i === active ? "active" : ""}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="tab-content">{tabs[active].content}</div>
    </div>
  );
}
