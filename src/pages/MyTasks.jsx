import './MyTasks.css';
import {useState, useEffect} from 'react';
import {useOutletContext} from 'react-router';
import {API_URL} from '../api';

async function callApi (file, body)
{
  const response = await fetch(`${API_URL}/${file}`,
  {
    method: 'POST',
    credentials: 'include',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(body)
  });
  const data = await response.json();
  if (!response.ok) {throw new Error(data.error || 'Something went wrong.');}
  return data;
}

function MyTasks ()
{
  const {taskList,setTaskList,projectList,activityList,setActivityList,taskView,taskSorting} = useOutletContext();
  const [selectedStatus, setSelectedStatus] = useState(taskView);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [newTask, setNewTask] = useState({title: '',projectId: '',dueDate: '',priority: 'medium',status: 'todo'});
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState(taskSorting);

  useEffect(() =>
  {
    async function loadTasks ()
    {
      try
      {
        const response = await fetch(`${API_URL}/get_tasks.php`, {credentials: 'include'});
        if (!response.ok) {return;}
        const tasksFromDb = await response.json();
        const converted = tasksFromDb.map((task) =>
        {
          return {
            id: Number(task.id),
            title: task.title,
            projectId: task.project_id ? Number(task.project_id) : '',
            dueDate: task.due_date || '',
            priority: task.priority,
            status: task.status,
            completedAt: task.completed_at || '',
            createdAt: task.created_at.split(' ')[0]
          };
        });
        setTaskList(converted);
      }
      catch (error) {console.error('Could not load tasks:', error);}
    }
    loadTasks();
  }, []);

  function addActivity (action, projectId)
  {
    const project = projectList.find((project) => {return project.id === Number(projectId);});
    const newActivity = {id: Date.now(),action: action,projectName: project ? project.name : 'Unknown project',date: new Date().toISOString().split('T')[0]};
    setActivityList((currentActivities) => {return [newActivity, ...currentActivities];});
  }

  async function handleCreateTask (event)
  {
    event.preventDefault();
    if (!newTask.title.trim() || !newTask.projectId || !newTask.dueDate) {alert('Please fill in all required fields.');return;}

    try
    {
      if (editingTaskId !== null)
      {
        await callApi('update_task.php', {id: editingTaskId, title: newTask.title, projectId: Number(newTask.projectId), dueDate: newTask.dueDate, priority: newTask.priority, status: newTask.status});
        const todayDate = new Date().toISOString().split('T')[0];
        setTaskList(taskList.map((task) => {
            if (task.id === editingTaskId)
            {
              let completedAt = '';
              if (newTask.status === 'completed') {completedAt = task.status === 'completed' && task.completedAt ? task.completedAt : todayDate;}
              return {...task,...newTask,projectId: Number(newTask.projectId),completedAt: completedAt};
            }
            return task;
        }));
        addActivity('Updated a task', newTask.projectId);
      }
      else
      {
        const result = await callApi('add_task.php', {title: newTask.title, projectId: Number(newTask.projectId), dueDate: newTask.dueDate, priority: newTask.priority, status: newTask.status});
        const todayDate = new Date().toISOString().split('T')[0];
        const newTaskData = {id: Number(result.task.id),...newTask,projectId: Number(newTask.projectId),completedAt: newTask.status === 'completed' ? todayDate : '',createdAt: todayDate};
        setTaskList([...taskList, newTaskData]);
        addActivity('Created a task', newTask.projectId);
      }
    }
    catch (error)
    {
      alert(error.message);
      return;
    }

    setNewTask({title: '',projectId: '',dueDate: '',priority: 'medium',status: 'todo'});
    setEditingTaskId(null);
    setIsModalOpen(false);
  }

  async function handleDeleteTask (taskId)
  {
    const confirmDelete = window.confirm('Are you sure you want to delete this task?');
    if (!confirmDelete) {return;}
    const deletedTask = taskList.find((task) => {return task.id === taskId;});

    try {await callApi('delete_task.php', {id: taskId});}
    catch (error) {alert(error.message);return;}

    setTaskList(taskList.filter((task) => {return task.id !== taskId;}));
    addActivity('Deleted a task', deletedTask ? deletedTask.projectId : '');
  }

  function handleEditTask (task)
  {
    setEditingTaskId(task.id);
    setNewTask({title: task.title,projectId: String(task.projectId),dueDate: task.dueDate,priority: task.priority,status: task.status});
    setIsModalOpen(true);
  }

  async function handleStatusChange (taskId, newStatus)
  {
    const updatedTask = taskList.find((task) => {return task.id === taskId;});
    if (!updatedTask || updatedTask.status === newStatus) {return;}

    try {await callApi('update_task.php', {id: taskId, status: newStatus});}
    catch (error) {alert(error.message);return;}

    const todayDate = new Date().toISOString().split('T')[0];
    setTaskList(taskList.map((task) => {
        if (task.id === taskId) {return {...task, status: newStatus, completedAt: newStatus === 'completed' ? todayDate : ''};}
        return task;
    }));

    let action = 'Changed task status';
    if (newStatus === 'completed') {action = 'Completed a task';}
    else if (newStatus === 'in-progress') {action = 'Started working on a task';}
    addActivity(action, updatedTask.projectId);
  }

  const filteredTasks = taskList.filter((task) => 
  {
    const matchesStatus = selectedStatus === 'all' || task.status === selectedStatus;
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => 
  {
    if (sortBy === 'dueDate') {return a.dueDate.localeCompare(b.dueDate);}
    if (sortBy === 'priority')
    {
      const priorityOrder = {high: 3,medium: 2,low: 1};
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }

    if (sortBy === 'createdAt') {return a.createdAt.localeCompare(b.createdAt);}

    return 0;
  });

  // PART 2 STARTS BELOW THIS LINE
    return (
    <div className="my-tasks">
      <h1>My Tasks</h1>
      <p>Manage and track all your tasks.</p>

      <button className="create-task-btn" onClick={() => {setEditingTaskId(null);setNewTask({title: '',projectId: '',dueDate: '',priority: 'medium',status: 'todo'});setIsModalOpen(true);}}>
        + Create Task
      </button>

      <div className="task-search">
        <input type="text" placeholder="Search tasks..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} />
      </div>

      <div className="task-sorting">
        <label>Sort by:</label>
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
          <option value="createdAt">Creation Date</option>
        </select>
      </div>

      <div className="task-filters">
        <button className={selectedStatus === 'all' ? 'active-filter' : ''} onClick={() => setSelectedStatus('all')}>All Tasks</button>
        <button className={selectedStatus === 'todo' ? 'active-filter' : ''} onClick={() => setSelectedStatus('todo')}>To Do</button>
        <button className={selectedStatus === 'in-progress' ? 'active-filter' : ''} onClick={() => setSelectedStatus('in-progress')}>In Progress</button>
        <button className={selectedStatus === 'completed' ? 'active-filter' : ''} onClick={() => setSelectedStatus('completed')}>Completed</button>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="task-modal">
            <h2>{editingTaskId !== null ? 'Edit Task' : 'Create New Task'}</h2>

            <form onSubmit={handleCreateTask}>

              <div className="form-group">
                <label>Task Title</label>
                <input type="text" placeholder="Enter task title" value={newTask.title} onChange={(event) => {setNewTask({...newTask, title: event.target.value});}} />
              </div>

              <div className="form-group">
                <label>Project</label>
                <select value={newTask.projectId} onChange={(event) => {setNewTask({...newTask, projectId: event.target.value});}}>
                  <option value="">Select a project</option>
                  {projectList.map((project) => {
                    return (<option key={project.id} value={project.id}>{project.name}</option>);
                  })}
                </select>
              </div>

              <div className="form-group">
                <label>Due Date</label>
                <input type="date" value={newTask.dueDate} onChange={(event) => {setNewTask({...newTask, dueDate: event.target.value});}} />
              </div>

              <div className="form-group">
                <label>Priority</label>
                <select value={newTask.priority} onChange={(event) => {setNewTask({...newTask, priority: event.target.value});}}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="form-group">
                <label>Status</label>
                <select value={newTask.status} onChange={(event) => {setNewTask({...newTask, status: event.target.value});}}>
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <button type="submit">{editingTaskId !== null ? 'Save Changes' : 'Create Task'}</button>

              <button type="button" onClick={() => {setIsModalOpen(false);setEditingTaskId(null);setNewTask({title: '',projectId: '',dueDate: '',priority: 'medium',status: 'todo'});}}>
                Cancel
              </button>

            </form>
          </div>
        </div>
      )}

      <div className="tasks-list">
        {sortedTasks.length > 0 ? (
          sortedTasks.map((task) => {
            const project = projectList.find((project) => {return project.id === task.projectId;});

            return (
              <div className="task-item" key={task.id}>

                <div className="task-item-header">
                  <h3>{task.title}</h3>
                  <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
                </div>

                <p className="task-project">Project: {project ? project.name : 'Unknown project'}</p>

                <div className="task-item-details">
                  <div className="task-due-date">
                    <span>Due date:</span>
                    <span>{task.dueDate}</span>
                  </div>

                  <div className="task-status">
                    <label>Status:</label>
                    <select value={task.status} onChange={(event) => {handleStatusChange(task.id, event.target.value);}}>
                      <option value="todo">To Do</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div className="task-item-actions">
                  <button className="edit-task-btn" onClick={() => handleEditTask(task)}>Edit</button>
                  <button className="delete-task-btn" onClick={() => handleDeleteTask(task.id)}>Delete</button>
                </div>

              </div>
            );
          })
        ) : (
          <p className="no-tasks">No tasks found.</p>
        )}
      </div>

    </div>
  );
}

export default MyTasks;