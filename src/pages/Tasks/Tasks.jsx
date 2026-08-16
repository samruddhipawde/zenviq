import {
  CheckSquare,
  Plus,
  Clock,
  Circle,
  CheckCircle2,
  Trash2,
} from "lucide-react";

import "./Tasks.css";

function Tasks() {
  const tasks = [
    {
      id: 1,
      title: "Finish Zenviq frontend",
      description: "Complete the remaining dashboard pages",
      status: "In progress",
      time: "Today",
      completed: false,
    },
    {
      id: 2,
      title: "Connect AI backend",
      description: "Connect the React frontend with FastAPI",
      status: "Pending",
      time: "Tomorrow",
      completed: false,
    },
    {
      id: 3,
      title: "Test memory system",
      description: "Verify that Zenviq can save and retrieve memories",
      status: "Completed",
      time: "Yesterday",
      completed: true,
    },
  ];

  return (
    <div className="tasks-page">

      {/* HEADER */}

      <div className="tasks-header">

        <div>
          <span className="tasks-eyebrow">
            PRODUCTIVITY
          </span>

          <h1>Tasks</h1>

          <p>
            Organize your work and let Zenviq help you stay productive.
          </p>
        </div>

        <button className="task-add-btn">
          <Plus size={18} />
          Add task
        </button>

      </div>


      {/* SUMMARY */}

      <div className="task-summary">

        <div className="summary-card">

          <div className="summary-icon">
            <CheckSquare size={19} />
          </div>

          <div>
            <strong>3</strong>
            <span>Total tasks</span>
          </div>

        </div>


        <div className="summary-card">

          <div className="summary-icon">
            <Clock size={19} />
          </div>

          <div>
            <strong>2</strong>
            <span>Pending</span>
          </div>

        </div>


        <div className="summary-card">

          <div className="summary-icon">
            <CheckCircle2 size={19} />
          </div>

          <div>
            <strong>1</strong>
            <span>Completed</span>
          </div>

        </div>

      </div>


      {/* TASK LIST */}

      <div className="tasks-section">

        <div className="section-heading">

          <h2>Your tasks</h2>

          <span>
            3 tasks
          </span>

        </div>


        <div className="task-list">

          {tasks.map((task) => (

            <div
              className={`task-card ${
                task.completed ? "completed" : ""
              }`}
              key={task.id}
            >

              <button className="task-check">

                {task.completed ? (
                  <CheckCircle2 size={21} />
                ) : (
                  <Circle size={21} />
                )}

              </button>


              <div className="task-content">

                <h3>
                  {task.title}
                </h3>

                <p>
                  {task.description}
                </p>

                <div className="task-meta">

                  <span>
                    <Clock size={13} />
                    {task.time}
                  </span>

                  <span className="task-status">
                    {task.status}
                  </span>

                </div>

              </div>


              <button className="task-delete">
                <Trash2 size={17} />
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Tasks;