function EstadoBadge({estado}){
  const map = {
    disponible: "bg-green-100 text-green-800 border-green-300",
    vencida: "bg-red-100 text-red-800 border-red-300",
    "no disponible": "bg-gray-100 text-gray-700 border-gray-300"
  };
  return (
    <span className={`text-xs font-black border-2 rounded-full px-3 py-1 ${map[estado]||map['no disponible']}`}>
      {estado.toUpperCase()}
    </span>
  );
}

function TareaCard({tarea}){
  const isDisponible = tarea.estado === 'disponible';
  return (
    <article className="card-hover bg-white border-2 border-red-100 rounded-3xl p-6 shadow-xl">
      <div className="flex justify-between items-start gap-4">
        <h3 className="text-2xl font-black text-[#B91C1C]">{tarea.curso}</h3>
        <EstadoBadge estado={tarea.estado}/>
      </div>
      <p className="mt-3 text-gray-800 font-bold">{tarea.detalle}</p>
      <div className="mt-4 flex justify-between items-center">
        <span className="text-sm font-black text-gray-600">ENTREGA: {tarea.entrega}</span>
        {isDisponible?
          <button className="bg-[#B91C1C] text-white font-black px-4 py-2 rounded-full text-sm">ENTREGAR</button> :
          <button disabled className="bg-gray-300 text-gray-600 font-black px-4 py-2 rounded-full text-sm cursor-not-allowed">CERRADO</button>
        }
      </div>
    </article>
  );
}

function TareasPage(){
  const [data,setData]=React.useState([]);
  React.useEffect(()=>{
    fetch('data/tareas.json').then(r=>r.json()).then(setData);
  },[]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 fade-in">
      <div className="bg-white border-2 border-red-200 rounded- shadow-2xl p-8">
        <p className="font-black text-[#B91C1C]">Gestión académica</p>
        <h2 className="text-5xl font-black">Mis tareas</h2>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {data.map((t,i)=><TareaCard key={i} tarea={t}/>)}
      </div>
    </section>
  );
}

ReactDOM.render(<TareasPage/>, document.getElementById('root'));
