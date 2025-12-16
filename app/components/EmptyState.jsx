import styles from './EmptyState.module.css'

export default function EmptyState({ query }) {
    return (
        <div style={wrapperStyle}>
            <h3 className={styles.h3}>No movies found</h3>
            {query && (
                <p className={styles.p}>
                    No results for "<strong>{query}</strong>"
                </p>
            )}
        </div>
    )
}

const wrapperStyle = {
    textAlign: "center",
    padding: "40px 0",
    color: "#666"
};
