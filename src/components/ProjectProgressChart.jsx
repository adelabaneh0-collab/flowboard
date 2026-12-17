import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer} from 'recharts';
import './ProjectProgressChart.css';


function ProjectProgressChart ({taskList, projectList})
{
    const projectProgress = projectList.map((project) => 
    {

        // Find all tasks belonging to this project
        const projectTasks = taskList.filter((task) => {return task.projectId === project.id;});
        // Count completed tasks
        const completedTasks = projectTasks.filter((task) => {return task.status === "completed";}).length;
        // Count all tasks
        const totalTasks = projectTasks.length;
        // Calculate progress percentage
        const progress = totalTasks === 0? 0: Math.round((completedTasks / totalTasks) * 100);


        return {projectName: project.name,completedTasks: completedTasks,totalTasks: totalTasks,progress: progress};
    });



    return (
              <div className="project-progress-chart">

                  <h2>Project Progress</h2>

                  <ResponsiveContainer width="100%" height={240}>
                      <BarChart data={projectProgress}>

                          <XAxis dataKey="projectName" />

                          <YAxis domain={[0, 100]} />

                          <Tooltip />

                          <Bar dataKey="progress" fill="#3984E8" />

                      </BarChart>
                  </ResponsiveContainer>

              </div>
            );
}

export default ProjectProgressChart;