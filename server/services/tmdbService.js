const axios = require('axios')

const TMDB_BASE_URL = process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3'
const TMDB_API_KEY = process.env.TMDB_API_KEY

class TMDBService {
  constructor() {
    this.api = axios.create({
      baseURL: TMDB_BASE_URL,
      params: {
        api_key: TMDB_API_KEY,
        language: 'en-US'
      }
    })
  }

  async searchMovies(query, page = 1) {
    try {
      const response = await this.api.get('/search/movie', {
        params: { query, page }
      })
      return response.data
    } catch (error) {
      console.error('TMDB search error:', error)
      throw error
    }
  }

  async getMovieDetails(movieId) {
    try {
      const response = await this.api.get(`/movie/${movieId}`)
      return response.data
    } catch (error) {
      console.error('TMDB movie details error:', error)
      throw error
    }
  }

  async getPopularMovies(page = 1) {
    try {
      const response = await this.api.get('/movie/popular', {
        params: { page }
      })
      return response.data
    } catch (error) {
      console.error('TMDB popular movies error:', error)
      throw error
    }
  }

  async getTopRatedMovies(page = 1) {
    try {
      const response = await this.api.get('/movie/top_rated', {
        params: { page }
      })
      return response.data
    } catch (error) {
      console.error('TMDB top rated movies error:', error)
      throw error
    }
  }

  async getNowPlayingMovies(page = 1) {
    try {
      const response = await this.api.get('/movie/now_playing', {
        params: { page }
      })
      return response.data
    } catch (error) {
      console.error('TMDB now playing movies error:', error)
      throw error
    }
  }

  async getMovieGenres() {
    try {
      const response = await this.api.get('/genre/movie/list')
      return response.data
    } catch (error) {
      console.error('TMDB genres error:', error)
      throw error
    }
  }

  async getMovieCredits(movieId) {
    try {
      const response = await this.api.get(`/movie/${movieId}/credits`)
      return response.data
    } catch (error) {
      console.error('TMDB credits error:', error)
      throw error
    }
  }

  async getMovieVideos(movieId) {
    try {
      const response = await this.api.get(`/movie/${movieId}/videos`)
      return response.data
    } catch (error) {
      console.error('TMDB videos error:', error)
      throw error
    }
  }

  // Convert TMDB movie data to our format
  convertToOurFormat(tmdbMovie) {
    return {
      title: tmdbMovie.title,
      description: tmdbMovie.overview,
      genre: tmdbMovie.genres?.map(g => g.name) || [],
      releaseYear: new Date(tmdbMovie.release_date).getFullYear(),
      duration: tmdbMovie.runtime || 120,
      rating: tmdbMovie.vote_average || 0,
      imdbRating: tmdbMovie.vote_average || 0,
      thumbnail: `https://image.tmdb.org/t/p/w500${tmdbMovie.poster_path}`,
      poster: `https://image.tmdb.org/t/p/w500${tmdbMovie.poster_path}`,
      backdrop: `https://image.tmdb.org/t/p/w1280${tmdbMovie.backdrop_path}`,
      tmdbId: tmdbMovie.id,
      isFeatured: tmdbMovie.vote_average > 7.5,
      isTrending: tmdbMovie.popularity > 50,
      views: Math.floor(tmdbMovie.popularity * 1000),
      likes: Math.floor(tmdbMovie.vote_count / 10)
    }
  }

  // Sync movies from TMDB to our database
  async syncMoviesToDatabase(Movie, count = 20) {
    try {
      const popularMovies = await this.getPopularMovies(1)
      const movies = popularMovies.results.slice(0, count)
      
      const syncedMovies = []
      
      for (const tmdbMovie of movies) {
        try {
          // Get detailed movie info
          const details = await this.getMovieDetails(tmdbMovie.id)
          const credits = await this.getMovieCredits(tmdbMovie.id)
          
          const movieData = this.convertToOurFormat(details)
          
          // Add cast information
          movieData.cast = credits.cast?.slice(0, 10).map(actor => ({
            name: actor.name,
            character: actor.character,
            image: actor.profile_path ? `https://image.tmdb.org/t/p/w200${actor.profile_path}` : null
          })) || []
          
          // Add director information
          movieData.director = credits.crew
            ?.filter(person => person.job === 'Director')
            .map(person => person.name) || []
          
          // Add writer information
          movieData.writer = credits.crew
            ?.filter(person => person.job === 'Writer' || person.job === 'Screenplay')
            .map(person => person.name) || []
          
          // Check if movie already exists
          const existingMovie = await Movie.findOne({ tmdbId: tmdbMovie.id })
          
          if (!existingMovie) {
            const movie = new Movie(movieData)
            await movie.save()
            syncedMovies.push(movie)
            console.log(`Synced movie: ${movie.title}`)
          } else {
            console.log(`Movie already exists: ${details.title}`)
          }
        } catch (error) {
          console.error(`Error syncing movie ${tmdbMovie.id}:`, error.message)
        }
      }
      
      return syncedMovies
    } catch (error) {
      console.error('Error syncing movies:', error)
      throw error
    }
  }
}

module.exports = new TMDBService()
