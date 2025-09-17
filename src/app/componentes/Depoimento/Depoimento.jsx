import s from './Depoimento.module.css';

export default function Depoimento(){
  const itens = [
    { n:'Carla',  m:'Atendimento excelente, meu doguinho voltou perfumado!', img:'/servicos/carla.png' },
    { n:'Rafael', m:'Equipe atenciosa, amei a tosa do meu shih-tzu.',       img:'/servicos/rafael.png' },
    { n:'Lívia',  m:'Loja completa e preços ótimos. Recomendo!',             img:'/servicos/livia.png' },
  ];

  return (
    <section id="depoimentos" className={s.section}>
      <div className={s.container}>
        <h2 className={s.title}>O que dizem por aí</h2>

        <div className={s.grid}>
          {itens.map(({n,m,img}) => (
            <article key={n} className={s.card}>
              <div className={s.header}>
                <div className={s.avatar}>
                  <img src={img} alt={n} />
                </div>
                <div>
                  <div className={s.name}>{n}</div>
                  <div className={s.stars}>★★★★★</div>
                </div>
              </div>

              <p className={s.text}>{m}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
