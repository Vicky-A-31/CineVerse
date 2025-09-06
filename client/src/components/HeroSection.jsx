import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Play, Info, Star, Clock, Calendar, X } from 'lucide-react'

function HeroSection({ movies }) {
  const [currentMovieIndex, setCurrentMovieIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    if (movies.length === 0) return

    const interval = setInterval(() => {
      setCurrentMovieIndex((prev) => (prev + 1) % movies.length)
    }, 8000) // Change movie every 8 seconds

    return () => clearInterval(interval)
  }, [movies])

  if (movies.length === 0) {
    return (
      <div className="relative h-[70vh] bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Welcome to <span className="gradient-text">MovieStream</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Your ultimate destination for streaming movies and TV shows
          </p>
          <Link
            to="/browse"
            className="btn btn-primary btn-lg"
          >
            Start Watching
          </Link>
        </div>
      </div>
    )
  }

  const currentMovie = movies[currentMovieIndex]

  return (
    <div className="relative h-[70vh] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${currentMovie.poster})`
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {currentMovie.title}
            </h1>
            
            <div className="flex items-center space-x-6 mb-6 text-gray-300">
              <div className="flex items-center space-x-1">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="font-semibold">{currentMovie.rating || currentMovie.imdbRating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-5 h-5" />
                <span>{currentMovie.releaseYear}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-5 h-5" />
                <span>{Math.floor(currentMovie.duration / 60)}h {currentMovie.duration % 60}m</span>
              </div>
            </div>

            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              {currentMovie.description.length > 200 
                ? `${currentMovie.description.substring(0, 200)}...` 
                : currentMovie.description
              }
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to={`/movie/${currentMovie._id}`}
                className="btn btn-primary btn-lg flex items-center justify-center space-x-2"
              >
                <Play className="w-5 h-5" />
                <span>Watch Now</span>
              </Link>
              <Link
                to={`/movie/${currentMovie._id}`}
                className="btn btn-outline btn-lg flex items-center justify-center space-x-2"
              >
                <Info className="w-5 h-5" />
                <span>More Info</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Movie Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex space-x-2">
          {movies.slice(0, 5).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentMovieIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentMovieIndex 
                  ? 'bg-white scale-125' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Video Player Overlay (if playing) */}
      {isPlaying && (
        <div className="absolute inset-0 z-20 bg-black flex items-center justify-center">
          <div className="w-full h-full max-w-6xl">
            <video
              src={currentMovie.videoUrl}
              controls
              autoPlay
              className="w-full h-full object-contain"
              onEnded={() => setIsPlaying(false)}
            />
          </div>
          <button
            onClick={() => setIsPlaying(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors duration-200"
          >
            <X className="w-8 h-8" />
          </button>
        </div>
      )}
    </div>
  )
}

export default HeroSection
