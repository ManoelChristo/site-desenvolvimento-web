import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';
import logo from '../../assets/logo-cruzeiro.png';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
       <Link to="/" className={styles.logoLink}>
  <img src={logo} alt="Cruzeiro Esporte Clube" className={styles.logoImg} />
</Link>
      </div>
      <ul className={styles.navList}>
        <li><Link to="/" className={styles.navLink}>Home</Link></li>
        <li><Link to="/Historia" className={styles.navLink}>História</Link></li>
        <li><Link to="/Jogadores" className={styles.navLink}>Jogadores</Link></li>
        <li><Link to="/Noticias" className={styles.navLink}>Notícias</Link></li>
        <li><Link to="/Comissao" className={styles.navLink}>Comissão Técnica</Link></li>
        <li><Link to="/Titulos" className={styles.navLink}>Títulos</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;