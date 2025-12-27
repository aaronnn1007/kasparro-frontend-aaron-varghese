# Kasparro Frontend Engineering Assignment

This project is a frontend implementation for Kasparro, an AI-native SEO & Brand Intelligence platform. It was built as a response to the master build prompt provided.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Animation**: Framer Motion (to be implemented)

## Folder Structure

The folder structure is designed for clarity and separation of concerns, closely following the recommended structure in the prompt.

```
src/
├── app/
│   ├── (public)/               # Publicly accessible marketing pages
│   │   ├── about/
│   │   ├── platform/
│   │   └── page.tsx            # Home page
│   ├── app/                    # Authenticated application shell
│   │   ├── architecture/
│   │   ├── audit/
│   │   └── dashboard/
│   └── layout.tsx              # Root layout
├── components/
│   ├── features/               # Feature-specific components
│   ├── layout/                 # Layout components (Header, Footer, Sidebar)
│   └── ui/                     # UI primitives from shadcn/ui
├── data/
│   ├── audit-modules.json      # Mock data for audit modules
│   └── brands.json             # Mock data for brands
├── stores/
│   ├── auditStore.ts           # Zustand store for audit state
│   └── brandStore.ts           # Zustand store for brand state
└── types/
    ├── audit.ts                # TypeScript interface for audit modules
    └── brand.ts                # TypeScript interface for brands
```

## Architectural Decisions

- **App Router**: The Next.js App Router was used to create a clear separation between public-facing pages and the authenticated application. The `(public)` and `app` route groups provide a clean structure for this.
- **Component-Based Architecture**: The application is built with a modular, component-based architecture. Components are separated into `layout`, `features`, and `ui` folders to ensure reusability and maintainability.
- **Data-Driven UI**: All content in the product dashboard is driven by structured mock JSON data. This ensures that the UI is a reflection of the data and not hard-coded, which is a critical requirement of the prompt.
- **State Management**: Zustand was chosen for global state management due to its simplicity and minimal boilerplate. It is used to manage the selected brand and the selected audit module.
- **Styling**: Tailwind CSS is used for styling, with shadcn/ui providing a set of accessible and customizable UI primitives.

## Tradeoffs Made

- **No Backend**: The entire application is frontend-only and relies on mocked JSON data. This was a strict requirement of the prompt.
- **No Authentication**: The authenticated shell at `/app` does not have a real authentication mechanism. It is assumed that the user is already logged in.
- **Minimal Animation**: While Framer Motion is included in the dependencies, animations have not been implemented yet. The focus was on clarity and correctness over visual polish, as per the prompt's instructions.
- **Responsive Design**: The application is designed to be responsive, but more work could be done to optimize the experience for all screen sizes.

## Vercel-Ready Deployment

This project is ready to be deployed on Vercel. Simply connect your Vercel account to the GitHub repository and follow the deployment instructions.
