import './RecentActivity.css';



function RecentActivity ({activityList})
    {
       const recentActivities = [...activityList]
        .sort((a, b) => {return b.date.localeCompare(a.date);});

        return (
                <div className="recent-activity">
                <h2>Recent Activity</h2>

                <div className="recent-activity-list">
                    {recentActivities.map((activity) => {
                        return (
                            <div className="activity-item" key={activity.id}>
                                <div className="activity-indicator"></div>

                                <div className="activity-info">
                                    <h3>{activity.action}</h3>
                                    <p>{activity.projectName}</p>
                                </div>

                                <span className="activity-date">
                                    {activity.date}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
            );
        }


export default RecentActivity;















