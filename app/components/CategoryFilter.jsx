"use client"

import { useRouter, useSearchParams } from "next/navigation"
import styles from './CategoryFilter.module.css'
import { useTransition } from "react";

export default function CategoryFilter({ category }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    const q = searchParams.get("q") || '';
    const currentCategory = searchParams.get('category') || "All";

    function selectCat(cat) {
        startTransition(() => {
            router.push(`/?q=${q}&category=${cat}`)
        });
    }

    return (
        <div className={styles.wrapper}>

            <div className={styles.browse}>
                Browse
                <div className={styles.dropdown}>
                    {category.map(cat => (
                        <div key={cat} onClick={() => selectCat(cat)} className={`${styles.item} ${cat === currentCategory ? styles.active : ""}`}>{cat}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}