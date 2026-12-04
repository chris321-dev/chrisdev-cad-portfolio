import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <h2>ChrisDev CAD</h2>

      <div className={styles.links}>
        <Link to="/">Home</Link>
        <a href="/#projects">Projects</a>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
};

export default Navbar;
