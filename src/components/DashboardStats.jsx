import StatCard from './StatCard.jsx';
import './DashboardStats.css';

function DashboardStats ({taskList, projectList})
{
    const totalProjects = projectList.length;
    const today = new Date();
    const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const activeTasks = taskList.filter((task) => {return task.status === "in-progress";}).length;
    const completedTasks = taskList.filter((task) => {return task.status === "completed";}).length;
    const overdueTasks = taskList.filter((task) => {return task.status !== "completed" && task.dueDate < todayString;}).length;

 const stats = [
      {
          id: 1,
          title: "Total Projects",
          value: totalProjects,
          description: "All your projects"
      },
      {
          id: 2,
          title: "Active Tasks",
          value: activeTasks,
          description: "Currently in progress"
      },
      {
          id: 3,
          title: "Completed Tasks",
          value: completedTasks,
          description: "Successfully completed"
      },
      {
          id: 4,
          title: "Overdue Tasks",
          value: overdueTasks,
          description: "Needs attention"
      }
  ];

   return (
        <div className="dashboard-stats">

            {stats.map((stat) => (
                <StatCard
                    key={stat.id}
                    title={stat.title}
                    value={stat.value}
                    description={stat.description}
                />
            ))}

        </div>
    );
}

export default DashboardStats;