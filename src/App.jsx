import {Routes,Route} from 'react-router';
import MainLayout from './components/MainLayout.jsx'
import RequireAuth from './components/RequireAuth.jsx';
import HomePage from './pages/HomePage.jsx';
import MyProjects from './pages/MyProjects.jsx';
import ProjectBoard from './pages/ProjectBoard.jsx';
import MyTasks from './pages/MyTasks.jsx';
import Settings from './pages/Settings.jsx';
import Notifications from './pages/Notifications.jsx'
import Profile from './pages/Profile.jsx'
import Auth from './pages/Auth.jsx';
import './App.css'

function App() {

  return (
  <div>
    <Routes>
      <Route path="/" element={<RequireAuth><MainLayout /></RequireAuth>}>
          <Route index element={<HomePage />} />
          <Route path="MyProjects" element={<MyProjects />} />
          <Route path="ProjectBoard" element={<ProjectBoard />} />
          <Route path="MyTasks" element={<MyTasks />} />
          <Route path="Settings" element={<Settings />} />
          <Route path="Notifications" element={<Notifications />} />
          <Route path="Profile" element={<Profile />} />
      </Route>

      <Route path="Auth" element={<Auth />} />
    </Routes>
  </div>
  );
}

export default App