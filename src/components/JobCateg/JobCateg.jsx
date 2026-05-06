import styles from '../JobCateg/JobCateg.module.css';
function Jobcateg(){
    const categories =[{
        icon:" fa-solid fa-bullhorn",title:"Marketing", jobs: "10k+ Jobs"},
        {
        icon:" fa-solid fa-headphones",title:"Accounting/finance", jobs: "10k+ Jobs"},
        {
        icon:" fa-solid fa-user",title:"Humanresourse", jobs: "10k+ Jobs"},
        {
        icon:" fa-solid fa-lock",title:"Security", jobs: "10k+ Jobs"},
        {
        icon:" fa-solid fa-computer",title:"mANGMENT", jobs: "10k+ Jobs"},
        {
        icon:" fa-solid fa-note",title:"Contentcreater", jobs: "10k+ Jobs"},
    
];
    return(
        <>
        <div className={styles.address}>
        <h2>Popular Job Categories </h2>
       <p>Know your worth and find the job that qualify your life</p>
</div>
<div className={styles.categories}>
                {categories.map((item, index) => (
                    <div className={styles.category} key={index}>
                        <i className={item.icon}></i>
                        <div>
                            <h3>{item.title}</h3>
                            <p>{item.jobs}</p>
                        </div>
                    </div>
                ))}
            </div>

            <button className={styles.allBtn}>All Categories</button>


        </>
    )
   
}
 export default Jobcateg ;