export default function Architecture() {
  return (
    <section id="arsitektur" className="section">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold">Desain Arsitektur</h2>
        <p className="text-slate-600 mt-3 max-w-2xl">
          Sensor ultrasonik membaca jarak → mikrokontroler memproses →
          output vibrasi/buzzer sesuai tingkat kedekatan. GPS opsional untuk pelacakan.
        </p>
        <div className="card p-8 mt-8">
          <ol className="list-decimal pl-6 space-y-2 text-slate-700">
            <li>Sensor Ultrasonik memindai rintangan.</li>
            <li>ESP32/Arduino mengolah data.</li>
            <li>Objek dekat → getaran kuat + bunyi cepat.</li>
            <li>Objek sedang → getaran sedang + bunyi normal.</li>
            <li>Kondisi aman → tanpa feedback.</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
