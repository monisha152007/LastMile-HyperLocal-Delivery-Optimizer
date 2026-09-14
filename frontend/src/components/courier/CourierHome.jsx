import React, { useEffect, useState } from "react";
import api from "../../services/api";
import "./CourierHome.css";

function CourierHome() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTasks = async () => {
    try {
      const response = await api.get(
        "/api/couriers/my-tasks"
      );

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
    } catch (error) {
      console.error(
        "Unable to load courier tasks:",
        error
      );

      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();

    /*
     * Refresh the dashboard periodically so that
     * completed missions are reflected automatically.
     */
    const refreshInterval = setInterval(() => {
      loadTasks();
    }, 3000);

    return () => {
      clearInterval(refreshInterval);
    };
  }, []);

  /*
   * Backend TaskStatus values:
   *
   * OPEN
   * PENDING
   * PICKED_UP
   * COMPLETED
   * CANCELLED
   */

  const awaitingPickup = tasks.filter(
    (task) => task.status === "PENDING"
  ).length;

  const inTransit = tasks.filter(
    (task) => task.status === "PICKED_UP"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  return (
    <section className="courier-home-page">

      {/* =====================================
          HEADER
          ===================================== */}

      <div className="courier-home-header">

        <div className="courier-header-accent"></div>

        <div className="courier-header-content">

          <p className="courier-eyebrow">
            FIELD OPERATIONS
          </p>

          <h1>
            Field Ops Command
          </h1>

          <p className="courier-subtitle">
            Strategic overview for courier assigned
            logistics missions.
          </p>

        </div>

      </div>


      {/* =====================================
          MISSION STATUS PANEL
          ===================================== */}

      <div className="courier-mission-panel">

        <div className="courier-panel-header">

          <div>

            <div className="courier-status-label">
              <span className="courier-status-dot"></span>
              COURIER TERMINAL
            </div>

            <h2>
              Mission Status: Active
            </h2>

            <p>
              Your hyper-local logistics terminal is
              online and ready for mission operations.
            </p>

          </div>

          <div className="courier-online-badge">
            ONLINE
          </div>

        </div>


        {/* =================================
            STATISTICS
            ================================= */}

        {loading ? (

          <div className="courier-loading">

            <div className="courier-spinner"></div>

            <p>
              Loading mission summary...
            </p>

          </div>

        ) : (

          <div className="courier-stats-grid">

            {/* Awaiting Pickup */}

            <div className="courier-stat-card pickup-card">

              <div className="courier-stat-icon">
                P
              </div>

              <div className="courier-stat-content">

                <span>
                  AWAITING PICKUP
                </span>

                <strong>
                  {awaitingPickup}
                </strong>

                <p>
                  Missions waiting for collection
                </p>

              </div>

            </div>


            {/* In Transit */}

            <div className="courier-stat-card transit-card">

              <div className="courier-stat-icon">
                →
              </div>

              <div className="courier-stat-content">

                <span>
                  CURRENTLY IN TRANSIT
                </span>

                <strong>
                  {inTransit}
                </strong>

                <p>
                  Missions currently being delivered
                </p>

              </div>

            </div>


            {/* Completed */}

            <div className="courier-stat-card completed-card">

              <div className="courier-stat-icon">
                ✓
              </div>

              <div className="courier-stat-content">

                <span>
                  MISSIONS COMPLETED
                </span>

                <strong>
                  {completed}
                </strong>

                <p>
                  Successfully completed deliveries
                </p>

              </div>

            </div>

          </div>

        )}

      </div>


      {/* =====================================
          OPERATIONS INFORMATION
          ===================================== */}

      {!loading && (

        <div className="courier-operation-grid">

          <div className="courier-operation-card">

            <div className="operation-icon">
              01
            </div>

            <div>

              <p className="operation-label">
                MISSION WORKFLOW
              </p>

              <h3>
                Manage Your Assignments
              </h3>

              <p>
                Review assigned deliveries, collect
                pending parcels and update mission
                progress from the assignment queue.
              </p>

            </div>

          </div>


          <div className="courier-operation-card">

            <div className="operation-icon">
              02
            </div>

            <div>

              <p className="operation-label">
                DELIVERY STATUS
              </p>

              <h3>
                Real-Time Mission Tracking
              </h3>

              <p>
                Keep delivery status accurate by
                progressing missions from pickup
                through successful completion.
              </p>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

export default CourierHome;