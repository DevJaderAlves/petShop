import Image from 'next/image';
import styles from './Servicos.module.css';

export default function Servicos() {
  const cards = [
    {
      title: 'Banho & Tosa',
      desc: 'Higiene completa, hidratação e tosa com muito carinho.',
      color: '#e6efff',
      img: '/img/servicos/banho-tosa.png',
      alt: 'Cachorro tomando banho no box',
    },
    {
      title: 'Vacinação',
      desc: 'Calendário em dia para a saúde do seu pet.',
      color: '#f5f3ff',
      img: '/img/servicos/vacinacao.png',
      alt: 'Veterinária vacinando cachorro',
    },
    {
      title: 'Pet Shop',
      desc: 'Rações premium, brinquedos e acessórios.',
      color: '#fffcf4',
      img: '/img/servicos/petshop.png',
      alt: 'Pote com ração premium',
    },
    {
      title: 'Taxi Pet',
      desc: 'Leva e traz com segurança para seu melhor amigo.',
      color: '#fff7ed',
      img: '/img/servicos/transporte.png',
      alt: 'Ícone de carro para transporte pet',
    },
  ];

  return (
    <section id="servicos" className={styles.servicos}>
      <div className={styles.wrapper}>
        <h2 className={styles.title}>Serviços</h2>

        <div className={styles.grid}>
          {cards.map((c) => (
            <article key={c.title} className={styles.card} style={{ '#f6c7d4': c.color }}>
              <div className={styles.imgBox}>
                <Image
                  src={c.img}
                  alt={c.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>

              <div className={styles.body}>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

