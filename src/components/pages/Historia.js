import styles from './Historia.module.css';

const Historia = () => {
  return (
    <div className={styles.historia}>
      <h1 className={styles.pageTitle}>História do Cruzeiro</h1>
      
      <div className={styles.content}>
        <p>
          Fundado em 2 de janeiro de 1921 como <strong>Società Sportiva Palestra Itália</strong>, 
          o Cruzeiro Esporte Clube é um dos maiores clubes do Brasil. 
          Localizado em Belo Horizonte, Minas Gerais, o clube mudou seu nome em 1942, 
          durante a Segunda Guerra Mundial, para Cruzeiro, em homenagem à constelação visível no céu brasileiro.
        </p>

        {/* Imagem 1: entre os parágrafos */}
        <img 
          src="https://www.diarioceleste.com.br/wp-content/uploads/2024/12/por-que-o-Cruzeiro-mudou-de-nome--780x470.png" // 👈 Coloque aqui o link da sua primeira imagem
          alt="Cruzeiro Esporte Clube" 
          className={styles.imagemCentro} 
        />

        <p>
          O Cruzeiro é o único clube brasileiro a conquistar a tríplice coroa (Campeonato Mineiro, 
          Campeonato Brasileiro e Copa do Brasil) na mesma temporada — feito realizado em 2003.
        </p>

        {/* Imagem 2: abaixo dos parágrafos */}
        <img 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu_V1th8CpEImKYd1Aoy9j4WVjiwra5D53Wg&s" // 👈 Coloque aqui o link da sua segunda imagem
          alt="Mineirão" 
          className={styles.imagemCentro} 
        />
      </div>
    </div>
  );
};

export default Historia;