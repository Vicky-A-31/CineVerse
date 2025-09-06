const ffmpeg = require('fluent-ffmpeg')
const path = require('path')
const fs = require('fs')
const { promisify } = require('util')

const writeFile = promisify(fs.writeFile)
const mkdir = promisify(fs.mkdir)

class VideoProcessingService {
  constructor() {
    this.uploadPath = process.env.UPLOAD_PATH || './uploads'
    this.streamPath = process.env.STREAM_PATH || './streams'
    this.ffmpegPath = process.env.FFMPEG_PATH || 'ffmpeg'
    
    // Set ffmpeg path
    ffmpeg.setFfmpegPath(this.ffmpegPath)
    
    // Ensure directories exist
    this.ensureDirectories()
  }

  async ensureDirectories() {
    const dirs = [
      this.uploadPath,
      this.streamPath,
      path.join(this.streamPath, 'hls'),
      path.join(this.streamPath, 'dash')
    ]
    
    for (const dir of dirs) {
      if (!fs.existsSync(dir)) {
        await mkdir(dir, { recursive: true })
      }
    }
  }

  async processVideoForStreaming(inputPath, outputName) {
    try {
      const hlsOutputDir = path.join(this.streamPath, 'hls', outputName)
      const dashOutputDir = path.join(this.streamPath, 'dash', outputName)
      
      // Ensure output directories exist
      await mkdir(hlsOutputDir, { recursive: true })
      await mkdir(dashOutputDir, { recursive: true })

      // Process HLS
      const hlsResult = await this.generateHLS(inputPath, hlsOutputDir, outputName)
      
      // Process DASH
      const dashResult = await this.generateDASH(inputPath, dashOutputDir, outputName)

      return {
        hls: hlsResult,
        dash: dashResult,
        success: true
      }
    } catch (error) {
      console.error('Video processing error:', error)
      throw error
    }
  }

  async generateHLS(inputPath, outputDir, outputName) {
    return new Promise((resolve, reject) => {
      const playlistPath = path.join(outputDir, 'playlist.m3u8')
      
      ffmpeg(inputPath)
        .outputOptions([
          '-c:v libx264',
          '-c:a aac',
          '-hls_time 10',
          '-hls_list_size 0',
          '-hls_segment_filename', path.join(outputDir, 'segment_%03d.ts'),
          '-f hls'
        ])
        .output(playlistPath)
        .on('start', (commandLine) => {
          console.log('HLS processing started:', commandLine)
        })
        .on('progress', (progress) => {
          console.log(`HLS processing: ${progress.percent}% done`)
        })
        .on('end', () => {
          console.log('HLS processing finished')
          resolve({
            playlistUrl: `/streams/hls/${outputName}/playlist.m3u8`,
            outputDir
          })
        })
        .on('error', (err) => {
          console.error('HLS processing error:', err)
          reject(err)
        })
        .run()
    })
  }

  async generateDASH(inputPath, outputDir, outputName) {
    return new Promise((resolve, reject) => {
      const manifestPath = path.join(outputDir, 'manifest.mpd')
      
      ffmpeg(inputPath)
        .outputOptions([
          '-c:v libx264',
          '-c:a aac',
          '-b:v 1000k',
          '-b:a 128k',
          '-f dash',
          '-seg_duration 10',
          '-frag_duration 10',
          '-streaming 1',
          '-use_template 1',
          '-use_timeline 1'
        ])
        .output(manifestPath)
        .on('start', (commandLine) => {
          console.log('DASH processing started:', commandLine)
        })
        .on('progress', (progress) => {
          console.log(`DASH processing: ${progress.percent}% done`)
        })
        .on('end', () => {
          console.log('DASH processing finished')
          resolve({
            manifestUrl: `/streams/dash/${outputName}/manifest.mpd`,
            outputDir
          })
        })
        .on('error', (err) => {
          console.error('DASH processing error:', err)
          reject(err)
        })
        .run()
    })
  }

  async generateThumbnail(inputPath, outputPath, timeOffset = '00:00:10') {
    return new Promise((resolve, reject) => {
      ffmpeg(inputPath)
        .screenshots({
          timestamps: [timeOffset],
          filename: path.basename(outputPath),
          folder: path.dirname(outputPath),
          size: '320x180'
        })
        .on('end', () => {
          console.log('Thumbnail generated')
          resolve(outputPath)
        })
        .on('error', (err) => {
          console.error('Thumbnail generation error:', err)
          reject(err)
        })
    })
  }

  async getVideoInfo(inputPath) {
    return new Promise((resolve, reject) => {
      ffmpeg.ffprobe(inputPath, (err, metadata) => {
        if (err) {
          reject(err)
        } else {
          const videoStream = metadata.streams.find(s => s.codec_type === 'video')
          const audioStream = metadata.streams.find(s => s.codec_type === 'audio')
          
          resolve({
            duration: metadata.format.duration,
            size: metadata.format.size,
            bitrate: metadata.format.bit_rate,
            video: videoStream ? {
              codec: videoStream.codec_name,
              width: videoStream.width,
              height: videoStream.height,
              fps: eval(videoStream.r_frame_rate)
            } : null,
            audio: audioStream ? {
              codec: audioStream.codec_name,
              channels: audioStream.channels,
              sampleRate: audioStream.sample_rate
            } : null
          })
        }
      })
    })
  }

  async cleanupOldFiles(daysOld = 7) {
    try {
      const cutoffTime = Date.now() - (daysOld * 24 * 60 * 60 * 1000)
      
      const cleanupDir = async (dir) => {
        const files = await fs.promises.readdir(dir, { withFileTypes: true })
        
        for (const file of files) {
          const filePath = path.join(dir, file.name)
          const stats = await fs.promises.stat(filePath)
          
          if (stats.isDirectory()) {
            await cleanupDir(filePath)
            // Remove empty directory
            try {
              await fs.promises.rmdir(filePath)
            } catch (err) {
              // Directory not empty, ignore
            }
          } else if (stats.mtime.getTime() < cutoffTime) {
            await fs.promises.unlink(filePath)
            console.log(`Deleted old file: ${filePath}`)
          }
        }
      }
      
      await cleanupDir(this.streamPath)
      console.log('Cleanup completed')
    } catch (error) {
      console.error('Cleanup error:', error)
    }
  }
}

module.exports = new VideoProcessingService()
