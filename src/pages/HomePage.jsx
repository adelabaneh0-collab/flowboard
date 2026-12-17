import {useOutletContext} from 'react-router';
import DashboardStats from '../components/DashboardStats.jsx';
import ProjectProgressChart from '../components/ProjectProgressChart.jsx';
import ProductivityChart from '../components/ProductivityChart.jsx';
import ActiveProjects from '../components/ActiveProjects.jsx';
import UpcomingTasks from '../components/UpcomingTasks.jsx';
import RecentActivity from '../components/RecentActivity.jsx';

function HomePage()
{
  const {taskList, projectList, activityList} = useOutletContext();

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome back! Here's what's happening with your projects today.</p>
      <DashboardStats taskList={taskList} projectList={projectList} />
    
      <div className="dashboard-charts">
        <ProjectProgressChart taskList={taskList} projectList={projectList} />
        <ProductivityChart taskList={taskList} />
      </div>

      <ActiveProjects taskList={taskList} projectList={projectList} />
      <UpcomingTasks taskList={taskList} projectList={projectList} />
      <RecentActivity activityList={activityList} />

    </div>
  );
}

export default HomePage;