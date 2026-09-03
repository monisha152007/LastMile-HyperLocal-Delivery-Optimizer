import React from "react";

function EmptyState({ message = "No records found." }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">○</div>
      <p>{message}</p>
    </div>
  );
}

export default EmptyState;