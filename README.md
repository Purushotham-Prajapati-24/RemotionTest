# Next Remotion Infrastructure

This project provides a small Next.js shell for previewing Remotion compositions with `@remotion/player`, plus Remotion CLI scripts for Studio and rendering.

## Commands

```bash
npm install
npm run dev
npm run remotion:studio
npm run remotion:compositions
npm run remotion:render
npm run remotion:render:still
```

The sample composition lives in `src/remotion/sample-video.tsx`.

The Remotion registry entry point is `src/remotion/index.ts`, and the Next.js preview page is `src/app/page.tsx`.
