export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-brand-navy/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <span className="text-xl font-bold text-brand-orange">سيزون</span>
        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#features" className="hover:text-white transition-colors">المميزات</a>
          <a href="#services" className="hover:text-white transition-colors">الخدمات</a>
          <a href="#about" className="hover:text-white transition-colors">عن التطبيق</a>
        </div>
        <button className="bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-bold px-5 py-2 rounded-full transition-colors">
          حمّل التطبيق
        </button>
      </div>
    </nav>
  )
}