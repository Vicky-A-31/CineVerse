import { createContext, useContext, useReducer, useEffect } from 'react'
import { movieAPI } from '../services/api'

const MovieContext = createContext()

const initialState = {
  movies: [],
  featuredMovies: [],
  categories: [],
  searchResults: [],
  currentMovie: null,
  watchHistory: [],
  favorites: [],
  loading: false,
  error: null,
  searchQuery: '',
  selectedCategory: 'all'
}

function movieReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_MOVIES':
      return { ...state, movies: action.payload, loading: false }
    case 'SET_FEATURED_MOVIES':
      return { ...state, featuredMovies: action.payload, loading: false }
    case 'SET_CATEGORIES':
      return { ...state, categories: action.payload }
    case 'SET_SEARCH_RESULTS':
      return { ...state, searchResults: action.payload, loading: false }
    case 'SET_CURRENT_MOVIE':
      return { ...state, currentMovie: action.payload, loading: false }
    case 'SET_WATCH_HISTORY':
      return { ...state, watchHistory: action.payload }
    case 'SET_FAVORITES':
      return { ...state, favorites: action.payload }
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload }
    case 'SET_SELECTED_CATEGORY':
      return { ...state, selectedCategory: action.payload }
    case 'ADD_TO_WATCH_HISTORY':
      return {
        ...state,
        watchHistory: [action.payload, ...state.watchHistory.filter(item => item.id !== action.payload.id)]
      }
    case 'TOGGLE_FAVORITE':
      const isFavorite = state.favorites.some(fav => fav.id === action.payload.id)
      return {
        ...state,
        favorites: isFavorite
          ? state.favorites.filter(fav => fav.id !== action.payload.id)
          : [...state.favorites, action.payload]
      }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    default:
      return state
  }
}

export function MovieProvider({ children }) {
  const [state, dispatch] = useReducer(movieReducer, initialState)

  useEffect(() => {
    loadInitialData()
  }, [])

  const loadInitialData = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      
      const [moviesResponse, categoriesResponse] = await Promise.all([
        movieAPI.getMovies(),
        movieAPI.getCategories()
      ])
      
      dispatch({ type: 'SET_MOVIES', payload: moviesResponse.data })
      dispatch({ type: 'SET_CATEGORIES', payload: categoriesResponse.data })
      
      // Set featured movies (first 5 movies)
      const featured = moviesResponse.data.slice(0, 5)
      dispatch({ type: 'SET_FEATURED_MOVIES', payload: featured })
      
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || 'Failed to load movies' })
    }
  }

  const searchMovies = async (query) => {
    if (!query.trim()) {
      dispatch({ type: 'SET_SEARCH_RESULTS', payload: [] })
      return
    }
    
    dispatch({ type: 'SET_LOADING', payload: true })
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query })
    
    try {
      const response = await movieAPI.searchMovies(query)
      dispatch({ type: 'SET_SEARCH_RESULTS', payload: response.data })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || 'Search failed' })
    }
  }

  const getMovieById = async (id) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const response = await movieAPI.getMovieById(id)
      dispatch({ type: 'SET_CURRENT_MOVIE', payload: response.data })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || 'Failed to load movie' })
    }
  }

  const getMoviesByCategory = async (category) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    dispatch({ type: 'SET_SELECTED_CATEGORY', payload: category })
    
    try {
      const response = await movieAPI.getMoviesByCategory(category)
      dispatch({ type: 'SET_MOVIES', payload: response.data })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || 'Failed to load movies' })
    }
  }

  const addToWatchHistory = (movie) => {
    dispatch({ type: 'ADD_TO_WATCH_HISTORY', payload: movie })
  }

  const toggleFavorite = (movie) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: movie })
  }

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const value = {
    ...state,
    searchMovies,
    getMovieById,
    getMoviesByCategory,
    addToWatchHistory,
    toggleFavorite,
    clearError
  }

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  )
}

export function useMovies() {
  const context = useContext(MovieContext)
  if (!context) {
    throw new Error('useMovies must be used within a MovieProvider')
  }
  return context
}
