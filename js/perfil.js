function PerfilPage(){
  return (
    <section className="max-w-5xl mx-auto px-4 py-10 fade-in">
      <div className="bg-white border-2 border-red-200 rounded-[32px] shadow-2xl p-10">
        <p className="font-black text-[#B91C1C]">Perfil universitario</p>
        <h2 className="text-5xl font-black mb-8">PARRA QUIÑONES CESAR</h2>
        <div className="flex items-center gap-10">
          <img src="assets/perfil.jpg" className="w-44 h-44 rounded-full object-cover border-4 border-[#B91C1C]"/>
          <div className="flex-1 bg-red-50 border-2 border-red-200 p-6 rounded-2xl space-y-2 font-black text-lg">
            <div><span className="text-[#B91C1C]">Codigo:</span> 60857704</div>
            <div><span className="text-[#B91C1C]">Universidad:</span> USMP</div>
            <div><span className="text-[#B91C1C]">Carrera:</span> Ingeniería de Sistemas</div>
            <div><span className="text-[#B91C1C]">Ciclo:</span> 2</div>
          </div>
        </div>
      </div>
    </section>
  );
}
ReactDOM.render(<PerfilPage/>, document.getElementById('root'));
