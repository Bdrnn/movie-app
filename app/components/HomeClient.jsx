"use client"

import { useTransition } from "react"

export default function HomeClient({ movies,
    categories,
    q,
    category,
    page,
    totalPage
}) {
    const [isPending, startTransition] = useTransition();

    return (
        <div>
            {children}
        </div>
    )
}