

function ProjectCard({ project })
{
    return (
        <div className="project-card">

            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <div className="project-card-progress">

                <div className="project-card-progress-info">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                </div>

                <div className="progress-bar">
                    <div
                        className="progress-bar-fill"
                        style={{ width: `${project.progress}%` }}
                    ></div>
                </div>

            </div>

            <div className="project-card-footer">
                <span>
                    {project.completedTasks} of {project.totalTasks} tasks completed
                </span>

                <span>Due: {project.deadline}</span>
            </div>

        </div>
    );
}

export default ProjectCard;