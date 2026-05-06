import styles from "../Hero/Hero.module.css";
import HeroImg from "../../assets/Card.png";

function Hero() {
  return ( 
    <>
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
  

<div className={styles.cards}>
   

  <div className={styles.card}>
    <span>30K+</span>
    <h2>Job Seekers</h2>
    <p>We always provide people a complete solution upon focused of any business</p>
     </div>
    <div className={styles.card}>
    <span>10K+</span>
    <h2>Job Vacants</h2>
    <p>We always provide people a complete solution upon focused of any business</p>

    </div>
    <div className={styles.card}>
    <span>20K+</span>
    <h2>Company</h2>
    <p>We always provide people a complete solution upon focused of any business</p>
    </div>

   
</div>



</>
  )}
export default Hero