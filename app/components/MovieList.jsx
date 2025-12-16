"use client"

import styles from './MovieList.module.css'
import { useRouter, useSearchParams } from 'next/navigation'

export default function MovieList({ movies }) {
    const router = useRouter();
    const searchParams = useSearchParams();

    function openModal(id) {
        const params = new URLSearchParams(searchParams.toString());
        params.set("movie", id);
        router.push(`/?${params.toString()}`, { scroll: false });
    }

    return (
        <div>
            <div className={styles.container}>
                {movies.map(movie => (
                    <div
                        key={movie.id}
                        className={styles.card}
                        onClick={() => openModal(movie.id)}
                    >
                        <img src={movie.poster} className={styles.poster} />

                        <div className={styles.info}>
                            <p className={styles.title}>{movie.title}</p>
                            <p className={styles.year}>{movie.year}</p>
                        </div>
                    </div>
                )
                )}
            </div>

        </div>
    )
}