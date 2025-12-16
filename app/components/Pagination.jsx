import Link from "next/link";
import styles from "./Pagination.module.css"

export default function Pageination({ currentPage, totalPage, q, category }) {
    const VISIBLE_PAGES = 3;
    let pages = [];

    if (totalPage <= VISIBLE_PAGES) {
        pages = Array.from({ length: totalPage }, (_, i) => i + 1)
    } else {
        let start = currentPage - 1
        if (start < 1) start = 1;
        if (start + VISIBLE_PAGES - 1 > totalPage) {
            start = totalPage - VISIBLE_PAGES + 1;
        }

        pages = Array.from({ length: VISIBLE_PAGES }, (_, i) => start + i).filter(p => p <= totalPage);

    }


    const lastVisiblePage = pages[pages.length - 1];

    return (
        <div className={styles.wrapper}>
            {pages.map(p => (
                <Link key={p}
                    href={`/?q=${q}&category=${category}&page=${p}`}
                    className={`${styles.page} ${p === currentPage ? styles.active : ""}`}
                >{p}</Link>
            ))}

            {lastVisiblePage < totalPage && (
                <>
                    <span>. . .</span>
                    <Link href={`/?q=${q}&page=${totalPage}`}>
                        {totalPage}
                    </Link>
                </>
            )}
        </div>
    )
}