# Mystery Message

Mystery Message is an anonymous feedback platform built with Next.js App Router. Users create an account, verify email with OTP, share a public profile link, and receive anonymous messages. The app also includes AI-generated message prompts.

## Features

- Username/email sign-up with OTP email verification
- Credential-based login with NextAuth (JWT session)
- Public profile pages at `/u/[username]` for anonymous message submission
- Personal dashboard for:
  - Viewing received messages
  - Deleting individual messages
  - Toggling whether messages are accepted
  - Copying/sharing profile link
- AI-powered prompt suggestions for senders (`/api/suggest-messages`)
- Toast notifications and modern UI components (shadcn + Tailwind CSS v4)

## Tech Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- NextAuth (Credentials Provider)
- MongoDB + Mongoose
- Resend (verification emails)
- AI SDK + OpenAI-compatible Gemini endpoint
- Tailwind CSS v4 + shadcn/ui

## Project Structure

```bash
src/
  app/
    (auth)/           # sign-in, sign-up, verify
    (app)/            # home + dashboard pages
    api/              # route handlers
    u/[username]/     # public anonymous message page
  model/User.ts       # User + Message schema
  lib/dbConnect.ts    # MongoDB connection helper
  lib/resend.ts       # Resend client
  helpers/sendVerificationEmail.ts
  proxy.ts            # route protection/redirect logic
```

## Environment Variables

Create a `.env` file in the project root:

```env
MONGODB_URI=
NEXTAUTH_SECRET=
RESEND_API_KEY=
GEMINI_API_KEY=
```

Notes:
- `GEMINI_API_KEY` is used through the OpenAI-compatible Gemini base URL in `src/app/api/suggest-messages/route.ts`.
- `NEXTAUTH_SECRET` is required for JWT sessions.
- `RESEND_API_KEY` is required to send OTP verification emails.

## Getting Started

1. Install dependencies:

```bash
pnpm install
```

2. Add environment variables in `.env`.

3. Run development server:

```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

```bash
pnpm dev      # start local dev server
pnpm build    # production build
pnpm start    # run production server
pnpm lint     # biome check
pnpm format   # biome format --write
```

## Auth & Routing Behavior

`src/proxy.ts` handles redirects:

- Authenticated users visiting `/`, `/sign-in`, `/sign-up`, or `/verify/*` are redirected to `/dashboard`.
- Unauthenticated users trying to access `/dashboard/*` are redirected to `/sign-in`.

## API Endpoints

- `GET /api/check-username-unique` - validate username availability
- `POST /api/sign-up` - create account and send verification code
- `POST /api/verify-code` - verify OTP
- `POST /api/auth/[...nextauth]` - auth handler
- `POST /api/send-message` - send anonymous message to a username
- `GET /api/get-messages` - fetch current user's inbox
- `GET /api/accept-messages` - read acceptance status
- `POST /api/accept-messages` - update acceptance status
- `DELETE /api/delete-message/[messageid]` - delete one message
- `POST /api/suggest-messages` - stream AI-generated prompt suggestions

## Core User Flow

1. User signs up (`/sign-up`) and receives OTP email.
2. User verifies account on `/verify/[username]`.
3. User logs in (`/sign-in`) and lands on `/dashboard`.
4. User shares public link (`/u/[username]`).
5. Visitors send anonymous messages; user manages inbox from dashboard.

## Notes for Contributors

- Use `pnpm` (lockfile is `pnpm-lock.yaml`).
- Validation schemas are in `src/schemas`.
- Session type extensions are in `src/types/next-auth.d.ts`.
