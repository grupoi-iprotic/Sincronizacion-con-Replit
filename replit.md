# Replit Project Documentation

## Project Overview

**Name**: Sincronización con Replit  
**Type**: Web Application  
**Purpose**: Educational project for learning cloud programming environments  
**Language**: Spanish (ES)  
**Created**: November 20, 2025

## Project Architecture

### Frontend
- Simple static web application
- Single page with interactive counter
- Modern gradient design with responsive layout
- Files: `index.html`, `style.css`, `script.js`

### Backend
- Node.js HTTP server (native `http` module)
- Serves static files on port 5000
- Host: 0.0.0.0 (for Replit compatibility)
- Cache control headers configured for development

### Project Structure
```
.
├── index.html          # Main HTML page
├── style.css           # Application styles
├── script.js           # Frontend JavaScript logic
├── server.js           # Node.js web server
├── .replit             # Replit configuration
├── .gitignore          # Git ignore rules
├── README.md           # Project documentation (ES)
└── replit.md           # This file
```

## Configuration

### Workflows
- **Web Server**: Runs `node server.js` on port 5000
  - Output type: webview
  - Status: Running

### Dependencies
- Node.js 20 (installed via programming_language_install_tool)
- No external npm packages required (uses Node.js native modules)

### Environment
- Nix channel: stable-25_05
- Agent mode: Expert mode enabled

## Recent Changes

**November 20, 2025** - Initial Setup
- Created basic web application structure
- Implemented Node.js static file server
- Configured workflow for port 5000
- Set up cache control headers for Replit proxy compatibility
- Added Spanish language interface
- Created interactive counter feature

## Deployment Configuration

Deployment settings configured for static web hosting:
- Deployment type: Autoscale (suitable for static/simple web apps)
- Port: 5000
- Host: 0.0.0.0

## Notes

- This is a converted GitHub import that was initially empty
- Created a complete starter project for cloud programming practice
- All files use Spanish language for educational consistency
- Server includes cache control headers to work properly with Replit's iframe proxy
