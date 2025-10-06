function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">Angkasa Jaya</h1>
        <ul className="flex space-x-6 text-gray-700">
          <li><a href="#home" className="hover:text-blue-600">Beranda</a></li>
          <li><a href="#about" className="hover:text-blue-600">Tentang</a></li>
          <li><a href="#services" className="hover:text-blue-600">Layanan</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Kontak</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
