import React, { useEffect, useState } from "react";
import axios from "axios";
import "./CourierDashboard.css";
function CourierHome() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTasks = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8081/api/couriers/my-tasks"
      );

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
    } catch (error) {
      console.error("Unable to load courier tasks:", error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const awaitingPickup = tasks.filter(
    (task) =>
      task.status === "PENDING" ||
      task.status === "OPEN" ||
      task.status === "ASSIGNED"
  ).length;

  const inTransit = tasks.filter(
    (task) =>
      task.status === "IN_TRANSIT" ||
      task.status === "PICKED_UP"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  return (
    <section className="page-section">

      <div className="courier-page-header">

        <p className="eyebrow">
          FIELD OPERATIONS
        </p>

        <h1>
          Field Ops Command
        </h1>

        <p>
          Strategic overview for courier assigned logistics missions.
        </p>

      </div>


      <div className="mission-panel">

        <h2>
          Mission Status: Active
        </h2>

        <p>
          Your hyper-local logistics terminal is online.
          Review your summary below or access your mission
          queue using the navigation above.
        </p>


        {loading ? (

          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading mission summary...</p>
          </div>

        ) : (

          <div className="mission-stats">

            <div className="mission-stat">

              <strong>
                {awaitingPickup}
              </strong>

              <span>
                Awaiting Pickup
              </span>

            </div>


            <div className="mission-stat">

              <strong>
                {inTransit}
              </strong>

              <span>
                Currently in Transit
              </span>

            </div>


            <div className="mission-stat">

              <strong>
                {completed}
              </strong>

              <span>
                Missions Completed
              </span>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}

export default CourierHome;