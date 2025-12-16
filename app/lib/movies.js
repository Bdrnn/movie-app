export async function getMovie() {
    const res = await fetch('https://fooapi.com/api/movies');
    const result = await res.json();
    const movies = result.data;
    if (!res.ok) {
        throw new Error("Failed to load movies!")
    }
    return {
        movies
    };
} 