import styles from './Comissao.module.css';

const Comissao = () => {
  const membros = [
    {
      nome: "Pedrinho",
      cargo: "Presidente do Clube",
      descricao: "Liderança institucional do Cruzeiro Esporte Clube desde 2024."
    },
    {
      nome: "Leonardo Jardim",
      cargo: "Técnico",
      descricao: "Comandante do elenco profissional masculino."
    },
    {
      nome: "Joaquim Pinto",
      cargo: "Diretor esportivo",
      descricao: "Antes Olheiro, agora Responsável pelas negociações de elenco e relações comerciais."
    }
  ];

  return (
    <div className={styles.comissao}>
      <h1 className={styles.title}>Comissão Técnica e Diretoria</h1>
      <div className={styles.lista}>
        {membros.map((membro, index) => (
          <div key={index} className={styles.membroCard}>
            <h2 className={styles.nome}>{membro.nome}</h2>
            <p className={styles.cargo}>{membro.cargo}</p>
            <p className={styles.descricao}>{membro.descricao}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comissao;