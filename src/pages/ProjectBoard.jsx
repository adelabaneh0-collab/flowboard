import {useOutletContext} from 'react-router';
import './ProjectBoard.css';
import {API_URL} from '../api';

function ProjectBoard ()
{
  const {taskList, setTaskList, projectList, setActivityList} = useOutletContext();

  const todoTasks = taskList.filter((task) => {return task.status === 'todo';});
  const inProgressTasks = taskList.filter((task) => {return task.status === 'in-progress';});
  const completedTasks = taskList.filter((task) => {return task.status === 'completed';});

  async function handleDrop (event, newStatus)
  {
    event.preventDefault();
    const taskId = Number(event.dataTransfer.getData('taskId'));
    const updatedTask = taskList.find((task) => {return task.id === taskId;});
    if (!updatedTask || updatedTask.status === newStatus) {return;}
    const project = projectList.find((project) => {return project.id === updatedTask.projectId;});

    try
    {
      const response = await fetch(`${API_URL}/update_task.php`,
      {
        method: 'POST',
        credentials: 'include',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({id: taskId, status: newStatus})
      });
      if (!response.ok)
      {
        const data = await response.json();
        alert(data.error || 'Could not move the task.');
        return;
      }
    }
    catch (error)
    {
      alert('Could not reach the server.');
      return;
    }

    const todayDate = new Date().toISOString().split('T')[0];

    setTaskList((currentTasks) => {
        return currentTasks.map((task) => 
          {
            if (task.id === taskId) {return {...task, status: newStatus, completedAt: newStatus === 'completed' ? todayDate : ''};}
            return task;
          });
    });

    let action = 'Changed task status';
    if (newStatus === 'completed') {action = 'Completed a task';}
    else if (newStatus === 'in-progress') {action = 'Started working on a task';}

    const newActivity = {id: Date.now(),action: action,projectName: project ? project.name : 'Unknown project',date: todayDate};
    setActivityList((currentActivities) => {return [newActivity, ...currentActivities];});
  }

  function renderTask (task)
  {
    const project = projectList.find((project) => {return project.id === task.projectId;});
    return (
      <div className="board-task" key={task.id} draggable={true} onDragStart={(event) => {event.dataTransfer.setData('taskId', task.id);}}>
        <h3>{task.title}</h3>
        <p className="board-task-project">{project ? project.name : 'Unknown project'}</p>
        <span className={`board-task-priority priority-${task.priority}`}>{task.priority}</span>
        <p>Due: {task.dueDate}</p>
      </div>
    );
  }

  return (
    <div className="project-board">

      <div className="board-header">
        <h1>Project Board</h1>
        <p>Organize and track your tasks.</p>
      </div>

      <div className="board-columns">

        <div className="board-column" onDragOver={(event) => event.preventDefault()} onDrop={(event) => handleDrop(event, 'todo')}>
          <h2>To Do</h2>
          <div className="board-tasks">
            {todoTasks.map(renderTask)}
          </div>
        </div>

        <div className="board-column" onDragOver={(event) => event.preventDefault()} onDrop={(event) => handleDrop(event, 'in-progress')}>
          <h2>In Progress</h2>
          <div className="board-tasks">
            {inProgressTasks.map(renderTask)}
          </div>
        </div>

        <div className="board-column" onDragOver={(event) => event.preventDefault()} onDrop={(event) => handleDrop(event, 'completed')}>
          <h2>Completed</h2>
          <div className="board-tasks">
            {completedTasks.map(renderTask)}
          </div>
        </div>

      </div>

    </div>
  );
}

export default ProjectBoard;