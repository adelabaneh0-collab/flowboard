import './DashboardStats.css';

function StatCard({ title, value, description })
{
  return (
    <div className="stat-card-div">
      <h3 className="stat-card-h3">{title}</h3>
      <h2 className="stat-card-h2">{value}</h2>
      <p className="stat-card-p">{description}</p>
    </div>
  );
}

export default StatCard;