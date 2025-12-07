import styles from './Titulos.module.css';

const Titulos = () => {
  const titulos = [
    { nome: 'Copa do Brasil (O MAIOR CAMPEÃO)', qtd: 6, anos: '1993, 1996, 2000, 2003, 2017, 2018', cor: '#0066cc' },
    { nome: 'Copa Libertadores (Rei da América, Glória Eterna)', qtd: 2, anos: '1976, 1997', cor: '#dbc70eff' },
    { nome: 'Campeonato Brasileiro', qtd: 4, anos: '1966, 2003, 2013, 2014', cor: '#004080' },
    { nome: 'Supercopa do Brasil', qtd: 2, anos: '1991, 1992', cor: '#1976d2' },
    { nome: 'Recopa Sul-Americana', qtd: 1, anos: '1998', cor: '#38418eff' },
    { nome: 'Campeonato Mineiro', qtd: 38, anos: 'Títulos de 1926 a 2019', cor: '#25d10eff' },
  ]

  return (
    <div className={styles.titulos}>
      <h1 className={styles.title}>Títulos do Cruzeiro</h1>
      <div className={styles.grid}>
        {titulos.map((titulo, index) => (
          <div
            key={index}
            className={styles.card}
            style={{ borderLeftColor: titulo.cor }}
          >
            <div className={styles.qtd}>{titulo.qtd}</div>
            <div className={styles.info}>
              <h2 className={styles.nome}>{titulo.nome}</h2>
              <p className={styles.anos}>{titulo.anos}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Titulos;