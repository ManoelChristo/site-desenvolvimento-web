import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.home}>
      {/* Logo grande centralizada */}
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Logo_Cruzeiro_1996.png" 
        alt="Cruzeiro Esporte Clube" 
        className={styles.logo} 
      />
      
      <h1 className={styles.title}>Cruzeiro Esporte Clube</h1>
      <p className={styles.subtitle}>Tão combatido, jamais vencido!</p>
      <p className={styles.description}>
        Bem-vindo a um fã-site do Cabuloso. Aqui você encontra tudo sobre a história, elenco atual, notícias e muito mais do maior clube de Minas Gerais.
      </p>
    </div>
  );
};

export default Home;