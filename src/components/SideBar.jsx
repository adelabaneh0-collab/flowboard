import {NavLink} from 'react-router';
import HomeIcon from '../assets/home-icon.svg';
import './SideBar.css';

function SideBar ({notificationList})
{

  const unreadCount = notificationList.filter((notification) => !notification.isRead).length;

  return (
          
            <nav className="sidebar">

              <NavLink className="" to="/">
                  <p className="sidebar-app-name">FLOW BOARD</p>
              </NavLink>

              <div className="sidebar-navigation">


                  <div className="sidebar-link-div">
                    <NavLink className="sidebar-link" to="/"><div className="sidebar-icon-container"><img src={HomeIcon}className="side-bar-icon-img"/></div>
                      HOME
                    </NavLink>
                  </div>

                  <div className="sidebar-link-div">
                    <NavLink className="sidebar-link" to="/MyProjects"><div className="sidebar-icon-container"><img src={HomeIcon} className="side-bar-icon-img"/></div>
                      MY PROJECTS
                    </NavLink>
                  </div>

                  <div className="sidebar-link-div">
                    <NavLink className="sidebar-link" to="/ProjectBoard"><div className="sidebar-icon-container"><img src={HomeIcon} className="side-bar-icon-img"/></div>
                      PROJECT BOARD
                    </NavLink>
                  </div>

                  <div className="sidebar-link-div">
                    <NavLink className="sidebar-link" to="/MyTasks"><div className="sidebar-icon-container"><img src={HomeIcon} className="side-bar-icon-img"/></div>
                      MY TASKS
                    </NavLink>
                  </div>

                  <div className="sidebar-link-div">
                      <NavLink className="sidebar-link" to="/Notifications">

                          <div className="notification-icon-container">
                              <img src={HomeIcon} className="side-bar-icon-img" />

                              {unreadCount > 0 && (
                                  <span className="notification-badge">
                                      {unreadCount}
                                  </span>
                              )}
                          </div>

                          NOTIFICATIONS

                      </NavLink>
                  </div>

                  <div className="sidebar-link-div">
                    <NavLink className="sidebar-link" to="/Settings"><div className="sidebar-icon-container"><img src={HomeIcon} className="side-bar-icon-img"/></div>
                      SETTINGS
                    </NavLink>
                  </div>



                </div>

          </nav>



         );
}

export default SideBar;