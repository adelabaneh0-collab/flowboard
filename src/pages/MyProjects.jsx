import './MyProjects.css';
import {useState} from 'react';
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

function MyProjects()
{
  const {searchTerm, taskList, setTaskList, projectList, setProjectList, activityList, setActivityList} = useOutletContext();
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [newProject, setNewProject] = useState({name: '',description: '',deadline: '',status: 'active'});
  const filteredProjects = projectList.filter((project) => {const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase());const matchesStatus = selectedStatus === 'all' || project.status === selectedStatus; return matchesSearch && matchesStatus;});

  function addActivity (action, projectName)
  {
    const newActivity = {id: Date.now(),action: action,projectName: projectName,date: new Date().toISOString().split('T')[0]};
    setActivityList((currentActivities) => {return [newActivity, ...currentActivities];});
  }

  async function handleCreateProject(event)
  {
    event.preventDefault();
    if (!newProject.name.trim() || !newProject.description.trim() || !newProject.deadline) {alert('Please fill in all fields.');return;}

    try
    {
      if (editingProjectId !== null)
      {
        await callApi('update_project.php', {id: editingProjectId, ...newProject});
        setProjectList(projectList.map((project) => {
            if (project.id === editingProjectId) {return {...project, ...newProject};}
            return project;
        }));
        addActivity('Updated a project', newProject.name);
      }
      else
      {
        const result = await callApi('add_project.php', newProject);
        const newProjectData = {id: Number(result.project.id), ...newProject};
        setProjectList([...projectList, newProjectData]);
        addActivity('Created a project', newProjectData.name);
      }
    }
    catch (error)
    {
      alert(error.message);
      return;
    }

    setIsModalOpen(false);
    setEditingProjectId(null);
    setNewProject({name: '',description: '',deadline: '',status: 'active'});
  }

  async function handleDeleteProject (projectId)
  {
    const confirmDelete = window.confirm('Are you sure you want to delete this project? Its tasks will be deleted too.');
    if (!confirmDelete) {return;}
    const deletedProject = projectList.find((project) => {return project.id === projectId;});

    try {await callApi('delete_project.php', {id: projectId});}
    catch (error) {alert(error.message);return;}

    setProjectList(projectList.filter((project) => {return project.id !== projectId;}));
    setTaskList((currentTasks) => {return currentTasks.filter((task) => {return task.projectId !== projectId;});});
    addActivity('Deleted a project', deletedProject ? deletedProject.name : 'Unknown project');
  }

  function handleEditProject(project)
  {
    setEditingProjectId(project.id);
    setNewProject({name: project.name,description: project.description,deadline: project.deadline,status: project.status});
    setIsModalOpen(true);
  }

    return (
        <div className="my-projects">
            <h1>My Projects</h1>
            <p>Manage and track all your projects.</p>

            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="project-modal">
                        <h2>{editingProjectId !== null ? 'Edit Project' : 'Create New Project'}</h2>

                        <form onSubmit={handleCreateProject}>
                            <div className="form-group">
                                <label>Project Name</label>
                                <input type="text" placeholder="Enter project name" value={newProject.name} onChange={(event) => setNewProject({...newProject,name: event.target.value})}/>
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <textarea placeholder="Describe your project" value={newProject.description} onChange={(event) => setNewProject({...newProject,description: event.target.value})}/>
                            </div>

                            <div className="form-group">
                                <label>Deadline</label>
                                <input type="date" value={newProject.deadline} min={new Date().toISOString().split('T')[0]} onChange={(event) => setNewProject({...newProject,deadline: event.target.value})}/>
                            </div>

                            <div className="form-group">
                                <label>Status</label>
                                <select value={newProject.status} onChange={(event) => setNewProject({...newProject,status: event.target.value})}>
                                    <option value="active">Active</option>
                                    <option value="on-hold">On Hold</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>

                            <div className="modal-actions">
                                <button type="button" onClick={() => setIsModalOpen(false)}>
                                    Cancel
                                </button>

                                <button type="submit">
                                    {editingProjectId !== null ? 'Save Changes' : 'Create Project'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <button className="create-project-btn" onClick={() => {setEditingProjectId(null);setNewProject({name: '',description: '',deadline: '',status: 'active'});setIsModalOpen(true);}}>
                + Create Project
            </button>

            <div className="project-filters">
                <button className={selectedStatus === 'all' ? 'active-filter' : ''} onClick={() => setSelectedStatus('all')}>
                    All Projects
                </button>

                <button className={selectedStatus === 'active' ? 'active-filter' : ''} onClick={() => setSelectedStatus('active')}>
                    Active
                </button>

                <button className={selectedStatus === 'completed' ? 'active-filter' : ''} onClick={() => setSelectedStatus('completed')}>
                    Completed
                </button>

                <button className={selectedStatus === 'on-hold' ? 'active-filter' : ''} onClick={() => setSelectedStatus('on-hold')}>
                    On Hold
                </button>
            </div>

            <div className="projects-grid">
                {filteredProjects.length > 0 ? (filteredProjects.map((project) =>
                {
                    const projectTasks = taskList.filter((task) => {return task.projectId === project.id;});
                    const completedTasks = projectTasks.filter((task) => {return task.status === "completed";}).length;
                    const totalTasks = projectTasks.length;
                    const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

                    return (
                        <div className="project-item" key={project.id}>
                            <h2>{project.name}</h2>
                            <p>{project.description}</p>
                            <span className={`project-status ${project.status}`}>{project.status}</span>
                            <span>Deadline: {project.deadline}</span>

                            <div className="project-progress">
                                <div className="project-progress-info">
                                    <span>Progress</span>
                                    <span>{progress}%</span>
                                </div>

                                <div className="progress-bar">
                                    <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                                </div>
                            </div>

                            <div className="project-task-count">
                                <span>{completedTasks} of {totalTasks} tasks completed</span>
                            </div>

                            <button className="delete-project-btn" onClick={() => handleDeleteProject(project.id)}>
                                Delete Project
                            </button>

                            <button className="edit-project-btn" onClick={() => handleEditProject(project)}>
                                Edit Project
                            </button>
                        </div>
                    );
                })
                ) : (
                    <p className="no-projects">No projects found.</p>
                )}
            </div>
        </div>
    );
}

export default MyProjects;