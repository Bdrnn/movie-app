import styles from './MovieDetail.module.css'

export default function MovieDetail({ movie, closeModal }) {
    return (
        <div className={styles.container}>
            <button onClick={closeModal} className={styles.back}>Back</button>
            <img src={movie.poster} alt={movie.title} />
            <div className={styles.details}>

                <p>{movie.title}</p>
                <div className={styles.meta}>
                    <span>{movie.year}</span>
                    <span className={styles.rating}>★ {movie.imdbRating}</span>
                    <span>{movie.runtime}</span>
                </div>
                <p className={styles.plot}>{movie.plot}</p>
                <p><strong>Genre:</strong> {movie.genre}</p>
                <p><strong>Awards:</strong> {movie.awards}</p>
            </div>
        </div>



        // <div className={styles.container}>
        //     <img src={movie.poster} className={styles.poster} />
        //     <div className={styles.info}>
        //         <button onClick={closeModal} className={styles.back}>Back</button>
        //         <h1>{movie.title}</h1>
        //         <div className={styles.meta}>
        //             <span>{movie.year}</span>
        //             <span className={styles.rating}>★ {movie.imdbRating}</span>
        //             <span>{movie.runtime}</span>
        //         </div>
        //         {movie.plot && <p className={styles.plot}>{movie.plot}</p>}
        //         <p><strong>Genre:</strong> {movie.genre}</p>
        //         <p><strong>Awards:</strong> {movie.awards}</p>
        //     </div>
        // </div>

    )
}