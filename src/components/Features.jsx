const items = [
  { title: "Sensor Ultrasonik", desc: "Mendeteksi jarak rintangan di depan pengguna secara real-time." },
  { title: "Vibrasi & Buzzer", desc: "Feedback getaran & bunyi menyesuaikan tingkat kedekatan objek." },
  { title: "GPS ", desc: "Pelacakan lokasi untuk navigasi & keamanan pengguna." },
  { title: "ESP32/Arduino", desc: "Mikrokontroler sebagai otak pemrosesan data sensor." },
];

export default function Features() {
  return (
    <section id="fitur" className="section bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold">Fitur Utama</h2>
        <p className="text-slate-600 mt-3 max-w-2xl">
          Rangkaian fitur yang mengubah tongkat konvensional menjadi perangkat pintar.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {items.map((f) => (
            <div key={f.title} className="card p-6">
              <div className="size-10 rounded-lg bg-brand-600/10 mb-3"></div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-slate-600 text-sm mt-2">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
