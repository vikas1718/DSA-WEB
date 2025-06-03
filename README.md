# DSA Hub

## About
DSA Hub is a modern web application designed to help computer science students and professionals master data structures and algorithms through interactive visualizations, coding exercises, and practice problems.

## Key Features
- **Algorithm Visualizations** - See sorting, pathfinding and tree algorithms in action
- **Code Playground** - Write and test code with real-time execution
- **Practice Problems** - Solve curated DSA challenges with automated testing
- **User Profiles** - Track your progress and achievements
- **Authentication** - Secure account management with email integration

## Tech Stack
- Frontend: React 18, TypeScript, Tailwind CSS
- UI Components: shadcn/ui (Radix UI)
- State Management: React Context API
- Backend: Supabase (PostgreSQL)
- Authentication: Supabase Auth
- Deployment: Vercel

## Development

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup
1. Clone the repository
   ```bash
   git clone https://github.com/your-username/dsa-hub.git
   cd dsa-hub
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   yarn
   ```

3. Set up environment variables
   - Copy `.env.example` to `.env.local`
   - Fill in your Supabase credentials

4. Start the development server
   ```bash
   npm run dev
   # or
   yarn dev
   ```

## Deployment

### GitHub
1. Create a new repository on GitHub
2. Push your code to GitHub
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/dsa-hub.git
   git push -u origin main
   ```

### Vercel
1. Sign up or log in to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Configure the project:
   - Framework preset: Vite
   - Build command: `npm run build` or `yarn build`
   - Output directory: `dist`
4. Add environment variables from your `.env.local` file
5. Deploy

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Setup
```bash
# Clone the repository
git clone <your-repo-url>

# Install dependencies
npm install

# Start development server
npm run dev
```

### Project Structure
```
/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   ├── contexts/        # React context providers
│   ├── db/              # Database setup files
│   ├── integrations/    # External service integrations
│   ├── pages/           # Main application pages
│   ├── utils/           # Utility functions
│   ├── App.tsx          # Main application component
│   └── main.tsx         # Application entry point
└── package.json         # Dependencies and scripts
```

## Deployment
The application can be deployed to any static hosting service (Vercel, Netlify, GitHub Pages, etc.)

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Future Enhancements
- Implement more algorithm visualizations
- Add interactive tutorials for common DSA concepts
- Create a community forum for discussing solutions
- Add a competition/challenge system with leaderboards
- Develop a mobile app version

## Performance Considerations
- Use code splitting for large components
- Optimize database queries using pagination and selective fields
- Add caching for frequently accessed data
- Implement error boundaries for better user experience

## Contact
For questions or contributions, please reach out through the contact form in the application.
