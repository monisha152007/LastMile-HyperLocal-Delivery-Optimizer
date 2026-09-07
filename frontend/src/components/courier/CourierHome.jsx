import React, { useEffect, useState } from "react";
import api from "../../services/api";

function CourierHome() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const response = await api.get(
          "/api/couriers/my-tasks"
        );

        const data = response.data;

        setTasks(
          Array.isArray(data)
            ? data
            : data?.content || []
        );
      } catch (error) {
        console.error(error);
      }
    };

    loadTasks();
  }, []);

  const awaitingPickup = tasks.filter(
    (task) =>
      task.status === "OPEN" ||
      task.status === "PENDING"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  return (
    <section className="page-section">

      <div className="page-header courier-home-header">

        <div>

          <p className="eyebrow">
            FIELD OPERATIONS
          </p>

          <h1>
            Field Ops Command
          </h1>

          <p className="page-description">
            Strategic overview for courier assigned
            logistics missions.
          </p>

        </div>

      </div>

      <div className="mission-status">

        <h2>
          Mission Status: Active
        </h2>

        <p>
          Your hyper-local logistics terminal is
          online. Review your summary below or
          access your mission queue using the
          navigation above.
        </p>

      </div>

      <div className="courier-stats">

        <div className="courier-stat-card pickup-card">

          <strong>
            {awaitingPickup}
          </strong>

          <span>
            Awaiting Pickup
          </span>

        </div>

        <div className="courier-stat-card transit-card">

          <strong>
            0
          </strong>

          <span>
            Currently in Transit
          </span>

        </div>

        <div className="courier-stat-card completed-card">

          <strong>
            {completed}
          </strong>

          <span>
            Missions Completed
          </span>

        </div>

      </div>

    </section>
  );
}

export default CourierHome;