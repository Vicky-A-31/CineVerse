import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useMovies } from '../contexts/MovieContext'
import LoadingSpinner from '../components/LoadingSpinner'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Upload, 
  Film, 
  Users, 
  BarChart3,
  Settings,
  Save,
  X
} from 'lucide-react'

function Admin() {
  const [activeTab, setActiveTab] = useState('movies')
  const [showAddMovie, setShowAddMovie] = useState(false)
  const [editingMovie, setEditingMovie] = useState(null)
  const [movieForm, setMovieForm] = useState({
    title: '',
    description: '',
    genre: [],
    releaseYear: new Date().getFullYear(),
    duration: 120,
    rating: 0,
    thumbnail: '',
    poster: '',
    videoUrl: '',
    ageRating: 'PG-13',
    isFeatured: false,
    isTrending: false
  })

  const { user, isAuthenticated } = useAuth()
  const { movies, loading, getMovies } = useMovies()

  useEffect(() => {
    if (isAuthenticated) {
      getMovies()
    }
  }, [isAuthenticated])

  // Check if user is admin (you can implement proper admin check)
  const isAdmin = user?.email === 'admin@moviestream.com' || user?.role === 'admin'

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-gray-400">Please log in to access the admin panel</p>
        </div>
      </div>
    )
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-gray-400">You don't have admin privileges</p>
        </div>
      </div>
    )
  }

  const handleAddMovie = () => {
    setMovieForm({
      title: '',
      description: '',
      genre: [],
      releaseYear: new Date().getFullYear(),
      duration: 120,
      rating: 0,
      thumbnail: '',
      poster: '',
      videoUrl: '',
      ageRating: 'PG-13',
      isFeatured: false,
      isTrending: false
    })
    setEditingMovie(null)
    setShowAddMovie(true)
  }

  const handleEditMovie = (movie) => {
    setMovieForm({
      title: movie.title,
      description: movie.description,
      genre: movie.genre,
      releaseYear: movie.releaseYear,
      duration: movie.duration,
      rating: movie.rating,
      thumbnail: movie.thumbnail,
      poster: movie.poster,
      videoUrl: movie.videoUrl,
      ageRating: movie.ageRating,
      isFeatured: movie.isFeatured,
      isTrending: movie.isTrending
    })
    setEditingMovie(movie)
    setShowAddMovie(true)
  }

  const handleSaveMovie = () => {
    // Implement save logic here
    console.log('Saving movie:', movieForm)
    setShowAddMovie(false)
    setEditingMovie(null)
  }

  const handleDeleteMovie = (movieId) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      // Implement delete logic here
      console.log('Deleting movie:', movieId)
    }
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setMovieForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleGenreChange = (e) => {
    const { value, checked } = e.target
    setMovieForm(prev => ({
      ...prev,
      genre: checked 
        ? [...prev.genre, value]
        : prev.genre.filter(g => g !== value)
    }))
  }

  const genres = ['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Romance', 'Thriller', 'Adventure', 'Animation', 'Documentary']

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
            <p className="text-gray-400">Manage your streaming platform</p>
          </div>
          <button
            onClick={handleAddMovie}
            className="btn btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Movie</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-dark-700 mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'movies', label: 'Movies', icon: Film },
              { id: 'users', label: 'Users', icon: Users },
              { id: 'analytics', label: 'Analytics', icon: BarChart3 },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors duration-200 ${
                  activeTab === id
                    ? 'border-primary-500 text-primary-400'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'movies' && (
          <div>
            <div className="bg-dark-800 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-dark-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Movie
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Genre
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Year
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Rating
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-700">
                    {loading ? (
                      <tr>
                        <td colSpan="6" className="px-6 py-12 text-center">
                          <LoadingSpinner text="Loading movies..." />
                        </td>
                      </tr>
                    ) : movies.length > 0 ? (
                      movies.map((movie) => (
                        <tr key={movie._id} className="hover:bg-dark-700/50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <img
                                className="h-12 w-8 object-cover rounded"
                                src={movie.thumbnail}
                                alt={movie.title}
                              />
                              <div className="ml-4">
                                <div className="text-sm font-medium text-white">
                                  {movie.title}
                                </div>
                                <div className="text-sm text-gray-400">
                                  {movie.duration} min
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-wrap gap-1">
                              {movie.genre.slice(0, 2).map((genre, index) => (
                                <span
                                  key={index}
                                  className="px-2 py-1 bg-primary-600 text-white text-xs rounded"
                                >
                                  {genre}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                            {movie.releaseYear}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                            {movie.rating || movie.imdbRating || 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex space-x-1">
                              {movie.isFeatured && (
                                <span className="px-2 py-1 bg-yellow-600 text-white text-xs rounded">
                                  Featured
                                </span>
                              )}
                              {movie.isTrending && (
                                <span className="px-2 py-1 bg-green-600 text-white text-xs rounded">
                                  Trending
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEditMovie(movie)}
                                className="text-primary-400 hover:text-primary-300"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteMovie(movie._id)}
                                className="text-red-400 hover:text-red-300"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="px-6 py-12 text-center text-gray-400">
                          No movies found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs content */}
        {activeTab === 'users' && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">User Management</h3>
            <p className="text-gray-500">User management features coming soon</p>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">Analytics</h3>
            <p className="text-gray-500">Analytics dashboard coming soon</p>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="text-center py-12">
            <Settings className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">Settings</h3>
            <p className="text-gray-500">Platform settings coming soon</p>
          </div>
        )}
      </div>

      {/* Add/Edit Movie Modal */}
      {showAddMovie && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-dark-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">
                  {editingMovie ? 'Edit Movie' : 'Add New Movie'}
                </h2>
                <button
                  onClick={() => setShowAddMovie(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={movieForm.title}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="Movie title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Release Year
                    </label>
                    <input
                      type="number"
                      name="releaseYear"
                      value={movieForm.releaseYear}
                      onChange={handleInputChange}
                      className="input"
                      min="1900"
                      max="2030"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={movieForm.description}
                    onChange={handleInputChange}
                    className="input"
                    rows="3"
                    placeholder="Movie description"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Duration (minutes)
                    </label>
                    <input
                      type="number"
                      name="duration"
                      value={movieForm.duration}
                      onChange={handleInputChange}
                      className="input"
                      min="1"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Rating
                    </label>
                    <input
                      type="number"
                      name="rating"
                      value={movieForm.rating}
                      onChange={handleInputChange}
                      className="input"
                      min="0"
                      max="10"
                      step="0.1"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Genres
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {genres.map((genre) => (
                      <label key={genre} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          value={genre}
                          checked={movieForm.genre.includes(genre)}
                          onChange={handleGenreChange}
                          className="rounded border-gray-600 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-sm text-gray-300">{genre}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Thumbnail URL
                    </label>
                    <input
                      type="url"
                      name="thumbnail"
                      value={movieForm.thumbnail}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="https://example.com/thumbnail.jpg"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Poster URL
                    </label>
                    <input
                      type="url"
                      name="poster"
                      value={movieForm.poster}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="https://example.com/poster.jpg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Video URL
                  </label>
                  <input
                    type="url"
                    name="videoUrl"
                    value={movieForm.videoUrl}
                    onChange={handleInputChange}
                    className="input"
                    placeholder="https://example.com/video.mp4"
                  />
                </div>

                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="isFeatured"
                      checked={movieForm.isFeatured}
                      onChange={handleInputChange}
                      className="rounded border-gray-600 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-300">Featured</span>
                  </label>

                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="isTrending"
                      checked={movieForm.isTrending}
                      onChange={handleInputChange}
                      className="rounded border-gray-600 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-300">Trending</span>
                  </label>
                </div>

                <div className="flex justify-end space-x-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddMovie(false)}
                    className="btn btn-outline"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveMovie}
                    className="btn btn-primary flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingMovie ? 'Update' : 'Add'} Movie</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
      </div>
      )}
    </div>
  )
}

export default Admin