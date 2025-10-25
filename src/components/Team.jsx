const members = [
  { name: "Malakul Kabir Arrabani", nim: "3124521031" },
  { name: "Ahmad Syauqi Al Farisi", nim: "3124521056" },
  { name: "Arya Nugraha", nim: "3124521043" },
];

export default function Team() {
  return (
    <section id="tim" className="section bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold">Tim Pengembang</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
          {members.map(m => (
            <div key={m.nim} className="card p-6">
              <div className="size-12 rounded-xl bg-brand-600/15 mb-4"></div>
              <div className="font-semibold">{m.name}</div>
              <div className="text-slate-500 text-sm">{m.nim}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
