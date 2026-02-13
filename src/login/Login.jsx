import styles from "./Login.module.css";

function Login() {
    return (
        <div className={styles.container}>
            <div className={styles.left_side}>
                <h1>Task</h1>
                <h1>Flow</h1>
            </div>
            <div className={styles.right_side}>
                <div className={styles.login}>
                    <div className={styles.auth}>
                        <h1>Hello!</h1>
                        <p>Sign Up to Get Started</p>
                    </div>
                    <div className={styles.field}>
                        <label>Username</label>
                        <input type="text" />
                    </div>
                    <div className={styles.field}>
                        <label>Password</label>
                        <input type="password" />
                    </div>
                    <button className={styles.login_btn}>Log in</button>
                </div>
            </div>
        </div>
    );
}
export default Login;
