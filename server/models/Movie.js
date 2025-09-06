const mongoose = require('mongoose')

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  genre: [{
    type: String,
    required: true
  }],
  releaseYear: {
    type: Number,
    required: true
  },
  duration: {
    type: Number, // in minutes
    required: true
  },
  rating: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  imdbRating: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  thumbnail: {
    type: String,
    required: true
  },
  poster: {
    type: String,
    required: true
  },
  trailer: {
    type: String,
    default: null
  },
  videoUrl: {
    type: String,
    required: true
  },
  hlsUrl: {
    type: String,
    default: null
  },
  dashUrl: {
    type: String,
    default: null
  },
  quality: [{
    type: String,
    enum: ['720p', '1080p', '4k'],
    default: ['720p', '1080p']
  }],
  language: [{
    type: String,
    default: ['en']
  }],
  subtitles: [{
    language: String,
    url: String
  }],
  cast: [{
    name: String,
    character: String,
    image: String
  }],
  director: [{
    type: String
  }],
  writer: [{
    type: String
  }],
  country: [{
    type: String
  }],
  ageRating: {
    type: String,
    enum: ['G', 'PG', 'PG-13', 'R', 'NC-17'],
    default: 'PG-13'
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isTrending: {
    type: Boolean,
    default: false
  },
  isNew: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  dislikes: {
    type: Number,
    default: 0
  },
  tmdbId: {
    type: Number,
    unique: true,
    sparse: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'processing'],
    default: 'active'
  }
}, {
  timestamps: true
})

// Indexes for better performance
movieSchema.index({ title: 'text', description: 'text' })
movieSchema.index({ genre: 1 })
movieSchema.index({ releaseYear: -1 })
movieSchema.index({ rating: -1 })
movieSchema.index({ isFeatured: 1 })
movieSchema.index({ isTrending: 1 })
movieSchema.index({ createdAt: -1 })

// Virtual for formatted duration
movieSchema.virtual('formattedDuration').get(function() {
  const hours = Math.floor(this.duration / 60)
  const minutes = this.duration % 60
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`
})

// Virtual for average rating
movieSchema.virtual('averageRating').get(function() {
  return this.rating > 0 ? this.rating : this.imdbRating
})

module.exports = mongoose.model('Movie', movieSchema)
