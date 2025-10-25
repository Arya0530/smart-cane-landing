export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-extrabold">
          <span className="inline-block size-8 rounded-xl bg-brand-600"></span>
          Smart Cane
        </a>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#fitur" className="hover:text-brand-700">Fitur</a>
          <a href="#arsitektur" className="hover:text-brand-700">Arsitektur</a>
          <a href="#tim" className="hover:text-brand-700">Tim</a>
        </nav>
        <a href="#cta" className="btn-primary text-sm">Coba Demo</a>
      </div>
    </header>
  );
}
