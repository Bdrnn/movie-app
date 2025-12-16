"use client"
import styles from './error.module.css'
export default function Error({ error, reset }) {
    return (
        <div className={styles.center}>
            <div className={styles.wrapper}>

                <p>{error.message}</p>

                <button className={styles.button} onClick={() => reset()}>Try again</button>
            </div>
        </div>
    )
}