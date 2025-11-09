# Hotel Navrang - Restaurant Website

A modern, responsive React website for Hotel Navrang with menu browsing, cart functionality, and WhatsApp checkout.

## Features

- 🏠 **Landing Page** - Hero section, featured dishes, testimonials
- 📋 **Menu Page** - Category-based menu with search and filters
- 🛒 **Shopping Cart** - Add/remove items, quantity management
- 💬 **WhatsApp Checkout** - Direct order placement via WhatsApp
- 📱 **Fully Responsive** - Mobile-first design
- 🎨 **Modern UI** - Tailwind CSS with custom color palette
- 💾 **Cart Persistence** - LocalStorage for cart state

## Tech Stack

- **React 18** with Vite
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Context API** for state management
- **lucide-react** for icons

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
  components/       # Reusable UI components
  pages/           # Page components
  state/           # Context API for cart state
  data/            # Static menu data
  utils/           # Utility functions
  App.jsx          # Main app component
  main.jsx         # Entry point
```

## Configuration

All brand-specific information is stored in `src/utils/brandConfig.js`:
- Restaurant name
- Phone number
- WhatsApp number
- Address
- Social media links
- Map embed

Menu data is in `src/data/menu.js` - easily customizable with categories and items.

## WhatsApp Checkout

When users complete checkout, the app:
1. Validates customer details (name and phone)
2. Builds a formatted order message
3. Opens WhatsApp with pre-filled message to **+91 7769987017**

## Customization

### Change WhatsApp Number
Edit `src/utils/brandConfig.js`:
```js
whatsapp: "917769987017", // Change this number
```

### Update Menu Items
Edit `src/data/menu.js` to add/remove categories and dishes.

### Change Colors
Edit `tailwind.config.js` to modify the color palette.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for use.

