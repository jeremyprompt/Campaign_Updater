# Campaign Updater

A modern web application for updating campaign information via API calls. Built with Next.js and designed for deployment on Vercel.

## Features

- Clean, modern UI with responsive design
- Two input fields: Campaign ID and Campaign Name
- Real-time form validation
- Loading states and success/error feedback
- API endpoint for processing campaign updates
- Optimized for Vercel deployment

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd campaign-updater
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
campaign-updater/
├── app/
│   ├── api/
│   │   └── update-campaign/
│   │       └── route.js          # API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.js                 # Root layout
│   └── page.js                   # Main page component
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## API Configuration

The app includes a sample API endpoint at `/api/update-campaign`. To integrate with your actual API:

1. Edit `app/api/update-campaign/route.js`
2. Replace the commented example with your actual API call
3. Add any required environment variables

Example API integration:
```javascript
const response = await fetch('https://your-api-endpoint.com/update-campaign', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${process.env.API_KEY}`,
  },
  body: JSON.stringify({
    campaignId,
    campaignName,
  }),
})
```

## Environment Variables

Create a `.env.local` file for local development:
```
API_KEY=your_api_key_here
API_ENDPOINT=https://your-api-endpoint.com
```

For Vercel deployment, add these variables in your Vercel project settings.

## Deployment on Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

The app is optimized for Vercel with:
- Next.js App Router
- API routes for backend functionality
- Static optimization
- Edge runtime support

## Customization

### Styling
The app uses Tailwind CSS for styling. Modify `tailwind.config.js` to customize the design system.

### API Integration
Update the API endpoint in `app/api/update-campaign/route.js` to connect to your actual backend service.

### Form Validation
Add additional validation rules in `app/page.js` as needed for your use case.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library
- **Tailwind CSS** - Styling
- **Vercel** - Deployment platform

## License

MIT 