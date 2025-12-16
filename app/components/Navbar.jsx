import styles from './Navbar.module.css'
import CategoryFilter from './CategoryFilter'

export default function SideBar({ movies }) {
    const allGenre = movies.flatMap(movie =>
        movie.genre
            ? movie.genre.split(",").map(g => g.trim())
            : []
    )

    const uniqueGenre = Array.from(new Set(allGenre));

    const categories = ['All', ...uniqueGenre];



    return (
        <div className={styles.navbar}>

            <CategoryFilter category={categories} />
        </div>
    )
}