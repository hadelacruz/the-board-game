<p align="center">
  <a href="https://www.typescriptlang.org/" target="_blank" rel="noreferrer">
    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" alt="typescript" width="40" height="40"/>
  </a>
  <a href="https://nextjs.org/" target="_blank" rel="noreferrer">
    <img src="https://www.vectorlogo.zone/logos/nextjs/nextjs-icon.svg" alt="nextjs" width="40" height="40"/>
  </a>
  <a href="https://reactjs.org/" target="_blank" rel="noreferrer">
    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original-wordmark.svg" alt="react" width="40" height="40"/>
  </a>  
  <a href="https://tailwindcss.com/" target="_blank" rel="noreferrer">
    <img src="https://cdn.creazilla.com/icons/3254431/tailwindcss-icon-icon-lg.png" alt="tailwind" width="52" height="35"/>
  </a>
  <a href="https://ui.shadcn.com/" target="_blank" rel="noreferrer">
    <img src="https://ui.shadcn.com/apple-touch-icon.png" alt="shadcn/ui" width="40" height="40"/>
  </a>
  <a href="https://storybook.js.org/" target="_blank" rel="noreferrer">
    <img src="https://cms.digitalpolygon.com/sites/default/files/2022-07/storybook-logo.png" alt="storybook" width="40" height="40"/>
  </a>
  <a href="https://www.npmjs.com/" target="_blank" rel="noreferrer">
    <img src="https://www.vectorlogo.zone/logos/npmjs/npmjs-ar21.svg" alt="npm" width="60" height="40"/>
  </a>
</p>

# Boardy - Board Game Rental Platform

> Discover, rent, and play the best board games with friends and family.

🌐 **[Live Demo](https://boardy-lovat.vercel.app/en)**

## Table of Contents

- [Features](#features)
- [Getting Started](#getting-started)
  - [Development Environment](#development-environment)
  - [Component Documentation](#component-documentation)
- [Architecture and Patterns](#architecture-and-patterns)

## Features

- 🎲 **Game Catalogue** - Browse through an extensive collection of board games
- 🔍 **Advanced Filters** - Filter by theme, price range, and rating
- ⭐ **Rating System** - View game ratings and reviews
- 🌐 **Multi-language Support** - Available in English and Spanish
- 🎨 **Dark/Light Theme** - Toggle between dark and light modes
- 📱 **Responsive Design** - Fully optimized for mobile, tablet, and desktop
- 🎠 **Sponsors Carousel** - Infinite scrolling carousel for sponsors

## Getting Started

Follow these instructions to set up and run the Boardy application:

### Development Environment

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.


### Component Documentation

To explore our component library and documentation:

```bash
npm run storybook
```

> [!NOTE]
> Storybook provides an isolated environment to develop and test UI components.

## Architecture and Patterns

- **Atomic Design Pattern**

  - Organizes UI components into Atoms, Molecules, Organisms, and Templates
  - Promotes reusability, consistency, and maintainability
  - Clear component hierarchy for scalable development

- **Component Structure**
  ```
  components/
  ├── atoms/          # Basic building blocks (buttons, inputs, etc.)
  ├── molecules/      # Simple component groups (cards, forms, etc.)
  ├── organisms/      # Complex components (headers, sections, etc.)
  ├── templates/      # Page-level templates
  └── shadcn/ui/      # shadcn/ui components
  ```




