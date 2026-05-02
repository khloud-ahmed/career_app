import styles from "./Hero.module.css";
import HeroImg from "../assets/card.png";

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1>The <span className={styles.green}>#1</span> Job Board for
        Hiring or Find your next 
        job in <span className={styles.green}>Egypt</span></h1>

        <p>Each month, more than 3 million job seekers turn to website in 
        their search for work, making over 140,000 applications every  
        single day</p>
      </div>
      <div className={styles.image}>
        <img src={HeroImg} alt="Hero" />
      </div>
    </section>
  )
}
<div className={styles.cards}>
    <div className="card1">

    </div>
</div>

export default Hero