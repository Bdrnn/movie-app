import { getMovie } from './lib/movies'
import MovieList from './components/MovieList'
import Search from './components/Search'
import EmptyState from './components/EmptyState'
import Pagination from './components/Pagination'
import Navbar from './components/Navbar'
import MovieModal from './components/MovieModal'

export default async function Home(props) {
  const { movies } = await getMovie();
  const searchParams = await props.searchParams;
  const q = (searchParams.q || "").toLowerCase();
  const category = searchParams.category || 'All';
  let filteredMovies = movies;
  if (q) {
    filteredMovies = filteredMovies.filter(movie => movie.title.toLowerCase().includes(q))
  }

  if (category !== "All") {
    filteredMovies = filteredMovies.filter(movie => movie.genre?.toLowerCase().includes(category.toLowerCase()));
  }
  const page = Number(searchParams.page || 1);
  const PAGE_SIZE = 12;

  const totalPage = Math.max(
    1,
    Math.ceil(filteredMovies.length / PAGE_SIZE)
  );

  const safePage = Math.min(page, totalPage);
  const start = (safePage - 1) * PAGE_SIZE;
  var paginatedMovies = filteredMovies.slice(start, start + PAGE_SIZE);

  const movieId = searchParams.movie;

  return (
    <div>
      <Navbar movies={movies} />
      <div>
        <Search />
        {filteredMovies.length === 0 ? (
          <EmptyState query={q} />
        ) : (
          <>
            <MovieList movies={paginatedMovies} />
            {movieId &&
              <MovieModal movieId={movieId} />
            }
            <Pagination currentPage={safePage} totalPage={totalPage} category={category} q={q} />
          </>
        )}

      </div>

    </div>
  );
}
