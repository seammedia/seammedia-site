import s from "./home.module.css";

const stats = [
  ["100+", "websites built"],
  ["30K+", "social posts created"],
  ["10+", "years of experience"],
  ["$1M+", "in ad spend managed"],
];

export default function StatsBand() {
  return (
    <dl className={s.stats}>
      {stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  );
}
