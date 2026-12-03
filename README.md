# Haarish Mugal - Portfolio

A responsive React portfolio built with Vite, Tailwind CSS, Framer Motion, and selected React Three Fiber visuals.

## Requirements

- Node.js 20.19+ or 22.12+ (required by the installed Vite version)
- npm

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production bundle with:

```powershell
npm run build
npm run preview
```

## Portfolio content

Project details are maintained in `src/data/projects.js`. The public project links are checked against the owner's public GitHub repositories:

- **Zainab Seafoods**: [source repository](https://github.com/haarishmugal/Zainab-seafoods) | [live demo](https://zainabseafoods.vercel.app). B2B frozen seafood export platform built with Next.js, TypeScript, Tailwind CSS, and Framer Motion featuring a 39-product catalog (`GET /api/products`) and export quote inquiry API (`POST /api/inquiry`).
- **MobileX**: [source repository](https://github.com/haarishmugal/mobilex) | [live demo](https://mobilex-pi.vercel.app). Responsive mobile accessories storefront built with React, React Router, Context API, Tailwind CSS, and Vercel serverless endpoints (`/api/products`, `/api/pincode`, `/api/create-order`, `/api/verify-payment`) for server-verified order totals, PIN serviceability checks, and Razorpay signature verification.
- **Online Garbage Collection System**: described in the supplied resume as a MERN application with Citizen, Collector, and Admin roles. A public source repository or live deployment is not currently linked, so the portfolio does not claim a fabricated URL.

Project artwork in the portfolio is an illustration, not a capture of the deployed site. Replace it with an authentic, optimized screenshot when one is available. Avoid presenting placeholder checkout data or decorative mockup metrics as measured production results.

The downloadable resume is `public/resume.pdf`. Contact details and profile links live in `src/data/profile.js`.
