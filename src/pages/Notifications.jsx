import {useState} from 'react';
import {useOutletContext} from 'react-router';
import './Notifications.css';

function Notifications ()
{
    const {notificationList, setNotificationList} = useOutletContext();
    const [selectedFilter, setSelectedFilter] = useState('all');

    const filteredNotifications = notificationList.filter((notification) =>
    {
        if (selectedFilter === 'unread') {return !notification.isRead;}
        if (selectedFilter === 'read') {return notification.isRead;}

        return true;
    });


    const totalNotifications = notificationList.length;
    const unreadNotifications = notificationList.filter((notification) =>{return !notification.isRead;}).length;


    function handleMarkAsRead (notificationId)
    {
      setNotificationList((currentNotifications) =>
      {
          return currentNotifications.map((notification) =>
          {
              if (notification.id === notificationId) {return {...notification, isRead: true};}
              return notification;
          });
      });
    }



    function handleMarkAllAsRead ()
    {
      setNotificationList((currentNotifications) =>
      {
          return currentNotifications.map((notification) =>{return {...notification, isRead: true};});
      });
    };



    function handleDeleteNotification (notificationId)
    {
      setNotificationList((currentNotifications) =>
      {
          return currentNotifications.filter((notification) =>{return notification.id !== notificationId;});
      });
    };





    return (
        <div className="notifications-page">
            <h1>Notifications</h1>
                <p>Stay updated on your tasks and deadlines.</p>

                <div className="notification-summary">
                    <div className="summary-card">
                        <h2>{totalNotifications}</h2>
                        <p>Total Notifications</p>
                    </div>

                    <div className="summary-card">
                        <h2>{unreadNotifications}</h2>
                        <p>Unread Notifications</p>
                    </div>
                </div>

                  <div className="notification-filters">
                    <button onClick={() => setSelectedFilter('all')} className={selectedFilter === 'all' ? 'active' : ''}>
                        All
                    </button>

                    <button onClick={() => setSelectedFilter('unread')} className={selectedFilter === 'unread' ? 'active' : ''}>
                        Unread
                    </button>

                    <button onClick={() => setSelectedFilter('read')} className={selectedFilter === 'read' ? 'active' : ''}>
                        Read
                    </button>
                </div>

                  {notificationList.some((notification) => !notification.isRead) && (
                    <button onClick={handleMarkAllAsRead}>
                        Mark All as Read
                    </button>
                )}

            <div className="notifications-list">

                {filteredNotifications.length > 0 ? (
                    filteredNotifications.map((notification) =>
                    {
                        return (
                            <div className={`notification-item ${notification.isRead ? 'read' : 'unread'}`} key={notification.id}  >
                              <h3>{notification.title}</h3>
                              <p>{notification.message}</p>


                              {!notification.isRead && (
                                  <button onClick={() => handleMarkAsRead(notification.id)}>
                                      Mark as Read
                                  </button>
                              )}

                              <button onClick={() => handleDeleteNotification(notification.id)}>
                                  Delete
                              </button>

                          </div>
                        );
                    })
                ) : (
                       <p className="empty-notifications">
                          {notificationList.length === 0
                              ? 'No notifications yet.'
                              : `No ${selectedFilter} notifications.`}
                      </p>
                )}

            </div>
        </div>
    );
}

export default Notifications;