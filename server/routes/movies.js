const express = require('express')
const axios = require('axios')
const Movie = require('../models/Movie')
const User = require('../models/User')
const { auth, optionalAuth } = require('../middleware/auth')

const router = express.Router()

// Get all movies with pagination and filtering
router.get('/', optionalAuth, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      genre,
      year,
      rating,
      sort = 'createdAt',
      order = 'desc',
      search
    } = req.query

    const query = { status: 'active' }

    // Apply filters
    if (genre && genre !== 'all') {
      query.genre = { $in: [genre] }
    }

    if (year) {
      query.releaseYear = parseInt(year)
    }

    if (rating) {
      query.rating = { $gte: parseFloat(rating) }
    }

    if (search) {
      query.$text = { $search: search }
    }

    const sortOrder = order === 'desc' ? -1 : 1
    const sortObj = { [sort]: sortOrder }

    const movies = await Movie.find(query)
      .sort(sortObj)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('cast.name', 'name character image')
      .lean()

    const total = await Movie.countDocuments(query)

    res.json({
      movies,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    })
  } catch (error) {
    console.error('Get movies error:', error)
    res.status(500).json({ message: 'Failed to fetch movies' })
  }
})

// Get featured movies
router.get('/featured', optionalAuth, async (req, res) => {
  try {
    const movies = await Movie.find({ 
      status: 'active', 
      isFeatured: true 
    })
    .sort({ createdAt: -1 })
    .limit(10)
    .lean()

    res.json(movies)
  } catch (error) {
    console.error('Get featured movies error:', error)
    res.status(500).json({ message: 'Failed to fetch featured movies' })
  }
})

// Get trending movies
router.get('/trending', optionalAuth, async (req, res) => {
  try {
    const movies = await Movie.find({ 
      status: 'active', 
      isTrending: true 
    })
    .sort({ views: -1, createdAt: -1 })
    .limit(10)
    .lean()

    res.json(movies)
  } catch (error) {
    console.error('Get trending movies error:', error)
    res.status(500).json({ message: 'Failed to fetch trending movies' })
  }
})

// Get new releases
router.get('/new', optionalAuth, async (req, res) => {
  try {
    const movies = await Movie.find({ 
      status: 'active', 
      isNew: true 
    })
    .sort({ createdAt: -1 })
    .limit(10)
    .lean()

    res.json(movies)
  } catch (error) {
    console.error('Get new movies error:', error)
    res.status(500).json({ message: 'Failed to fetch new movies' })
  }
})

// Get movie by ID
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id)
      .populate('cast.name', 'name character image')
      .lean()

    if (!movie || movie.status !== 'active') {
      return res.status(404).json({ message: 'Movie not found' })
    }

    // Increment view count
    await Movie.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } })

    res.json(movie)
  } catch (error) {
    console.error('Get movie error:', error)
    res.status(500).json({ message: 'Failed to fetch movie' })
  }
})

// Get movies by category
router.get('/category/:category', optionalAuth, async (req, res) => {
  try {
    const { category } = req.params
    const { page = 1, limit = 20 } = req.query

    const query = { 
      status: 'active',
      genre: { $in: [category] }
    }

    const movies = await Movie.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean()

    const total = await Movie.countDocuments(query)

    res.json({
      movies,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    })
  } catch (error) {
    console.error('Get movies by category error:', error)
    res.status(500).json({ message: 'Failed to fetch movies by category' })
  }
})

// Search movies
router.get('/search', optionalAuth, async (req, res) => {
  try {
    const { q: query, page = 1, limit = 20 } = req.query

    if (!query) {
      return res.json({ movies: [], pagination: { current: 1, pages: 0, total: 0 } })
    }

    const searchQuery = {
      status: 'active',
      $text: { $search: query }
    }

    const movies = await Movie.find(searchQuery)
      .sort({ score: { $meta: 'textScore' } })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean()

    const total = await Movie.countDocuments(searchQuery)

    res.json({
      movies,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    })
  } catch (error) {
    console.error('Search movies error:', error)
    res.status(500).json({ message: 'Search failed' })
  }
})

// Get categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Movie.distinct('genre', { status: 'active' })
    res.json(categories.sort())
  } catch (error) {
    console.error('Get categories error:', error)
    res.status(500).json({ message: 'Failed to fetch categories' })
  }
})

// Get stream URL
router.get('/:id/stream', optionalAuth, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id)
    
    if (!movie || movie.status !== 'active') {
      return res.status(404).json({ message: 'Movie not found' })
    }

    // Return streaming URLs based on user preferences
    const streamData = {
      videoUrl: movie.videoUrl,
      hlsUrl: movie.hlsUrl,
      dashUrl: movie.dashUrl,
      quality: movie.quality,
      subtitles: movie.subtitles
    }

    res.json(streamData)
  } catch (error) {
    console.error('Get stream URL error:', error)
    res.status(500).json({ message: 'Failed to get stream URL' })
  }
})

// Watch history routes (authenticated)
router.get('/watch-history', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('watchHistory.movieId')
      .select('watchHistory')

    res.json(user.watchHistory)
  } catch (error) {
    console.error('Get watch history error:', error)
    res.status(500).json({ message: 'Failed to fetch watch history' })
  }
})

router.post('/watch-history', auth, async (req, res) => {
  try {
    const { movieId } = req.body

    if (!movieId) {
      return res.status(400).json({ message: 'Movie ID is required' })
    }

    const movie = await Movie.findById(movieId)
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' })
    }

    const user = await User.findById(req.user._id)
    
    // Remove existing entry if it exists
    user.watchHistory = user.watchHistory.filter(
      item => item.movieId.toString() !== movieId
    )

    // Add new entry at the beginning
    user.watchHistory.unshift({
      movieId,
      watchedAt: new Date(),
      progress: 0
    })

    // Keep only last 50 items
    if (user.watchHistory.length > 50) {
      user.watchHistory = user.watchHistory.slice(0, 50)
    }

    await user.save()

    res.json({ message: 'Added to watch history' })
  } catch (error) {
    console.error('Add to watch history error:', error)
    res.status(500).json({ message: 'Failed to add to watch history' })
  }
})

// Favorites routes (authenticated)
router.get('/favorites', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('favorites')
      .select('favorites')

    res.json(user.favorites)
  } catch (error) {
    console.error('Get favorites error:', error)
    res.status(500).json({ message: 'Failed to fetch favorites' })
  }
})

router.post('/favorites', auth, async (req, res) => {
  try {
    const { movieId } = req.body

    if (!movieId) {
      return res.status(400).json({ message: 'Movie ID is required' })
    }

    const movie = await Movie.findById(movieId)
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' })
    }

    const user = await User.findById(req.user._id)
    const isFavorite = user.favorites.includes(movieId)

    if (isFavorite) {
      user.favorites = user.favorites.filter(id => id.toString() !== movieId)
      await user.save()
      res.json({ message: 'Removed from favorites', isFavorite: false })
    } else {
      user.favorites.push(movieId)
      await user.save()
      res.json({ message: 'Added to favorites', isFavorite: true })
    }
  } catch (error) {
    console.error('Toggle favorite error:', error)
    res.status(500).json({ message: 'Failed to toggle favorite' })
  }
})

module.exports = router
