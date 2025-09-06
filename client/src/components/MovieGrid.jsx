import { Link } from 'react-router-dom'
import { Play, Heart, Star, Clock } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useMovies } from '../contexts/MovieContext'

function MovieGrid({ movies, title, showLoadMore = false, onLoadMore }) {
  const { isAuthenticated } = useAuth()
  const { toggleFavorite, favorites } = useMovies()

  const handleToggleFavorite = (e, movie) => {
    e.preventDefault()
    e.stopPropagation()
    if (isAuthenticated) {
      toggleFavorite(movie)
    }
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 text-lg">No movies found</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {title && (
        <h2 className="text-2xl font-bold text-white">{title}</h2>
      )}
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {movies.map((movie) => {
          const isFavorite = favorites.some(fav => fav._id === movie._id)
          
          return (
            <Link
              key={movie._id}
              to={`/movie/${movie._id}`}
              className="movie-card group"
            >
              <div className="relative aspect-[2/3] overflow-hidden rounded-lg">
                <img
                  src={movie.thumbnail || movie.poster}
                  alt={movie.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="movie-card-overlay">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 transform scale-0 group-hover:scale-100 transition-transform duration-300">
                      <Play className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Favorite Button */}
                {isAuthenticated && (
                  <button
                    onClick={(e) => handleToggleFavorite(e, movie)}
                    className="absolute top-2 right-2 p-2 bg-black/50 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70"
                  >
                    <Heart 
                      className={`w-4 h-4 ${
                        isFavorite 
                          ? 'text-red-500 fill-current' 
                          : 'text-white'
                      }`} 
                    />
                  </button>
                )}

                {/* Rating Badge */}
                <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm rounded px-2 py-1 flex items-center space-x-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                  <span className="text-white text-xs font-semibold">
                    {movie.rating || movie.imdbRating || 'N/A'}
                  </span>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm rounded px-2 py-1 flex items-center space-x-1">
                  <Clock className="w-3 h-3 text-white" />
                  <span className="text-white text-xs">
                    {Math.floor(movie.duration / 60)}h {movie.duration % 60}m
                  </span>
                </div>
              </div>

              {/* Movie Info */}
              <div className="mt-3 space-y-1">
                <h3 className="text-white font-semibold text-sm line-clamp-2 group-hover:text-primary-400 transition-colors duration-200">
                  {movie.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{movie.releaseYear}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span>{movie.rating || movie.imdbRating || 'N/A'}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {movie.genre.slice(0, 2).map((genre, index) => (
                    <span
                      key={index}
                      className="text-xs bg-dark-700 text-gray-300 px-2 py-1 rounded"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Load More Button */}
      {showLoadMore && onLoadMore && (
        <div className="text-center mt-8">
          <button
            onClick={onLoadMore}
            className="btn btn-outline btn-lg"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  )
}

export default MovieGrid
