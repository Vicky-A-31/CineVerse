# MovieStream - Netflix-like Streaming Platform

A full-stack movie streaming platform built with React, Node.js, and MongoDB. Features include user authentication, video streaming, content management, search functionality, and responsive design.

## 🚀 Features

- **User Authentication & Authorization** - JWT-based auth with secure login/register
- **Video Streaming** - HLS/DASH support with adaptive bitrate streaming
- **Content Management** - Movie database with categories, ratings, and metadata
- **Search & Filtering** - Advanced search with genre, year, and rating filters
- **User Profiles** - Watch history, favorites, and personalized recommendations
- **Responsive Design** - Mobile-first design that works on all devices
- **Free API Integration** - Uses free movie databases for content

## 🛠️ Tech Stack

### Frontend

- React 18 with Vite
- React Router for navigation
- Tailwind CSS for styling
- Framer Motion for animations
- React Query for data fetching
- HLS.js for video streaming

### Backend

- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- Multer for file uploads
- Axios for API calls

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git

### 1. Clone the repository

```bash
git clone <repository-url>
cd moviestreaming
```

### 2. Install dependencies

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 3. Environment Setup

Create a `.env` file in the server directory:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000

# JWT Secret (change this in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Database
MONGODB_URI=mongodb://localhost:27017/moviestreaming

# TMDB API (optional - for movie data)
TMDB_API_KEY=your-tmdb-api-key-here
TMDB_BASE_URL=https://api.themoviedb.org/3

# File upload settings
MAX_FILE_SIZE=500000000
UPLOAD_PATH=./uploads
STREAM_PATH=./streams

# Video processing
FFMPEG_PATH=ffmpeg
```

Create a `.env` file in the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Database Setup

Make sure MongoDB is running on your system, then seed the database with sample movies:

```bash
cd server
node seed/seedMovies.js
```

### 5. Start the application

```bash
# From the root directory
npm run dev
```

This will start both the server (port 5000) and client (port 3000) concurrently.

## 🎬 Usage

1. **Register/Login** - Create an account or sign in
2. **Browse Movies** - Explore the movie catalog with filters
3. **Search** - Find movies by title, genre, or actor
4. **Watch** - Stream movies with adaptive quality
5. **Manage Profile** - View watch history and favorites

## 📁 Project Structure

```
moviestreaming/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── main.jsx        # App entry point
│   └── package.json
├── server/                 # Node.js backend
│   ├── config/            # Database config
│   ├── middleware/        # Express middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── seed/              # Database seeding
│   └── index.js           # Server entry point
└── package.json           # Root package.json
```

## 🔧 API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify JWT token
- `PUT /api/auth/profile` - Update user profile

### Movies

- `GET /api/movies` - Get all movies (with pagination/filters)
- `GET /api/movies/:id` - Get movie by ID
- `GET /api/movies/search` - Search movies
- `GET /api/movies/categories` - Get movie categories
- `GET /api/movies/featured` - Get featured movies

### User Data

- `GET /api/movies/watch-history` - Get user's watch history
- `POST /api/movies/watch-history` - Add to watch history
- `GET /api/movies/favorites` - Get user's favorites
- `POST /api/movies/favorites` - Toggle favorite

## 🎥 Video Streaming

The platform supports multiple video formats:

- **HLS (.m3u8)** - For adaptive streaming
- **DASH (.mpd)** - For high-quality streaming
- **MP4** - For direct playback

Video files are served from the `/streams` directory and can be uploaded through the admin interface.

## 🎨 Customization

### Adding New Movie Categories

1. Update the genre options in the movie model
2. Add category filters in the Browse component
3. Update the navigation menu

### Styling

- Modify `client/tailwind.config.js` for theme customization
- Update `client/src/index.css` for global styles
- Component-specific styles are in individual component files

## 🚀 Deployment

### Frontend (Vercel/Netlify)

1. Build the client: `cd client && npm run build`
2. Deploy the `dist` folder to your hosting service
3. Set environment variables in your hosting dashboard

### Backend (Railway/Heroku)

1. Set up MongoDB Atlas for production database
2. Configure environment variables
3. Deploy the server directory

### Database

- Use MongoDB Atlas for production
- Set up proper indexes for performance
- Configure backup and monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for movie data
- [HLS.js](https://github.com/video-dev/hls.js/) for video streaming
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [React](https://reactjs.org/) and [Node.js](https://nodejs.org/) communities

## 📞 Support

For support, email support@moviestream.com or create an issue in the repository.

---

**Note**: This is a demo project for educational purposes. For production use, ensure proper security measures, content licensing, and scalability considerations.
