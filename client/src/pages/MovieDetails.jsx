import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useMovies } from '../contexts/MovieContext'
import { useAuth } from '../contexts/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'
import MovieGrid from '../components/MovieGrid'
import { 
  Play, 
  Heart, 
  Star, 
  Clock, 
  Calendar, 
  Users, 
  Award,
  ArrowLeft,
  Share2,
  Download,
  Plus,
  X
} from 'lucide-react'

function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  const { 
    currentMovie, 
    loading, 
    getMovieById, 
    addToWatchHistory,
    toggleFavorite,
    favorites,
    movies
  } = useMovies()

  const { isAuthenticated } = useAuth()

  useEffect(() => {
    if (id) {
      getMovieById(id)
    }
  }, [id])

  const handlePlay = () => {
    if (isAuthenticated) {
      addToWatchHistory(currentMovie)
    }
    setIsPlaying(true)
  }

  const handleToggleFavorite = () => {
    if (isAuthenticated) {
      toggleFavorite(currentMovie)
    }
  }

  const isFavorite = favorites.some(fav => fav._id === currentMovie?._id)

  if (loading) {
    return <LoadingSpinner text="Loading movie details..." />
  }

  if (!currentMovie) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Movie not found</h1>
          <button
            onClick={() => navigate('/')}
            className="btn btn-primary"
          >
            Go Home
          </button>
        </div>
      </div>
    )
  }

  const relatedMovies = movies
    .filter(movie => 
      movie._id !== currentMovie._id && 
      movie.genre.some(genre => currentMovie.genre.includes(genre))
    )
    .slice(0, 6)

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Backdrop */}
      <div className="relative h-[60vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url(${currentMovie.poster})`
          }}
        />
        
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 z-10 btn btn-ghost flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        {/* Movie Info Overlay */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                {currentMovie.title}
              </h1>
              
              <div className="flex flex-wrap items-center space-x-6 mb-6 text-gray-300">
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
                <div className="flex items-center space-x-1">
                  <Users className="w-5 h-5" />
                  <span>{currentMovie.views.toLocaleString()} views</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {currentMovie.genre.map((genre, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-600 text-white rounded-full text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handlePlay}
                  className="btn btn-primary btn-lg flex items-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Play Now</span>
                </button>
                
                {isAuthenticated && (
                  <button
                    onClick={handleToggleFavorite}
                    className={`btn btn-outline btn-lg flex items-center space-x-2 ${
                      isFavorite ? 'text-red-500 border-red-500' : ''
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                    <span>{isFavorite ? 'Favorited' : 'Add to Favorites'}</span>
                  </button>
                )}

                <button className="btn btn-ghost btn-lg flex items-center space-x-2">
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Movie Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="border-b border-dark-700 mb-6">
              <nav className="flex space-x-8">
                {['overview', 'cast', 'reviews'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm capitalize transition-colors duration-200 ${
                      activeTab === tab
                        ? 'border-primary-500 text-primary-400'
                        : 'border-transparent text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-3">Overview</h3>
                  <p className="text-gray-300 leading-relaxed">{currentMovie.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Director:</span>
                        <span className="text-white">{currentMovie.director?.join(', ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Writer:</span>
                        <span className="text-white">{currentMovie.writer?.join(', ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Country:</span>
                        <span className="text-white">{currentMovie.country?.join(', ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Age Rating:</span>
                        <span className="text-white">{currentMovie.ageRating}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Statistics</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Views:</span>
                        <span className="text-white">{currentMovie.views.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Likes:</span>
                        <span className="text-white">{currentMovie.likes.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Rating:</span>
                        <span className="text-white">{currentMovie.rating || currentMovie.imdbRating}/10</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'cast' && (
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">Cast & Crew</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {currentMovie.cast?.map((person, index) => (
                    <div key={index} className="text-center">
                      <div className="w-20 h-20 bg-dark-700 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <Users className="w-8 h-8 text-gray-400" />
                      </div>
                      <h4 className="text-white font-medium text-sm">{person.name}</h4>
                      <p className="text-gray-400 text-xs">{person.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">Reviews</h3>
                <div className="text-center py-8">
                  <Award className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">No reviews available yet</p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Movie Poster */}
            <div className="bg-dark-800 rounded-lg overflow-hidden">
              <img
                src={currentMovie.poster}
                alt={currentMovie.title}
                className="w-full h-auto"
              />
            </div>

            {/* Quick Actions */}
            <div className="bg-dark-800 rounded-lg p-4">
              <h4 className="text-white font-semibold mb-4">Quick Actions</h4>
              <div className="space-y-2">
                <button className="w-full btn btn-outline flex items-center justify-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
                <button className="w-full btn btn-outline flex items-center justify-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Add to List</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Movies */}
        {relatedMovies.length > 0 && (
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-white mb-6">More Like This</h3>
            <MovieGrid movies={relatedMovies} />
          </div>
        )}
      </div>

      {/* Video Player Modal */}
      {isPlaying && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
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

export default MovieDetails
