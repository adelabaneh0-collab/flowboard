import './ProductivityChart.css';
import {LineChart,Line,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid} from 'recharts';


function ProductivityChart ({taskList})
{
  const completedTasks = taskList.filter((task) => {return task.status === "completed" && task.completedAt;});
  const productivityData = Object.values(
    completedTasks.reduce((acc, task) => 
      {
        const date = task.completedAt;
        if (!acc[date]) {acc[date] = {date: date,completed: 0};}
        acc[date].completed++;
        return acc;
      },
     {})
  ).sort((a, b) => {return a.date.localeCompare(b.date);});

return (
    <div className="productivity-chart">

        <h2>Productivity Trend</h2>

        {productivityData.length === 0 ? (
            <p style={{color: 'var(--secondary-text-color)'}}>Complete a task to see your productivity trend.</p>
        ) : (
        <ResponsiveContainer width="100%" height={240}>

            <LineChart data={productivityData}>

                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis allowDecimals={false} />
                <Tooltip />

                <Line type="monotone" dataKey="completed" stroke="#3984E8" strokeWidth={3} dot={{ r: 5 }}  />

            </LineChart>

        </ResponsiveContainer>
        )}

    </div>
);
}

export default ProductivityChart;