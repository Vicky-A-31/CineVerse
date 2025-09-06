import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useMovies } from '../contexts/MovieContext'
import MovieGrid from '../components/MovieGrid'
import LoadingSpinner from '../components/LoadingSpinner'
import { Filter, SortAsc, SortDesc } from 'lucide-react'

function Browse() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState({
    genre: searchParams.get('genre') || 'all',
    year: searchParams.get('year') || '',
    rating: searchParams.get('rating') || '',
    sort: searchParams.get('sort') || 'createdAt',
    order: searchParams.get('order') || 'desc'
  })
  const [showFilters, setShowFilters] = useState(false)

  const { 
    movies, 
    categories, 
    loading, 
    getMoviesByCategory,
    getMovies 
  } = useMovies()

  useEffect(() => {
    loadMovies()
  }, [filters])

  const loadMovies = async () => {
    if (filters.genre === 'all') {
      await getMovies({
        year: filters.year,
        rating: filters.rating,
        sort: filters.sort,
        order: filters.order
      })
    } else {
      await getMoviesByCategory(filters.genre)
    }
  }

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    
    // Update URL params
    const params = new URLSearchParams()
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v && v !== 'all') {
        params.set(k, v)
      }
    })
    setSearchParams(params)
  }

  const handleSort = (sortField) => {
    const newOrder = filters.sort === sortField && filters.order === 'desc' ? 'asc' : 'desc'
    handleFilterChange('sort', sortField)
    handleFilterChange('order', newOrder)
  }

  const clearFilters = () => {
    setFilters({
      genre: 'all',
      year: '',
      rating: '',
      sort: 'createdAt',
      order: 'desc'
    })
    setSearchParams({})
  }

  const years = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i)

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Browse Movies</h1>
            <p className="text-gray-400">Discover your next favorite movie</p>
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn btn-outline mt-4 sm:mt-0 flex items-center space-x-2"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="bg-dark-800 rounded-lg p-6 mb-8 border border-dark-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Genre Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Genre
                </label>
                <select
                  value={filters.genre}
                  onChange={(e) => handleFilterChange('genre', e.target.value)}
                  className="input"
                >
                  <option value="all">All Genres</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Year Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Year
                </label>
                <select
                  value={filters.year}
                  onChange={(e) => handleFilterChange('year', e.target.value)}
                  className="input"
                >
                  <option value="">All Years</option>
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Min Rating
                </label>
                <select
                  value={filters.rating}
                  onChange={(e) => handleFilterChange('rating', e.target.value)}
                  className="input"
                >
                  <option value="">Any Rating</option>
                  <option value="7">7+ Stars</option>
                  <option value="8">8+ Stars</option>
                  <option value="9">9+ Stars</option>
                </select>
              </div>

              {/* Sort Options */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Sort By
                </label>
                <div className="flex space-x-2">
                  <select
                    value={filters.sort}
                    onChange={(e) => handleFilterChange('sort', e.target.value)}
                    className="input flex-1"
                  >
                    <option value="createdAt">Release Date</option>
                    <option value="title">Title</option>
                    <option value="rating">Rating</option>
                    <option value="views">Popularity</option>
                  </select>
                  <button
                    onClick={() => handleSort(filters.sort)}
                    className="btn btn-outline px-3"
                  >
                    {filters.order === 'desc' ? (
                      <SortDesc className="w-4 h-4" />
                    ) : (
                      <SortAsc className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Clear Filters */}
            <div className="mt-4 flex justify-end">
              <button
                onClick={clearFilters}
                className="btn btn-ghost text-sm"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        )}

        {/* Results */}
        {loading ? (
          <LoadingSpinner text="Loading movies..." />
        ) : (
          <MovieGrid 
            movies={movies} 
            title={`${movies.length} movies found`}
          />
        )}
      </div>
    </div>
  )
}

export default Browse
