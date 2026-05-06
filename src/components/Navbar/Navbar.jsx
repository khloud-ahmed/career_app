import Logo from "../../assets/Button container.png";
import styles from "../Navbar/Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <img src={Logo} alt="Careers Logo" />
        <span>Careers</span>
      </div>
      <ul className={styles.links}>
        <li className={styles.active}>Home</li>
        <li>Find Jobs</li>
        <li>About Us</li>
        <li>Contact</li>
      </ul>
      <div className={styles.buttons}>
        <button className={styles.register}>Register</button>
        <button className={styles.signup}>Sign Up</button>
      </div>
    </nav>
  )
}

export default Navbar