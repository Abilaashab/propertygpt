# Lovable Real Estate Agent

A modern, AI-powered real estate platform that helps users find their dream properties with intelligent search, neighborhood insights, and personalized recommendations.

## 🚀 Features

### Property Discovery
- Browse and search properties with advanced filters
- Detailed property listings with high-quality images
- Interactive property cards with key information
- Save favorite properties for later

### AI-Powered Assistant
- Get personalized property recommendations
- Ask questions about properties and neighborhoods
- Schedule property viewings through the chat interface

### Neighborhood Insights
- Detailed neighborhood profiles with key metrics
- Compare different neighborhoods side by side
- View local amenities, schools, and transportation options
- Crime rates and safety information

### Home Hub Services
- Book professional movers
- Hire cleaning services
- Pay property taxes
- Explore loan transfer options
- Connect with interior designers

### User Experience
- Responsive design that works on all devices
- Dark/light theme support
- Intuitive navigation
- Fast and smooth performance

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **State Management**: React Query
- **Routing**: React Router
- **Form Handling**: React Hook Form
- **Icons**: Lucide Icons
- **Build Tool**: Vite

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm 8+
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/lovable-real-estate-agent.git
   cd lovable-real-estate-agent/nextgen-property-ai-40
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📂 Project Structure

```
src/
├── assets/           # Static assets like images
├── components/       # Reusable UI components
│   ├── ui/          # shadcn/ui components
│   ├── Header.tsx   # Main navigation header
│   ├── PropertyCard.tsx # Property listing card
│   └── ...
├── pages/           # Page components
│   ├── HomeHub.tsx  # Home services hub
│   ├── PropertyDetails.tsx # Property details page
│   ├── NeighborhoodInsights.tsx # Neighborhood information
│   └── ...
├── App.tsx         # Main application component
└── main.tsx        # Application entry point
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to a GitHub repository
2. Import the repository to Vercel
3. Vercel will automatically detect the Vite project and deploy it

### Netlify

1. Push your code to a GitHub repository
2. Create a new site in Netlify and import the repository
3. Set the build command to `npm run build`
4. Set the publish directory to `dist`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful components
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Vite](https://vitejs.dev/) for the fast development experience
