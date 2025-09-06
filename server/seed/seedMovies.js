const mongoose = require('mongoose')
const Movie = require('../models/Movie')
require('dotenv').config()

const sampleMovies = [
  {
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    genre: ["Action", "Crime", "Drama"],
    releaseYear: 2008,
    duration: 152,
    rating: 9.0,
    imdbRating: 9.0,
    thumbnail: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    quality: ["720p", "1080p"],
    language: ["en"],
    cast: [
      { name: "Christian Bale", character: "Bruce Wayne / Batman" },
      { name: "Heath Ledger", character: "Joker" },
      { name: "Aaron Eckhart", character: "Harvey Dent" }
    ],
    director: ["Christopher Nolan"],
    writer: ["Jonathan Nolan", "Christopher Nolan"],
    country: ["USA", "UK"],
    ageRating: "PG-13",
    isFeatured: true,
    isTrending: true,
    views: 1500000,
    likes: 45000
  },
  {
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    genre: ["Action", "Sci-Fi", "Thriller"],
    releaseYear: 2010,
    duration: 148,
    rating: 8.8,
    imdbRating: 8.8,
    thumbnail: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    quality: ["720p", "1080p", "4k"],
    language: ["en"],
    cast: [
      { name: "Leonardo DiCaprio", character: "Cobb" },
      { name: "Marion Cotillard", character: "Mal" },
      { name: "Tom Hardy", character: "Eames" }
    ],
    director: ["Christopher Nolan"],
    writer: ["Christopher Nolan"],
    country: ["USA", "UK"],
    ageRating: "PG-13",
    isFeatured: true,
    isTrending: true,
    views: 1200000,
    likes: 38000
  },
  {
    title: "Pulp Fiction",
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    genre: ["Crime", "Drama"],
    releaseYear: 1994,
    duration: 154,
    rating: 8.9,
    imdbRating: 8.9,
    thumbnail: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    quality: ["720p", "1080p"],
    language: ["en"],
    cast: [
      { name: "John Travolta", character: "Vincent Vega" },
      { name: "Samuel L. Jackson", character: "Jules Winnfield" },
      { name: "Uma Thurman", character: "Mia Wallace" }
    ],
    director: ["Quentin Tarantino"],
    writer: ["Quentin Tarantino", "Roger Avary"],
    country: ["USA"],
    ageRating: "R",
    isFeatured: true,
    views: 800000,
    likes: 25000
  },
  {
    title: "The Shawshank Redemption",
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    genre: ["Drama"],
    releaseYear: 1994,
    duration: 142,
    rating: 9.3,
    imdbRating: 9.3,
    thumbnail: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    quality: ["720p", "1080p"],
    language: ["en"],
    cast: [
      { name: "Tim Robbins", character: "Andy Dufresne" },
      { name: "Morgan Freeman", character: "Ellis Boyd 'Red' Redding" },
      { name: "Bob Gunton", character: "Warden Norton" }
    ],
    director: ["Frank Darabont"],
    writer: ["Stephen King", "Frank Darabont"],
    country: ["USA"],
    ageRating: "R",
    isFeatured: true,
    views: 2000000,
    likes: 60000
  },
  {
    title: "The Godfather",
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    genre: ["Crime", "Drama"],
    releaseYear: 1972,
    duration: 175,
    rating: 9.2,
    imdbRating: 9.2,
    thumbnail: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    quality: ["720p", "1080p"],
    language: ["en"],
    cast: [
      { name: "Marlon Brando", character: "Don Vito Corleone" },
      { name: "Al Pacino", character: "Michael Corleone" },
      { name: "James Caan", character: "Sonny Corleone" }
    ],
    director: ["Francis Ford Coppola"],
    writer: ["Mario Puzo", "Francis Ford Coppola"],
    country: ["USA"],
    ageRating: "R",
    isFeatured: true,
    views: 1500000,
    likes: 45000
  },
  {
    title: "Forrest Gump",
    description: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
    genre: ["Drama", "Romance"],
    releaseYear: 1994,
    duration: 142,
    rating: 8.8,
    imdbRating: 8.8,
    thumbnail: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxW9KthIeLRv.jpg",
    poster: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxW9KthIeLRv.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    quality: ["720p", "1080p"],
    language: ["en"],
    cast: [
      { name: "Tom Hanks", character: "Forrest Gump" },
      { name: "Robin Wright", character: "Jenny Curran" },
      { name: "Gary Sinise", character: "Lieutenant Dan Taylor" }
    ],
    director: ["Robert Zemeckis"],
    writer: ["Winston Groom", "Eric Roth"],
    country: ["USA"],
    ageRating: "PG-13",
    isFeatured: true,
    views: 1000000,
    likes: 30000
  },
  {
    title: "The Matrix",
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    genre: ["Action", "Sci-Fi"],
    releaseYear: 1999,
    duration: 136,
    rating: 8.7,
    imdbRating: 8.7,
    thumbnail: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    quality: ["720p", "1080p", "4k"],
    language: ["en"],
    cast: [
      { name: "Keanu Reeves", character: "Neo" },
      { name: "Laurence Fishburne", character: "Morpheus" },
      { name: "Carrie-Anne Moss", character: "Trinity" }
    ],
    director: ["Lana Wachowski", "Lilly Wachowski"],
    writer: ["Lana Wachowski", "Lilly Wachowski"],
    country: ["USA", "Australia"],
    ageRating: "R",
    isTrending: true,
    views: 900000,
    likes: 28000
  },
  {
    title: "Goodfellas",
    description: "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito.",
    genre: ["Biography", "Crime", "Drama"],
    releaseYear: 1990,
    duration: 146,
    rating: 8.7,
    imdbRating: 8.7,
    thumbnail: "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
    poster: "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    quality: ["720p", "1080p"],
    language: ["en"],
    cast: [
      { name: "Robert De Niro", character: "James Conway" },
      { name: "Ray Liotta", character: "Henry Hill" },
      { name: "Joe Pesci", character: "Tommy DeVito" }
    ],
    director: ["Martin Scorsese"],
    writer: ["Nicholas Pileggi", "Martin Scorsese"],
    country: ["USA"],
    ageRating: "R",
    views: 700000,
    likes: 22000
  }
]

const seedMovies = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/moviestreaming')
    
    // Clear existing movies
    await Movie.deleteMany({})
    
    // Insert sample movies
    await Movie.insertMany(sampleMovies)
    
    console.log('✅ Sample movies seeded successfully!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding movies:', error)
    process.exit(1)
  }
}

// Run if called directly
if (require.main === module) {
  seedMovies()
}

module.exports = seedMovies
