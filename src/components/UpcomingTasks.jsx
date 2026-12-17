import './UpcomingTasks.css';

function UpcomingTasks ({taskList, projectList})
{
  const today = new Date().toISOString().split('T')[0];
  const upcomingTasks = taskList.filter((task) => {return task.status !== "completed" && task.dueDate >= today;})
  .sort((a, b) => {return a.dueDate.localeCompare(b.dueDate);})
  .slice(0, 5);

  return (
          <div className="upcoming-tasks">
            <h2>Upcoming Tasks</h2>

             <div className="upcoming-tasks-list">
                  {upcomingTasks.map((task) => {const project = projectList.find((project) => {return project.id === task.projectId;});

                      return (
                              <div className="upcoming-task" key={task.id}>
                                  <div className="upcoming-task-info">
                                      <h3>{task.title}</h3>
                                      <p>{project?.name} · Due {task.dueDate}</p>
                                  </div>

                                  <span className={`task-priority ${task.priority}`}>{task.priority}</span>
                              </div>
                            );
                  })}
              </div>
          </div>
         );
}

export default UpcomingTasks;















