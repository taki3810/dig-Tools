const stats = [
  { value: "50K+", label: "Active Users" },
  { value: "200+", label: "Premium Tools" },
  { value: "4.9", label: "Rating" },
];

export default function Stats() {
  return (
    <section className="bg-gradient-to-r from-purple-600 to-fuchsia-600 py-14 text-white">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 text-center md:grid-cols-3 md:divide-x md:divide-white/30">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-5xl font-black">{stat.value}</p>
            <p className="mt-3 text-base text-white/80">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
