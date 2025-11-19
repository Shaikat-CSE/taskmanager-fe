# TaskManager Frontend (Next.js)

Modern React frontend built with Next.js 16, TypeScript, and Tailwind CSS for the TaskManager application.

## Features

- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS 4** for styling
- **Radix UI** components for accessible UI primitives
- **Dark mode** support
- **Responsive design** for mobile and desktop
- **JWT authentication** with token management
- **Real-time updates** and notifications

## Prerequisites

- Node.js 18+ or pnpm
- npm, yarn, or pnpm package manager

## Installation

1. **Install dependencies**:
```bash
npm install
# or
pnpm install
# or
yarn install
```

2. **Configure environment variables**:
Create `.env.local` file:
```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

3. **Run development server**:
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Landing/login page
│   ├── layout.tsx         # Root layout
│   ├── dashboard/         # Dashboard pages
│   │   ├── page.tsx       # Main dashboard
│   │   ├── tasks/         # Task management
│   │   ├── teams/         # Team management
│   │   ├── profile/       # User profile
│   │   ├── settings/      # Settings
│   │   └── notifications/ # Notifications
│   └── help/              # Help page
├── components/            # React components
│   ├── ui/                # UI component library (Radix UI)
│   ├── sidebar.tsx        # Navigation sidebar
│   ├── header.tsx          # Page header
│   ├── task-dialog.tsx    # Task creation/edit dialog
│   └── ...
├── lib/                   # Utilities
│   └── utils.ts           # Helper functions
├── hooks/                 # Custom React hooks
├── public/                # Static assets
└── styles/                # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Key Features

### Authentication
- User registration and login
- JWT token management
- Protected routes
- Token refresh handling

### Dashboard
- Overview of teams and tasks
- Statistics and metrics
- Quick actions

### Task Management
- Create, edit, and delete tasks
- Assign tasks to team members
- Filter by status, priority, team
- Search functionality
- Due date tracking

### Team Management
- Create and manage teams
- Add/remove team members
- Role-based permissions
- Team statistics

### User Profile
- View and edit profile
- Activity history
- Achievements

### Settings
- Profile settings
- Security settings
- Notification preferences
- Appearance/theme settings

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API base URL | `http://localhost:8000` |
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:8000/api` |

## Styling

The project uses Tailwind CSS 4 with a custom design system:
- Light and dark themes
- Responsive breakpoints
- Custom color palette
- Component variants

## Component Library

UI components are built on Radix UI primitives:
- Accessible by default
- Keyboard navigation
- Screen reader support
- Customizable styling

## API Integration

The frontend communicates with the Django backend via:
- REST API calls using `fetch`
- JWT tokens stored in `localStorage`
- Automatic token refresh
- Error handling and user feedback

## Production Build

1. **Build the application**:
```bash
npm run build
```

2. **Start production server**:
```bash
npm run start
```

Or deploy to platforms like:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any Node.js hosting platform

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Tips

- Use TypeScript for type safety
- Follow Next.js App Router conventions
- Use server components when possible
- Keep components small and focused
- Use Tailwind utility classes for styling
- Test responsive design on multiple devices

## Troubleshooting

### API Connection Issues
- Verify `NEXT_PUBLIC_API_BASE_URL` is correct
- Check CORS settings on backend
- Ensure backend server is running

### Build Errors
- Clear `.next` directory: `rm -rf .next`
- Delete `node_modules` and reinstall
- Check TypeScript errors: `npm run lint`

### Authentication Issues
- Clear `localStorage` in browser
- Verify JWT tokens are being stored
- Check token expiration

