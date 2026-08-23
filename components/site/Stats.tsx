import { stats } from "@/lib/content/stats";

export function Stats() {
  return (
    <section className="aura-stats-section">
      <div className="aura-stats">
        {stats.map((item) => (
          <div className="aura-stat" key={item.value}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
