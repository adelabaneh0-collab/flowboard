import activities from '../data/activities.js';
import {useState,useEffect} from 'react';
import {Outlet} from 'react-router';
import {API_URL} from '../api';

import Header from './Header.jsx';
import SideBar from './SideBar.jsx';

function getReadKey ()
{
  try
  {
    const savedUser = JSON.parse(localStorage.getItem('flowboard-user'));
    return `flowboard-read-notifications-${savedUser ? savedUser.id : 'guest'}`;
  }
  catch (error) {return 'flowboard-read-notifications-guest';}
}

function MainLayout()
{
  const [searchTerm, setSearchTerm] = useState('');
  const [theme, setTheme] = useState(() => {const savedTheme = localStorage.getItem('theme');return savedTheme || 'light';});

  const [taskView, setTaskView] = useState(() => {return localStorage.getItem('taskView') || 'all';});
  const [taskSorting, setTaskSorting] = useState(() => {return localStorage.getItem('taskSorting') || 'dueDate';});

  const [taskList, setTaskList] = useState([]);
  const [projectList, setProjectList] = useState([]);
  const [activityList, setActivityList] = useState(() => {const savedActivities = localStorage.getItem('activities');return savedActivities ? JSON.parse(savedActivities) : activities;});

  const [readIds, setReadIds] = useState(() =>
  {
    try {return JSON.parse(localStorage.getItem(getReadKey())) || [];}
    catch (error) {return [];}
  });

  const [deletedIds, setDeletedIds] = useState([]);

  useEffect(() =>
  {
    async function loadData ()
    {
      try
      {
        const projectsResponse = await fetch(`${API_URL}/get_projects.php`, {credentials: 'include'});
        if (projectsResponse.ok)
        {
          const projectsFromDb = await projectsResponse.json();
          setProjectList(projectsFromDb.map((project) =>
          {
            return {
              id: Number(project.id),
              name: project.name,
              description: project.description || '',
              deadline: project.deadline || '',
              status: project.status
            };
          }));
        }

        const tasksResponse = await fetch(`${API_URL}/get_tasks.php`, {credentials: 'include'});
        if (tasksResponse.ok)
        {
          const tasksFromDb = await tasksResponse.json();
          setTaskList(tasksFromDb.map((task) =>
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
          }));
        }
      }
      catch (error) {console.error('Could not load data:', error);}
    }
    loadData();
  }, []);

  useEffect(() => {localStorage.setItem('activities', JSON.stringify(activityList));}, [activityList]);
  useEffect(() => {localStorage.setItem('theme', theme);}, [theme]);
  useEffect(() => {localStorage.setItem('taskView', taskView);}, [taskView]);
  useEffect(() => {localStorage.setItem('taskSorting', taskSorting);}, [taskSorting]);
  useEffect(() => {localStorage.setItem(getReadKey(), JSON.stringify(readIds));}, [readIds]);

  // PART 2 STARTS BELOW THIS LINE
    // Notifications are rebuilt from the real tasks every time, nothing old is kept
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const notificationList = taskList
    .filter((task) => {return task.status !== 'completed' && task.dueDate;})
    .map((task) =>
    {
      const dueDate = new Date(`${task.dueDate}T00:00:00`);
      const daysUntilDue = Math.round((dueDate - today) / (1000 * 60 * 60 * 24));
      let type = null;
      let title = '';
      let message = '';

      if (daysUntilDue < 0) {type = 'overdue';title = 'Task overdue';message = `${task.title} is overdue.`;}
      else if (daysUntilDue <= 3) {type = 'due-soon';title = 'Task due soon';message = `${task.title} is due soon.`;}

      if (!type) {return null;}

      const id = `${type}-${task.id}`;
      return {id: id,type: type,title: title,message: message,taskId: task.id,isRead: readIds.includes(id)};
    })
    .filter(Boolean)
    .filter((notification) => {return !deletedIds.includes(notification.id);});

  function setNotificationList (updater)
  {
    const updated = typeof updater === 'function' ? updater(notificationList) : updater;
    const updatedIds = updated.map((notification) => {return notification.id;});

    setReadIds((currentReadIds) =>
    {
      const stillRead = currentReadIds.filter((id) => {return !updatedIds.includes(id);});
      const nowRead = updated.filter((notification) => {return notification.isRead;}).map((notification) => {return notification.id;});
      return [...stillRead, ...nowRead];
    });

    const removedIds = notificationList.map((notification) => {return notification.id;}).filter((id) => {return !updatedIds.includes(id);});
    if (removedIds.length > 0) {setDeletedIds((currentDeletedIds) => {return [...currentDeletedIds, ...removedIds];});}
  }

  function handleResetData ()
  {
    const confirmReset = window.confirm('Are you sure you want to clear your activity history and notification state? Your projects and tasks are not affected. This action cannot be undone.');
    if (!confirmReset) {return;}
    setActivityList(activities);
    setReadIds([]);
    setDeletedIds([]);
  }


  return (
    <div className={`layout ${theme}-theme`}>

      <SideBar notificationList={notificationList} />

      <div className="main-content">
        <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <main>
            <Outlet context={{searchTerm,taskList,setTaskList,projectList,setProjectList,activityList,setActivityList,theme,setTheme,taskView,setTaskView,taskSorting,setTaskSorting,handleResetData,notificationList,setNotificationList}}  />
        </main>

      </div>

    </div>
  );
}

export default MainLayout;