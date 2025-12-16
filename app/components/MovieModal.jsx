"use client"

import { useEffect, useState } from 'react'
import styles from './MovieModal.module.css'
import MovieDetail from './MovieDetail'
import { useRouter, useSearchParams } from 'next/navigation'


export default function MovieModal({ movieId }) {
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const searchParams = useSearchParams();
    const router = useRouter();

    useEffect(() => {
        async function fetchMovie() {
            const res = await fetch(`https://fooapi.com/api/movies/${movieId}`)
            const result = await res.json();
            const movie = result.data
            setMovie(movie);
            setLoading(false);

        }
        fetchMovie();
    }, [movieId])
    function closeModal() {
        const params = new URLSearchParams(searchParams.toString());
        params.delete('movie');
        router.push(`/?${params.toString()}`, { scroll: false });
    }
    return (
        <div className={styles.container}>
            <div className={styles.visible}></div>
            {loading ? (
                <div className={styles.wrapper}>
                    <div className={styles.spinner} />
                    <p className={styles.text}>Loading...</p>
                </div>
            ) : (
                <>
                    <div className={styles.modalOverlay} onClick={closeModal}>

                        <div className={styles.center}>

                            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>

                                <MovieDetail closeModal={closeModal} movie={movie} />
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}