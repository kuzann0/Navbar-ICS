import styles from './css/Navbar.module.css'

function Navbar() {
    return (
        <>
            <div className={styles.mainNav}>
                <div className={styles.navWrapper}>
                    <div className={styles.navList}>

                        {/* Profile Section */}

                        <div className="profileMainContainerOfAll">
                                <div className={styles.profileContainer}>
                                    <div className={styles.profileWrapper}>
                                             <img src="./src/assets/pfp.jpg" alt="Profile Image" />
                                </div>
                             </div>
                        </div>
                        

                        {/* Panel Section */}

                        <div className={styles.panelContainer}>
                            <div className={styles.panelWrapper}>
                                <div className={styles.panelContents}>
                                    <ul>
                                        <li><img src="./src/assets/admin_dashboard.svg" alt="Admin Dashboard" className={styles.imageStyle}/></li> 
                                        <li><img src="./src/assets/data_management.svg" alt="Data Management" className={styles.imageStyle}/></li>
                                        <li><img src="./src/assets/audit.png" alt="Audit Logs"className={styles.imageStyle}/></li>  
                                        <li><img src="./src/assets/history.svg" alt="History" className={styles.imageStyle}/></li>
                                        <li><img src="./src/assets/addEntry.svg" alt="Add Entry" className={styles.imageStyle} id={styles.addEntryContainer}/></li>
                                        <li><img src="./src/assets/settings.svg" alt="Settings" className={styles.imageStyle}/></li>
                                    </ul>
                                </div>
                            </div>
                        </div>


                        
                    </div>
                </div>
                   {/* Collapse Button ; different container for more control*/} 
                    <div className={styles.collapseBtnContainer}>
                        <div className={styles.collapseBtnWrapper}>
                            <img src="./src/assets/collapse_btn.png" alt="Collapse Button"/>
                        </div>
                     </div>         
                    </div>   
        </>
    )

}

export default Navbar;


