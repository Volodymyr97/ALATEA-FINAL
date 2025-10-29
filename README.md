# Alatea Group Landing Page

A modern, responsive landing page for Alatea Group - Strategic Growth Partner specializing in distribution and sales advisory services.

## Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Sanity CMS**: Content management system for easy updates
- **Contact Form**: Functional contact form with email notifications
- **Performance Optimized**: Built with Next.js for optimal performance

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations and transitions
- **Sanity**: Headless CMS for content management
- **Nodemailer**: Email functionality for contact form

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm
- Sanity account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd alatea-landing
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Configure your environment variables in `.env.local`:
```env
# Sanity Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=161vwoy4
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_sanity_api_token_here

# Email Configuration (for contact form)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
CONTACT_EMAIL=contact@alatea.com
```

5. Run the development server:
```bash
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Sanity Studio Setup

1. Install Sanity CLI globally:
```bash
npm install -g @sanity/cli
```

2. Start Sanity Studio:
```bash
pnpm sanity dev
```

3. Open [http://localhost:3333](http://localhost:3333) to access Sanity Studio.

## Project Structure

```
alatea-landing/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (site)/            # Site pages
│   │   └── api/               # API routes
│   ├── components/            # React components
│   │   ├── blocks/           # Page sections
│   │   └── ui/               # UI components
│   ├── lib/                  # Utilities
│   ├── sanity/               # Sanity configuration
│   │   ├── schemas/          # Content schemas
│   │   └── presentation/     # Presentation setup
│   └── styles/               # Global styles
├── sanity.config.ts          # Sanity configuration
├── tailwind.config.js        # Tailwind configuration
└── package.json
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Manual Deployment

1. Build the project:
```bash
pnpm build
```

2. Start the production server:
```bash
pnpm start
```

## Content Management

The site uses Sanity CMS for content management. You can:

1. Access Sanity Studio at `/studio` (when running locally)
2. Edit content directly through the admin interface
3. Content changes will be reflected on the live site

### Content Types

- **Site Settings**: Global site configuration
- **Pages**: Individual page content
- **Hero Section**: Homepage hero content
- **About Section**: About page content
- **Services**: Service offerings
- **Contact**: Contact information

## Email Configuration

To enable the contact form:

1. Set up an email service (Gmail, SendGrid, etc.)
2. Configure SMTP settings in `.env.local`
3. Test the contact form functionality

### Gmail Setup

1. Enable 2-factor authentication
2. Generate an app password
3. Use the app password in `SMTP_PASS`

## Customization

### Styling

- Edit `src/styles/globals.css` for global styles
- Modify `tailwind.config.js` for theme customization
- Component styles are in individual component files

### Content

- Add new content types in `src/sanity/schemas/`
- Create new components in `src/components/blocks/`
- Update page layouts in `src/app/(site)/`

## Support

For support and questions:
- Email: contact@alatea.com
- Documentation: [Sanity Docs](https://www.sanity.io/docs)
- Framework: [Next.js Docs](https://nextjs.org/docs)

## License

This project is proprietary and confidential.