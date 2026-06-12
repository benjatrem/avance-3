function EventoCard({evento}){
  return (
    <article className="card-hover bg-white border-2 border-red-100 rounded-3xl overflow-hidden shadow-xl">
      <div className="p-5 text-center font-black text-[#B91C1C] text-xl">{evento.titulo}<br/><span className="text-gray-700 text-base">{evento.fecha}</span></div>
      <img src={evento.img} className="w-full h-48 object-cover" onError={e=>e.target.src='https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600'}/>
      <p className="p-5 text-center text-gray-700 font-semibold">“{evento.desc}”</p>
    </article>
  );
}
function EventosPage(){
  const [data,setData]=React.useState([]);
  React.useEffect(()=>{fetch('data/eventos.json').then(r=>r.json()).then(setData)},[]);
  return (
    <section className="max-w-7xl mx-auto px-4 py-10 fade-in">
      <div className="bg-white border-2 border-red-200 rounded-[32px] shadow-2xl p-8">
        <p className="font-black text-[#B91C1C]">Vida universitaria</p>
        <h2 className="text-5xl font-black">Eventos</h2>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">{data.map((e,i)=><EventoCard key={i} evento={e}/>)}</div>
    </section>
  );
}
ReactDOM.render(<EventosPage/>, document.getElementById('root'));
