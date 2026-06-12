function GamePage(){
  const [pool,setPool]=React.useState([]);
  const [qs,setQs]=React.useState([]);
  const [i,setI]=React.useState(0);
  const [score,setScore]=React.useState(0);
  const [pick,setPick]=React.useState(null);
  const [finished,setFinished]=React.useState(false);

  const shuffle = arr => [...arr].sort(()=>Math.random()-0.5);

  const startGame = (all)=>{
    const selected = shuffle(all).slice(0,5);
    setQs(selected);
    setI(0);
    setScore(0);
    setPick(null);
    setFinished(false);
  };

  React.useEffect(()=>{
    fetch('data/trivia.json')
     .then(r=>r.json())
     .then(all=>{
        setPool(all);
        startGame(all);
      });
  },[]);

  if(!qs.length) return <div className="p-10 text-center font-black">Cargando...</div>;

  const choose = (idx)=>{
    if(pick!==null) return;
    setPick(idx);
    if(idx===qs[i].a) setScore(s=>s+10);
    setTimeout(()=>{
      if(i+1 < qs.length){
        setI(i+1);
        setPick(null);
      } else {
        setFinished(true);
      }
    },800);
  };

  if(finished){
    return (
      <section className="max-w-3xl mx-auto px-4 py-10 fade-in">
        <div className="bg-white border-2 border-red-200 rounded- shadow-2xl p-10 text-center">
          <p className="font-black text-[#B91C1C]">Resultado final</p>
          <h2 className="text-5xl font-black my-4">Puntaje: {score}/50</h2>
          <p className="text-gray-700 font-semibold mb-8">5 preguntas respondidas</p>
          <button
            onClick={()=>startGame(pool)}
            className="bg-[#B91C1C] hover:bg-red-800 text-white font-black text-xl px-8 py-4 rounded-full shadow-xl"
          >
            INTENTAR DE NUEVO
          </button>
          <div className="mt-4">
            <a href="index.html" className="text-[#B91C1C] font-bold underline">Volver al inicio</a>
          </div>
        </div>
      </section>
    );
  }

  const q = qs[i];
  return (
    <section className="max-w-3xl mx-auto px-4 py-10 fade-in">
      <div className="bg-white border-2 border-red-200 rounded- shadow-2xl p-10">
        <p className="font-black text-[#B91C1C]">Trivia</p>
        <h2 className="text-5xl font-black mb-6">USMP GAME</h2>
        <div className="flex justify-between mb-6 font-black">
          <span>Pregunta {i+1}/5</span>
          <span className="bg-[#B91C1C] text-white px-4 py-1 rounded-full">Puntaje: {score}</span>
        </div>
        <h3 className="text-2xl font-black mb-6">{q.q}</h3>
        <div className="space-y-3">
          {q.o.map((o,idx)=>{
            let cls="w-full text-left border-2 rounded-2xl px-5 py-4 font-black ";
            if(pick===null) cls+="border-red-200 hover:border-[#B91C1C]";
            else if(idx===q.a) cls+="bg-green-100 border-green-500";
            else if(idx===pick) cls+="bg-red-100 border-red-500";
            else cls+="opacity-50";
            return <button key={idx} onClick={()=>choose(idx)} className={cls} disabled={pick!==null}>{o}</button>;
          })}
        </div>
      </div>
    </section>
  );
}

ReactDOM.render(<GamePage/>, document.getElementById('root'));