# 📊 Sales Data Visualizer

A modern, colorful web application for instantly visualizing sales trends from CSV data. Built with React and featuring a beautiful, flexible UI with vibrant colors and smooth animations.

## ✨ Features

- **🚀 Instant CSV Upload**: Drag & drop or click to upload sales data
- **📈 Auto-Generated Charts**: 
  - Line chart (sales over time with gradient fill)
  - Bar chart (top products with colorful bars)
  - Pie chart (revenue by region)
- **🔍 Live Filtering**: Filter by date range, region, or product with instant updates
- **💎 Beautiful KPI Cards**: Gradient cards showing total sales and revenue
- **🌓 Light/Dark Theme**: Smooth theme toggle with localStorage persistence
- **🎨 Modern Colorful Design**: Vibrant gradients, smooth animations, and polished UI
- **📱 Fully Responsive**: Optimized for mobile, tablet, and desktop

## 🎨 Design Highlights

- **Vibrant Color Palette**: Purple, pink, blue, orange, and green gradients
- **Smooth Animations**: Hover effects, transitions, and loading states
- **Modern UI Components**: Rounded corners, shadows, and glassmorphism effects
- **Flexible Layout**: CSS Grid with responsive breakpoints
- **Emoji Icons**: Fun and intuitive visual indicators

## 🛠️ Tech Stack

- **React 19** + JavaScript (no TypeScript)
- **Vite** - Lightning fast build tool
- **Recharts** - Beautiful, responsive charts
- **PapaParse** - Robust CSV parsing
- **CSS Variables** - Dynamic theming

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The app will run on **http://localhost:8000**

### Build for Production
```bash
npm run build
```

## 📄 CSV Format

Your CSV file must include these columns:
- `date` - Transaction date (YYYY-MM-DD, MM/DD/YYYY, or DD/MM/YYYY)
- `product` - Product name
- `region` - Geographic region
- `quantity` - Number of units sold (integer)
- `revenue` - Total revenue (number)

### Sample CSV
```csv
date,product,region,quantity,revenue
2024-01-15,Laptop,North,5,5000
2024-01-16,Mouse,South,20,400
2024-01-17,Keyboard,East,15,750
```

A sample file is included: `sample-data.csv`

## 🎯 Usage

1. **Upload**: Click the upload area or drag & drop your CSV file
2. **Visualize**: Charts and KPIs generate automatically
3. **Filter**: Use the filter panel to focus on specific data
4. **Theme**: Toggle between light and dark modes
5. **Explore**: Hover over charts for detailed tooltips

## 🎨 Color Palette

### Light Theme
- Primary: `#6366f1` (Indigo)
- Secondary: `#8b5cf6` (Purple)
- Success: `#10b981` (Green)
- Warning: `#f59e0b` (Orange)
- Danger: `#ef4444` (Red)

### Dark Theme
- Automatically adjusts to brighter, more vibrant versions
- Smooth transitions between themes

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── FileUpload.jsx   # CSV upload with drag & drop
│   ├── FilterPanel.jsx  # Filter controls
│   ├── Dashboard.jsx    # Main dashboard layout
│   ├── KPICard.jsx      # Gradient KPI cards
│   ├── SalesOverTimeChart.jsx    # Area chart
│   ├── TopProductsChart.jsx      # Bar chart
│   ├── RevenueByRegionChart.jsx  # Pie chart
│   └── ThemeToggle.jsx  # Theme switcher
├── utils/              # Utility functions
│   ├── csvParser.js    # CSV parsing & validation
│   ├── dataFilter.js   # Data filtering logic
│   ├── kpiCalculator.js    # KPI calculations
│   └── chartTransformer.js # Chart data transformation
├── types/              # JSDoc type definitions
│   └── index.js
├── App.jsx             # Main app component
└── index.css           # Global styles & CSS variables
```

## 🌟 Key Features Explained

### Gradient KPI Cards
Beautiful gradient cards with hover animations that display key metrics.

### Area Chart with Gradient Fill
Sales over time chart with smooth gradient fill under the line.

### Colorful Bar Chart
Top products displayed with vibrant, multi-colored bars.

### Interactive Pie Chart
Revenue by region with color-coded segments and legends.

### Smart Filtering
Combine multiple filters (date, region, product) with instant updates.

### Empty States
Friendly messages and icons when no data matches filters.

### Loading States
Animated spinner during CSV processing.

### Error Handling
Clear, actionable error messages for invalid CSV files.

## 🎯 Browser Support

Modern browsers (last 2 versions):
- Chrome/Edge ✅
- Firefox ✅
- Safari ✅

## 📝 License

MIT

---

**Built with ❤️ using React + Vite**
