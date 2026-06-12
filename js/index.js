function CardInicio({href,icon,title,desc}){
  return (
    <a href={href} className="card-hover bg-white border-2 border-red-100 rounded-3xl p-8 shadow-xl flex items-center gap-6">
      <span className="text-6xl">{icon}</span>
      <div><div className="text-3xl font-black text-[#B91C1C]">{title}</div><div className="text-gray-700 font-semibold">{desc}</div></div>
    </a>
  );
}
function HomePage(){
  return (
    <section className="max-w-7xl mx-auto px-4 py-10 fade-in">
      <div className="bg-gradient-to-r from-red-50 to-white border-2 border-red-200 rounded-[32px] shadow-2xl p-8">
        <p className="font-black text-[#B91C1C]">Bienvenido</p>
        <h2 className="text-5xl font-black text-gray-900">HOLA ESTUDIANTE 👋</h2>
        <p className="mt-2 text-gray-700 font-semibold">Accede a tus módulos principales.</p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <CardInicio href="tareas.html" icon="📖" title="Tareas" desc="3 Tareas pendientes"/>
        <CardInicio href="eventos.html" icon="🗓️" title="Eventos" desc="Próximos eventos"/>
        <CardInicio href="comidas.html" icon="🍴" title="Comidas" desc="Menú del día"/>
        <CardInicio href="perfil.html" icon="👤" title="Perfil" desc="Ver perfil y ajustes"/>
      </div>
    </section>
  );
}
ReactDOM.render(<HomePage/>, document.getElementById('root'));
