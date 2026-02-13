import styles from "./Board.module.css";
import Header from "../../components/Header/Header";

function Board() {
    return (
        <div className={styles.page}>
            <Header />
            <div className={styles.board}>
                <div className={styles.column}>
                    <p>To Do</p>
                </div>

                <div className={styles.divider}></div>

                <div className={styles.column}>
                    <p>In Progres</p>
                </div>

                <div className={styles.divider}></div>

                <div className={styles.column}>
                    <p>Done</p>
                </div>
            </div>
        </div>
    );
}

export default Board;
