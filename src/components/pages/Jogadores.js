import styles from './Jogadores.module.css';

const Jogadores = () => {
  const elenco = [
    { nome: "Cassio (1) ", posicao: "Goleiro (TITULAR!)" },
    { nome: "Leo Aragao (41)", posicao: "Goleiro" },
    { nome: "Otavio (81)", posicao: "Goleiro (CRIA DA TOCA 🦊)" },
    { nome: "Fabricio Bruno (15)", posicao: "Zagueiro (TITULAR!) (CRIA DA TOCA 🦊)" },
    { nome: "Lucas Villalba (25)", posicao: "Zagueiro (TITULAR!)" },
    { nome: "Jonathan Jesus (34)", posicao: "Zagueiro" },
    { nome: "Joao Marcelo (43)", posicao: "Zagueiro" },
    { nome: "Kaiki Bruno (6)", posicao: "Lateral-Esquerdo (TITULAR!) (CRIA DA TOCA 🦊)" },
    { nome: "Kaua Prates (36)", posicao: "Lateral-Esquerdo (CRIA DA TOCA 🦊)" },
    { nome: "William (12)", posicao: "Lateral-Direito (TITULAR!)" },
    { nome: "Fagner (23)", posicao: "Lateral-Direito" },
    { nome: "Kaua Moraes (2)", posicao: "Lateral-Direito" },
    { nome: "Walace (5)", posicao: "Volante" },
    { nome: "Lucas Romero (29)", posicao: "Volante (TITULAR!)" },
    { nome: "Matheus Henrique (8)", posicao: "Volante" },
    { nome: "Ryan Guilherme (20)", posicao: "Volante" },
    { nome: "Lucas Silva (16)", posicao: "Volante (TITULAR!) (CRIA DA TOCA 🦊)" },
    { nome: "Japa (77)", posicao: "Volante (CRIA DA TOCA 🦊)" },
    { nome: "Murilo Rhikman (35)", posicao: "Volante (CRIA DA TOCA 🦊)"},
    { nome: "Christian (88)", posicao: "Meio-Campo (TITULAR!)" },
    { nome: "Carlos Eduardo (21)", posicao: "Meio-Campo" },
    { nome: "Matheus Pereira (10)", posicao: "Meio-Campo Ofensivo (TITULAR!)" },
    { nome: "Kaique Kenji (70)", posicao: "Atacante " },
    { nome: "Yannick Bolasie (11)", posicao: "Atacante" },
    { nome: "Wanderson (94)", posicao: "Ponta-Esquerda (TITULAR!) " },
    { nome: "Luis Sinisterra (17)", posicao: "Ponta-Esquerda" },
    { nome: "Keny Arroyo (99)", posicao: "Ponta-Direita" },
    { nome: "Marquinhos (7)", posicao: "Ponta-Direita" },
    { nome: "Kaio Jorge (19)", posicao: "Centro-Avante (TITULAR!)" },
    { nome: "Gabi (9)", posicao: "Centro-Avante" },

  ];

  return (
    <div className={styles.Jogadores}>
      <h1 className={styles.pageTitle}>Jogadores</h1>
      <div className={styles.lista}>
        {elenco.map((Jogador, index) => (
          <div key={index} className={styles.JogadorCard}>
            <h3>{Jogador.nome}</h3>
            <p>{Jogador.posicao}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jogadores;