import { useEffect } from 'react'
import { useMovies } from '../contexts/MovieContext'
import HeroSection from '../components/HeroSection'
import MovieGrid from '../components/MovieGrid'
import LoadingSpinner from '../components/LoadingSpinner'

function Home() {
  const { featuredMovies, loading, loadInitialData } = useMovies()

  useEffect(() => {
    if (featuredMovies.length === 0) {
      loadInitialData()
    }
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection movies={featuredMovies} />
      
      {/* Featured Movies */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">Featured Movies</h2>
          <MovieGrid movies={featuredMovies} />
        </div>
      </section>

      {/* Trending Movies */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">Trending Now</h2>
          <MovieGrid movies={featuredMovies.slice(0, 6)} />
        </div>
      </section>

      {/* New Releases */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">New Releases</h2>
          <MovieGrid movies={featuredMovies.slice(2, 8)} />
        </div>
      </section>
    </div>
  )
}

export default Home
