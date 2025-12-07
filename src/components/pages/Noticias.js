import styles from './Noticias.module.css';

const Noticias = () => {
  const noticias = [
    { id: 1, titulo: "O Cruzeiro se prepara para enfrentar o Corinthians nas Semi-Finais da Copa do Brasil", data: "10/12/2025" } ,
    { id: 2, titulo: "Paulo Pelaipe deixa cargo de diretor esportivo do Cruzeiro para uma ida no Grêmio, com o cargo sendo transferido para o portugues Joaquim Pinto, até então olheiro auxiliar do técnico Leonardo Jardim ", data: "01/12/2025"},
    { id: 3, titulo: "Neiser Villareal, ex Millionarios, colombiano destaque na Copa do Mundo sub-20, se apresenta na Toca da Raposa para começar atuar na temporada que vem", data: "01/12/2025" }, 
  { id: 4, titulo: "Cruzeiro empata jogo contra o Ceará com péssima atuação de Gabigol", data: "29/11/2025" }

  ];

  return (
    <div className={styles.noticias}>
      <h1 className={styles.pageTitle}>Últimas Notícias</h1>
      <div className={styles.listaNoticias}>
        {noticias.map((noticia) => (
          <article key={noticia.id} className={styles.noticiaItem}>
            <h3>{noticia.titulo}</h3>
            <time className={styles.data}>{noticia.data}</time>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Noticias;