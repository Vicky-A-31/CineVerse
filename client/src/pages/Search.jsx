import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useMovies } from '../contexts/MovieContext'
import MovieGrid from '../components/MovieGrid'
import LoadingSpinner from '../components/LoadingSpinner'
import { Search as SearchIcon, X } from 'lucide-react'

function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [searchInput, setSearchInput] = useState(query)

  const { 
    searchResults, 
    searchQuery,
    loading, 
    searchMovies 
  } = useMovies()

  useEffect(() => {
    if (query) {
      searchMovies(query)
    }
  }, [query])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchInput.trim()) {
      setQuery(searchInput.trim())
      setSearchParams({ q: searchInput.trim() })
    }
  }

  const handleClearSearch = () => {
    setSearchInput('')
    setQuery('')
    setSearchParams({})
  }

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-6">Search Movies</h1>
          
          {/* Search Form */}
          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="relative">
              <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for movies, actors, directors..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="input pl-12 pr-12 text-lg py-4"
                autoFocus
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Search Results */}
        {query ? (
          loading ? (
            <LoadingSpinner text="Searching movies..." />
          ) : (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">
                  {searchResults.length > 0 
                    ? `Found ${searchResults.length} results for "${query}"`
                    : `No results found for "${query}"`
                  }
                </h2>
              </div>

              {searchResults.length > 0 ? (
                <MovieGrid movies={searchResults} />
              ) : (
                <div className="text-center py-12">
                  <SearchIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-400 mb-2">
                    No movies found
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Try searching with different keywords or check your spelling
                  </p>
                  <button
                    onClick={handleClearSearch}
                    className="btn btn-primary"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </div>
          )
        ) : (
          <div className="text-center py-12">
            <SearchIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              Start your search
            </h3>
            <p className="text-gray-500">
              Enter a movie title, actor name, or director to find what you're looking for
            </p>
          </div>
        )}

        {/* Popular Searches */}
        {!query && (
          <div className="mt-12">
            <h3 className="text-lg font-semibold text-white mb-4">Popular Searches</h3>
            <div className="flex flex-wrap gap-2">
              {['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Romance', 'Thriller', 'Adventure'].map((term) => (
                <button
                  key={term}
                  onClick={() => {
                    setSearchInput(term)
                    setQuery(term)
                    setSearchParams({ q: term })
                  }}
                  className="px-4 py-2 bg-dark-800 text-gray-300 rounded-lg hover:bg-dark-700 hover:text-white transition-colors duration-200"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Search
