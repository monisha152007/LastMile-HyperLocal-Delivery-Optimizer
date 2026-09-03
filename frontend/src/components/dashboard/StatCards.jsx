import React from "react";

function StatCards({ stats = {} }) {
  const cards = [
    {
      label: "Total Tasks",
      value: stats.total ?? 0
    },
    {
      label: "Open",
      value: stats.open ?? 0
    },
    {
      label: "Pending",
      value: stats.pending ?? 0
    },
    {
      label: "Completed",
      value: stats.completed ?? 0
    }
  ];

  return (
    <div className="stat-grid">
      {cards.map((card) => (
        <div className="stat-card" key={card.label}>
          <p>{card.label}</p>
          <strong>{card.value}</strong>
        </div>
      ))}
    </div>
  );
}

export default StatCards;