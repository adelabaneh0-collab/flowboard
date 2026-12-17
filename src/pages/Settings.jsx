import {useOutletContext, useNavigate} from 'react-router';
import './Settings.css';
import {API_URL} from '../api';

function Settings ()
{
  const {theme, setTheme, taskView, setTaskView, taskSorting, setTaskSorting,handleResetData} = useOutletContext();
  const navigate = useNavigate();

  async function handleSignOut ()
  {
    try
    {
      await fetch(`${API_URL}/logout.php`, {method: 'POST', credentials: 'include'});
    }
    catch (error)
    {
      console.error('Could not reach the server to sign out:', error);
    }

    localStorage.removeItem('flowboard-user');
    navigate('/Auth');
  }

    return (
        <div className="settings-page">

            <div className="settings-header">
                <h1>Settings</h1>
                <p>Customize your FlowBoard experience.</p>
            </div>

            <section className="settings-section">
                <h2>Appearance</h2>
                <p>Choose how FlowBoard looks on your device.</p>

                <div className="setting-option">
                    <div>
                        <h3>Dark Mode</h3>
                        <p>Switch between light and dark themes.</p>
                    </div>

                    <label className="theme-toggle">
                        <input
                            type="checkbox"
                            checked={theme === 'dark'}
                            onChange={(event) => {
                                setTheme(event.target.checked ? 'dark' : 'light');
                            }}
                        />
                        <span className="toggle-slider"></span>
                    </label>
                </div>

            </section>

            <section className="settings-section">
                <h2>Preferences</h2>
                <p>Customize how your tasks are displayed.</p>

                <div className="setting-option">
                    <div>
                        <h3>Default Task View</h3>
                        <p>Choose which tasks you want to see by default.</p>
                    </div>

                    <select
                        value={taskView}
                        onChange={(event) => {setTaskView(event.target.value);}}
                    >
                        <option value="all">All Tasks</option>
                        <option value="todo">To Do</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>

                <div className="setting-option">
                    <div>
                        <h3>Default Task Sorting</h3>
                        <p>Choose how your tasks should be sorted.</p>
                    </div>

                    <select
                        value={taskSorting}
                        onChange={(event) => {setTaskSorting(event.target.value);}}
                    >
                        <option value="dueDate">Due Date</option>
                        <option value="priority">Priority</option>
                        <option value="createdAt">Creation Date</option>
                    </select>
                </div>
            </section>

              <section className="settings-section">
                <h2>Data Management</h2>
                <p>Restore FlowBoard to its original demo data.</p>

                <div className="setting-option">
                    <div>
                        <h3>Reset Demo Data</h3>
                        <p>Delete your current changes and restore the original sample projects, tasks, and activity.</p>
                    </div>

                    <button onClick={handleResetData}>
                        Reset Data
                    </button>
                </div>
            </section>

            <section className="settings-section">
                <h2>Account</h2>
                <p>Manage your FlowBoard session.</p>

                <div className="setting-option">
                    <div>
                        <h3>Sign Out</h3>
                        <p>Log out of your account on this device.</p>
                    </div>

                    <button onClick={handleSignOut}>
                        Sign Out
                    </button>
                </div>
            </section>

        </div>
    );
}

export default Settings;