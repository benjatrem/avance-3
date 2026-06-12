function Header() {
  return (
    <header className="bg-[#B91C1C] shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-black text-white tracking-wider">
          USMP CONECTA
        </h1>

        <nav className="hidden md:flex space-x-6">
          <a href="home.html" className="text-white hover:text-red-200 font-semibold transition">Home</a>
          <a href="tareas.html" className="text-white hover:text-red-200 font-semibold transition">Tareas</a>
          <a href="eventos.html" className="text-white hover:text-red-200 font-semibold transition">Eventos</a>
          <a href="comidas.html" className="text-white hover:text-red-200 font-semibold transition">Comidas</a>
          <a href="perfil.html" className="text-white hover:text-red-200 font-semibold transition">Perfil</a>
          <a href="game.html" className="bg-white text-[#B91C1C] px-4 py-2 rounded-full font-bold hover:bg-red-100 transition">Juegos</a>
        </nav>

        {/* Botón cerrar sesión - móvil y desktop */}
        <a href="index.html" className="md:hidden text-white text-sm underline">Salir</a>
      </div>
    </header>
  );
}

ReactDOM.render(<Header />, document.getElementById("header"));
