"use client"

import { useState } from 'react'
import styles from './Search.module.css'
import { useRouter } from 'next/navigation';

export default function Search() {
    const [value, setValue] = useState('');
    const router = useRouter();

    function handleSearch(e) {
        const text = e.target.value;
        setValue(text)

        router.push(`/?q=${text}`)
    }
    return (
        <div className={styles.wrapper}>
            <input type="text"
                className={styles.search}
                value={value}
                onChange={handleSearch}
                placeholder='Search ...'
            />
        </div>
    )
}