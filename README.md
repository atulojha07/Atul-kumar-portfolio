# Atul Kumar — Personal Portfolio

A responsive, dark-themed developer portfolio built with Next.js, React, TypeScript, Tailwind CSS and Framer Motion.

## 1. Requirements
- Node.js 18.17 or newer
- npm

## 2. Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## 3. Personalize before publishing
Search in `app/page.tsx` and update:
- `your.email@example.com` with your real public contact email.
- GitHub and LinkedIn URLs with your profile URLs.
- Project repository links and project descriptions with verified details.
- Add university name, MCA expected graduation year and relevant coursework.
- Add certificates, internship details and resume PDF when available.
- Review the skills list and remove any skill you cannot confidently demonstrate.

Project status labels are intentionally cautious. Confirm which projects are completed and add screenshots, live demos and GitHub repositories before describing them as finished work.

## 4. Add your resume
Place your PDF in `public/Atul-Kumar-Resume.pdf`, then add a link such as:
```tsx
<a href="/Atul-Kumar-Resume.pdf" download>Download resume</a>
```
A resume download button is not shown until a real file is supplied.

## 5. Contact form
The current contact section uses a `mailto:` link rather than a non-functional form. To add a working form, connect a service such as Formspree or build a secure Next.js API route with an email provider. Never put private API keys in client-side code.

## 6. Build for production
```bash
npm run build
npm start
```

## 7. Deploy on Vercel
1. Push this folder to a GitHub repository.
2. Sign in to Vercel and import the repository.
3. Keep the default Next.js build settings.
4. Deploy and add your custom domain if you have one.

## Notes
- Google Fonts are loaded from Google Fonts; use local fonts if you need fully self-hosted assets.
- This is a starter portfolio. Replace all placeholders and verify all factual claims before sharing it with recruiters.
