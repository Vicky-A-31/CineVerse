#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

console.log("🎬 MovieStream Setup Script");
console.log("============================\n");

// Check if Node.js version is compatible
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split(".")[0]);

if (majorVersion < 16) {
  console.error("❌ Node.js version 16 or higher is required");
  console.error(`   Current version: ${nodeVersion}`);
  process.exit(1);
}

console.log("✅ Node.js version check passed");

// Create .env files if they don't exist
const serverEnvPath = path.join(__dirname, "server", ".env");
const clientEnvPath = path.join(__dirname, "client", ".env");

if (!fs.existsSync(serverEnvPath)) {
  const serverEnvContent = `NODE_ENV=development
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
`;
  fs.writeFileSync(serverEnvPath, serverEnvContent);
  console.log("✅ Created server/.env file");
} else {
  console.log("✅ Server .env file already exists");
}

if (!fs.existsSync(clientEnvPath)) {
  const clientEnvContent = `VITE_API_URL=http://localhost:5000/api
`;
  fs.writeFileSync(clientEnvPath, clientEnvContent);
  console.log("✅ Created client/.env file");
} else {
  console.log("✅ Client .env file already exists");
}

// Install dependencies
console.log("\n📦 Installing dependencies...");

try {
  console.log("   Installing root dependencies...");
  execSync("npm install", { stdio: "inherit" });

  console.log("   Installing server dependencies...");
  execSync("npm install", {
    cwd: path.join(__dirname, "server"),
    stdio: "inherit",
  });

  console.log("   Installing client dependencies...");
  execSync("npm install", {
    cwd: path.join(__dirname, "client"),
    stdio: "inherit",
  });

  console.log("✅ All dependencies installed successfully");
} catch (error) {
  console.error("❌ Error installing dependencies:", error.message);
  process.exit(1);
}

// Create necessary directories
const directories = [
  "server/uploads",
  "server/uploads/images",
  "server/streams",
  "server/streams/hls",
  "server/streams/dash",
];

directories.forEach((dir) => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

console.log("\n🎉 Setup completed successfully!");
console.log("\n📋 Next steps:");
console.log("1. Make sure MongoDB is running on your system");
console.log("2. Update the .env files with your configuration");
console.log('3. Run "npm run dev" to start the development servers');
console.log("4. Visit http://localhost:3000 to see the application");
console.log("\n📚 For more information, check the README.md file");
