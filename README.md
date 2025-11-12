# Weather App

A modern, responsive weather application built with Next.js that allows users to track weather conditions in their favorite cities worldwide.

## Features

-  **Real-time Weather Data**: View current weather conditions using OpenWeatherMap API
-  **City Management**: Add, remove, and manage multiple cities
-  **Smart Search**: Autocomplete search functionality for easy city discovery
-  **Hourly Forecast**: Interactive temperature graph showing hourly forecasts for the current day
-  **Persistent Storage**: Cities are saved to localStorage and restored on page reload
-  **Manual Refresh**: Update weather data for individual cities on demand
-  **Responsive Design**: Fully mobile-responsive with a clean, minimalist UI
-  **Accessibility**: ARIA labels and keyboard navigation support
-  **Comprehensive Testing**: Full test coverage for critical paths

## Tech Stack

### Core
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety

### State Management
- **Redux Toolkit** - State management
- **RTK Query** - Data fetching and caching

### Styling
- **SCSS Modules** - Component-scoped styling
- **CSS Grid/Flexbox** - Responsive layouts

### Data Visualization
- **Recharts** - Temperature graphs

### Testing
- **Jest** - Testing framework
- **React Testing Library** - Component testing
- **@testing-library/user-event** - User interaction testing

### Additional Libraries
- **react-hot-toast** - Toast notifications
- **classnames** - Conditional CSS classes

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenWeatherMap API key (get one at [https://openweathermap.org/api](https://openweathermap.org/api))

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```bash
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

