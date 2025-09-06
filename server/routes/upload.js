const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const { auth } = require('../middleware/auth')
const Movie = require('../models/Movie')

const router = express.Router()

// Ensure upload directories exist
const uploadDir = './uploads'
const streamDir = './streams'

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

if (!fs.existsSync(streamDir)) {
  fs.mkdirSync(streamDir, { recursive: true })
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let uploadPath = uploadDir
    
    if (file.fieldname === 'video') {
      uploadPath = streamDir
    } else if (file.fieldname === 'thumbnail' || file.fieldname === 'poster') {
      uploadPath = path.join(uploadDir, 'images')
    }
    
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true })
    }
    
    cb(null, uploadPath)
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
  }
})

const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'video') {
    // Video files
    if (file.mimetype.startsWith('video/')) {
      cb(null, true)
    } else {
      cb(new Error('Only video files are allowed for video uploads'), false)
    }
  } else if (file.fieldname === 'thumbnail' || file.fieldname === 'poster') {
    // Image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('Only image files are allowed for thumbnail/poster uploads'), false)
    }
  } else {
    cb(new Error('Invalid file type'), false)
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 500 * 1024 * 1024 // 500MB default
  }
})

// Upload movie video
router.post('/movie', auth, upload.single('video'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No video file uploaded' })
    }

    const videoPath = req.file.path
    const videoUrl = `/streams/${path.basename(videoPath)}`

    res.json({
      message: 'Video uploaded successfully',
      videoUrl,
      filename: req.file.filename,
      size: req.file.size
    })
  } catch (error) {
    console.error('Video upload error:', error)
    res.status(500).json({ message: 'Video upload failed' })
  }
})

// Upload thumbnail
router.post('/thumbnail', auth, upload.single('thumbnail'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No thumbnail uploaded' })
    }

    const thumbnailPath = req.file.path
    const thumbnailUrl = `/uploads/images/${path.basename(thumbnailPath)}`

    res.json({
      message: 'Thumbnail uploaded successfully',
      thumbnailUrl,
      filename: req.file.filename,
      size: req.file.size
    })
  } catch (error) {
    console.error('Thumbnail upload error:', error)
    res.status(500).json({ message: 'Thumbnail upload failed' })
  }
})

// Upload poster
router.post('/poster', auth, upload.single('poster'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No poster uploaded' })
    }

    const posterPath = req.file.path
    const posterUrl = `/uploads/images/${path.basename(posterPath)}`

    res.json({
      message: 'Poster uploaded successfully',
      posterUrl,
      filename: req.file.filename,
      size: req.file.size
    })
  } catch (error) {
    console.error('Poster upload error:', error)
    res.status(500).json({ message: 'Poster upload failed' })
  }
})

// Error handling middleware for multer
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'File too large' })
    }
  }
  
  if (error.message) {
    return res.status(400).json({ message: error.message })
  }
  
  res.status(500).json({ message: 'Upload error' })
})

module.exports = router
