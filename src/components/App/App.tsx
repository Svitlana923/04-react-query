
import { Toaster } from 'react-hot-toast'
import toast from 'react-hot-toast' 
import SearchBar from '../SearchBar/SearchBar'
import './App.module.css'
import { useState } from 'react'
import MovieGrid from '../MovieGrid/MovieGrid'
import type { Movie } from '../../types/movie'
import { fetchMovies } from '../../services/movieService'
import MovieModal from '../MovieModal/MovieModal'
import Loader from '../Loader/Loader'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import { useQuery } from '@tanstack/react-query';
import ReactPaginate from 'react-paginate';



function App() {
  const [query, setQuery] = useState<string>('');

  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const openModal = (movie: Movie) => {
    setSelectedMovie(movie);
  }

  const closeModal = () => {
    setSelectedMovie(null);
  }

  const { data: movies = [], isLoading, isError } = useQuery({
    queryKey: ['movies', query],
    queryFn: () => fetchMovies(query, 1),
    enabled: query.length > 0,
  });

  const handleSearch = (topic: string) => {
    setQuery(topic)
  }

    return (
      <>
        <SearchBar onSubmit={handleSearch} />
        {isLoading && <Loader />}
        {isError && <ErrorMessage />}
        {!isLoading && !isError && movies.length > 0 && <MovieGrid movies={movies} onSelect={openModal} />}
      
        {movies.length === 0 && query && !isLoading && !isError && (
          toast.error("No movies found for your request.")
        )}
        <Toaster position="top-center" reverseOrder={false} />
        {selectedMovie && (
          <MovieModal onClose={closeModal} movie={selectedMovie} />
        )}
      </>
    )
  }

export default App