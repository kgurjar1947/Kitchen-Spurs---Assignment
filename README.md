# Kitchen Spurs - Restaurant Analytics Dashboard

## Features

### Backend (Laravel/PHP)
- RESTful API endpoints for restaurants and analytics
- Search, filter, and sort functionality for restaurants
- Order analytics with date range filtering
- Efficient data handling with pagination and caching
- Database seeding with mock data

### Frontend (Next.js/React)
- Modern, responsive dashboard interface
- Restaurant list with advanced search and filtering
- Interactive charts for order trends and analytics
- Top 3 restaurants by revenue display
- Comprehensive filtering system (date, amount, hour ranges)
- Real-time data visualization with Recharts

### Analytics Features
1. **Daily Orders Count** - Track order volume per day
2. **Daily Revenue** - Monitor revenue trends over time
3. **Average Order Value** - Analyze spending patterns
4. **Peak Order Hours** - Identify busiest times per day
5. **Top Restaurants by Revenue** - Ranking with detailed metrics
6. **Orders by Cuisine** - Distribution analysis
7. **Hourly Order Distribution** - Peak time analysis

## Tech Stack

### Backend
- **Laravel 11** - PHP framework
- **MySQL** - Database 
- **Laravel Sanctum** - API authentication
- **Carbon** - Date manipulation

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **Lucide React** - Icons

## Project Structure

```
TASK 1/
├── restaurant-analytics-backend/     # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/        # API Controllers
│   │   └── Models/                  # Eloquent Models
│   ├── database/
│   │   ├── migrations/              # Database schema
│   │   └── seeders/                 # Data seeders
│   └── routes/api.php              # API routes
├── restaurant-analytics-frontend/   # Next.js Dashboard
│   ├── src/
│   │   ├── app/                    # App Router pages
│   │   ├── components/             # React components
│   │   └── lib/                    # API utilities
│   └── package.json
├── restaurants.json                # Mock restaurant data
├── orders.json                    # Mock order data
└── README.md
```

## Setup Instructions

### Prerequisites
- PHP 8.2+
- Composer
- Node.js 18+
- npm or yarn

### Backend Setup (Laravel)

1. **Navigate to the backend directory:**
   ```bash
   cd restaurant-analytics-backend
   ```

2. **Install PHP dependencies:**
   ```bash
   composer install
   ```

3. **Set up environment:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Run database migrations:**
   ```bash
   php artisan migrate
   ```

5. **Seed the database with mock data:**
   ```bash
   php artisan db:seed
   ```

6. **Start the Laravel development server:**
   ```bash
   php artisan serve
   ```
   The API will be available at `http://localhost:8000`

### Frontend Setup (Next.js)

1. **Navigate to the frontend directory:**
   ```bash
   cd restaurant-analytics-frontend
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The dashboard will be available at `http://localhost:3000`

## API Endpoints

### Restaurants
- `GET /api/restaurants` - List restaurants with filtering and pagination
- `GET /api/restaurants/{id}` - Get restaurant details
- `GET /api/restaurants-cuisines` - Get available cuisines
- `GET /api/restaurants-locations` - Get available locations

### Analytics
- `GET /api/analytics/summary` - Overall analytics summary
- `GET /api/analytics/top-restaurants` - Top 3 restaurants by revenue
- `GET /api/analytics/restaurant/{id}/trends` - Restaurant-specific trends
- `GET /api/analytics/hourly-distribution` - Hourly order distribution

### Query Parameters
- `search` - Search in name, cuisine, location
- `cuisine` - Filter by cuisine type
- `location` - Filter by location
- `min_rating` / `max_rating` - Rating range filter
- `start_date` / `end_date` - Date range filter
- `min_amount` / `max_amount` - Amount range filter
- `start_hour` / `end_hour` - Hour range filter
- `sort_by` / `sort_order` - Sorting options
- `per_page` / `page` - Pagination

## Usage

1. **Start both servers** (backend on :8000, frontend on :3000)
2. **Open the dashboard** at `http://localhost:3000`
3. **Explore the features:**
   - **Overview Tab**: View overall analytics and charts
   - **Restaurants Tab**: Browse, search, and filter restaurants
   - **Top Restaurants Tab**: See revenue leaders
   - **Click on restaurants** to view detailed trends
   - **Use date filters** in the header for time-based analysis


## Deployment

### Backend (Laravel)
- Configure production database in `.env`
- Set `APP_ENV=production`
- Run `composer install --optimize-autoloader --no-dev`
- Configure web server (Apache/Nginx)

### Frontend (Next.js)
- Update API base URL in `src/lib/api.ts`
- Run `npm run build`
- Deploy to Vercel, Netlify, or any static hosting


