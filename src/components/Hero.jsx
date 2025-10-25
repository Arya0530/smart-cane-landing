export default function Hero() {
  return (
    <section id="home" className="section">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Tongkat Pintar berbasis IoT untuk Mobilitas Lebih Aman
          </h1>
          <p className="mt-4 text-slate-600">
            Deteksi rintangan, peringatan getar & suara, serta opsi pelacakan GPS.
            Dirancang untuk membantu mobilitas penyandang tunanetra.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#fitur" className="btn-primary">Lihat Fitur</a>
            <a href="#arsitektur" className="inline-flex items-center px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-50">
              Cara Kerja
            </a>
          </div>
        </div>
        <div className="card p-6">
          <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-brand-100 to-white border border-slate-200"></div>
          <p className="text-sm text-slate-500 mt-3">Ilustrasi Smart Cane & dashboard</p>
        </div>
      </div>
    </section>
  );
}
