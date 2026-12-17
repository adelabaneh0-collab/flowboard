import './ActiveProjects.css';
import ProjectCard from './ProjectCard.jsx';


function ActiveProjects ({taskList, projectList})
{
  const activeProjects = projectList.filter((project) => {return project.status === "active";}).map((project) => 
  {
    const projectTasks = taskList.filter((task) => {return task.projectId === project.id;});
    const completedTasks = projectTasks.filter((task) => {return task.status === "completed";}).length;
    const totalTasks = projectTasks.length;
    const progress = totalTasks === 0 ? 0: Math.round((completedTasks / totalTasks) * 100);
    return {...project,completedTasks,totalTasks,progress};
  });

  return (
    <div className="active-projects">
        <h2>Active Projects</h2>

        <div className="active-projects-grid">
            {activeProjects.map((project) => 
            (
                <ProjectCard key={project.id}project={project}/>
            ))}
        </div>

    </div>
);
}

export default ActiveProjects;















