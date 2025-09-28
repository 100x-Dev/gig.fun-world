# Gig.Fun 🚀

> **⚠️ Work in Progress**  
> This project is currently under active development. Some features may be incomplete or subject to change.

A decentralized gig economy platform built with Next.js, Supabase, and Worldcoin. Gig.Fun connects service providers with clients in a secure, transparent, and efficient marketplace.

## Features (Planned/In Progress)

- 🔐 World ID & Wallet Authentication
- 💼 Create and browse gig listings
- 💰 Secure payments with cryptocurrency
- ⭐ Rating and review system
- 🌐 Decentralized identity verification
- 📱 Mobile-first responsive design

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Authentication**: World ID, NextAuth.js
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS, Mini Apps UI Kit
- **Deployment**: Vercel
- **Blockchain**: Worldcoin, Ethereum (for payments)

## Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/100x-Dev/gig.fun-world.git
   cd gig.fun
   ```

2. Set up environment variables
   ```bash
   cp .env.example .env.local
   ```
   Update the values in `.env.local` with your configuration.

3. Install dependencies
   ```bash
   npm install
   ```

4. Run the development server
   ```bash
   npm run dev
   ```

5. For local development with World ID, set up ngrok:
   ```bash
   ngrok http 3000
   ```
   Update `AUTH_URL` in `.env.local` with your ngrok URL.

6. Generate and set your auth secret:
   ```bash
   npx auth secret
   ```
   Copy the output to `AUTH_SECRET` in `.env.local`.

7. Update `allowedDevOrigins` in `next.config.ts` with your development domains.

## Project Status

### ✅ Completed
- Basic authentication flow
- Create gig form with modern UI
- Browse gigs page with responsive design
- Basic gig management

### 🚧 In Progress
- Payment integration
- User profiles and ratings
- Search and filtering
- Mobile optimizations

### 📅 Planned
- Smart contract for escrow payments
- Dispute resolution system
- Advanced search with geolocation
- Push notifications

## Authentication

Gig.Fun uses [Minikit's](https://github.com/worldcoin/minikit-js) wallet auth for secure authentication and [NextAuth.js](https://authjs.dev/) for session management.

## UI/UX

The application uses [Mini Apps UI Kit](https://github.com/worldcoin/mini-apps-ui-kit) to ensure compliance with [World App's design system](https://docs.world.org/mini-apps/design/app-guidelines).

## Development Tools

- [Eruda](https://github.com/liriliri/eruda) - Console inspection tool for mobile debugging (disabled in production)
- [TypeScript](https://www.typescriptlang.org/) - Type checking
- [ESLint](https://eslint.org/) - Code linting
- [Prettier](https://prettier.io/) - Code formatting

## Contributing

We welcome contributions! Please read our [contributing guidelines](CONTRIBUTING.md) before submitting pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with ❤️ by the 100x-Dev team
- Special thanks to [supercorp-ai](https://github.com/supercorp-ai) for their initial template
- Powered by [Worldcoin](https://worldcoin.org/) and [Next.js](https://nextjs.org/)
