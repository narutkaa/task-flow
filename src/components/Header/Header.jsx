import styles from './Header.module.css'

function Header() {
    return (
        <div className={styles.container}>
            <a className={styles.logo}>
                <p className={styles.logo_label}>Task Flow</p>
            </a>
            <button className={styles.exit_btn}>Exit</button>
        </div>
    )
}

export default Header;
