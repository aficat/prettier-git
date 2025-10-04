# GitHub README Generator

A web application that helps users create beautiful, customized GitHub profile READMEs with live preview and one-click download.

## Overview

This tool allows users to generate professional GitHub profile READMEs without any coding knowledge. Users simply fill out a form with their information, select their tech stack, choose a theme, and get a complete README.md file they can use on their GitHub profile.

## Features

- **Interactive Form**: Easy-to-use multi-section form for all profile details
- **Tech Stack Selector**: Visual selection of technologies with search functionality
- **Theme Picker**: Choose from 8 popular GitHub stats themes (Tokyo Night, Dracula, Radical, etc.)
- **Live Preview**: Real-time preview of the generated README with actual GitHub stats cards
- **Project Showcase**: Add and customize featured projects
- **Social Links**: Connect LinkedIn, Twitter, Portfolio, Behance, and Dribbble
- **Copy & Download**: One-click copy to clipboard or download as README.md file
- **Dark Mode**: Beautiful dark-themed interface matching developer preferences

## Tech Stack

### Frontend
- React + TypeScript
- Tailwind CSS
- Shadcn UI components
- Wouter (routing)
- Lucide React (icons)

### Backend
- Express.js
- Node.js

### Build Tools
- Vite
- ESBuild

## Project Structure

```
├── client/               # Frontend React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── lib/         # Utility functions
│   │   └── App.tsx      # Main app component
├── server/              # Backend Express server
├── shared/              # Shared types and schemas
└── dist/                # Production build output
```

## Development

The project uses in-memory storage (no database required) for the README generator functionality. All generation happens on the client side with no data persistence needed.

## Recent Changes

- Initial implementation of GitHub README Generator
- Created interactive form components with live preview
- Implemented tech stack selector with categories
- Added theme selector with visual previews
- Built README generation engine with markdown templates
- Added copy-to-clipboard and download functionality
