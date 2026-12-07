
import { Link } from "react-router-dom";
import { FaLinkedin } from "react-icons/fa";
import styles from "./Navbar.module.css";

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <h2>
        <Link to="/" className={styles.logo}>
          ChrisDev CAD
        </Link>
      </h2>

      <div className={styles.links}>
        <Link to="/">Home</Link>
        <a href="/#projects">Projects</a>
        <Link to="/about">About</Link>

        <a
          href="https://www.linkedin.com/in/christian-okafor-6176ab228/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.linkedin}
          aria-label="LinkedIn profile"
        >
          <FaLinkedin />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
