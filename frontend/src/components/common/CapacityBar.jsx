import React from "react";

function CapacityBar({ value = 0, max = 100 }) {
  const percentage =
    max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  let level = "low";

  if (percentage >= 80) {
    level = "high";
  } else if (percentage >= 50) {
    level = "medium";
  }

  return (
    <div className="capacity-container">
      <div className="capacity-track">
        <div
          className={`capacity-fill ${level}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <span className="capacity-label">
        {Math.round(percentage)}%
      </span>
    </div>
  );
}

export default CapacityBar;