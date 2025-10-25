export default function CTA() {
  return (
    <section id="cta" className="section">
      <div className="max-w-4xl mx-auto px-4 card p-8 text-center">
        <h3 className="text-2xl md:text-3xl font-extrabold">Siap coba Smart Cane?</h3>
        <p className="text-slate-600 mt-2">
          Hubungkan perangkat & pantau lewat dashboard admin. Mulai dari prototipe sampai produksi.
        </p>
        <div className="mt-6">
          <a href="/admin/login" className="btn-primary">Buka Dashboard Admin</a>
        </div>
      </div>
    </section>
  );
}
