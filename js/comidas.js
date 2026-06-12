function ComidaCard({comida}){
  return (
    <article className="card-hover bg-white border-2 border-red-100 rounded-3xl p-6 shadow-xl">
      <h3 className="text-2xl font-black text-[#B91C1C]">{comida.nombre}</h3>
      <p className="mt-2 text-gray-800 font-bold">{comida.precio}</p>
    </article>
  );
}
function ComidasPage(){
  const [data,setData]=React.useState([]);
  React.useEffect(()=>{fetch('data/comidas.json').then(r=>r.json()).then(setData)},[]);
  return (
    <section className="max-w-7xl mx-auto px-4 py-10 fade-in">
      <div className="bg-white border-2 border-red-200 rounded-[32px] shadow-2xl p-8">
        <p className="font-black text-[#B91C1C]">Alimentación</p>
        <h2 className="text-5xl font-black">Comida universitaria</h2>
      </div>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="space-y-5">{data.map((c,i)=><ComidaCard key={i} comida={c}/>)}</div>
        <img src="assets/comida.jpg" className="rounded-[32px] shadow-2xl w-full h-full object-cover border-2 border-red-200"/>
      </div>
    </section>
  );
}
ReactDOM.render(<ComidasPage/>, document.getElementById('root'));
