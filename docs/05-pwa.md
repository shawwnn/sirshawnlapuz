# Portfolio installation and offline use

Run `pnpm build` to generate the production app and its versioned service worker in `dist/`. Serve the result over HTTPS or localhost. The development server does not register the worker.

After a successful online visit and cache installation, the home page, project details, and local images work offline. The initial cache is approximately 8.2 MiB. Certificate PDFs and external links require a connection.

The browser offers its native installation controls where supported. Updates wait until existing portfolio tabs close. Opening the site again then uses the new version. A failed precache leaves the active version available.

Run `pnpm verify:pwa` after building to check Chromium installability, offline navigation, and updates. The test uses Google Chrome on macOS by default. Set `CHROME_PATH` to use another Chromium executable. It starts a temporary localhost server and browser profile.

iOS uses the root `apple-touch-icon.png` advertised in the page head. After an update, iOS may retain a previously saved Home Screen icon. Remove the old shortcut and add the site again after the new version is active.

The vector master lives in `public/brand/sl.svg`. On macOS, run `swift scripts/render-brand-icons.swift` after changing it to regenerate the PNG icons.
