import styles from './SideBar.module.css'
import CategoryFilter from './CategoryFilter'

export default function SideBar({ movies }) {
    const allGenre = movies.flatMap(movie =>
        movie.genre
            ? movie.genre.split(",").map(g => g.trim())
            : []
    )

    const uniqueGenre = Array.from(new Set(allGenre));

    const categories = ['All', ...uniqueGenre];

    console.log(categories)

    return (
        <div className={styles.sidebar}>
            <h1>SideBar</h1>
            <CategoryFilter category={categories} />
        </div>
    )
}