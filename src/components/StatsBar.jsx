import { stats } from '../data/portfolioData';

export default function StatsBar() {
  return (
    <div className="stats-bar">
      {stats.map((stat, index) => (
        <div className="stat" key={index}>
          <span className="stat-value">{stat.value}</span>
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
