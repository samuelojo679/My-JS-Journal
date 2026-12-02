# My JS Journal

An interactive desktop environment for Samuel O. Ojo’s JavaScript learning journal and project showcase.

## Preview locally

Serve this folder with a local static server; opening `index.html` directly does not load the desktop's JavaScript module in every browser. For example, from PowerShell in this directory:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`. The desktop uses Bootstrap 5.3.8, Bootstrap Icons and Google Fonts CDNs, so those resources need an internet connection.

## Supabase client configuration

At desktop startup, the workspace dynamically loads the Supabase client to fetch published projects and subscribe to Realtime changes. The desktop itself remains usable without Supabase configuration, but published-project loading and synchronization require a valid local configuration. Copy `js/supabase-config.example.js` to `js/supabase-config.js` and set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` to your project values. The local config file is gitignored. A root `.env` file is not read by this static site.

The Supabase URL and publishable key are browser-visible values, not secrets. Never use a service-role or secret key here. For static hosting, the deployed site must also receive a `js/supabase-config.js` file at deploy time; provide it through the hosting/deployment configuration rather than committing it. The Supabase client module uses the Supabase JavaScript v2 ESM package from esm.sh, so loading that module requires an internet connection.

## Supabase icon storage

The proposed Storage RLS policies are in `supabase/storage-policies.sql`. Run its pre-flight queries separately and review existing policies before applying the transaction. The script changes policies only for `orchidev-icons-private` and `orchidev-icons-public`; it does not change bucket settings, Supabase-managed RLS settings, other policies, or files. It assumes there are no other `storage.objects` policies, as confirmed during setup.

Icon publishing must be an explicit admin action: authenticate as the configured administrator, select an original in `orchidev-icons-private`, and copy that object to a distinct path in `orchidev-icons-public` only when publishing a homepage item. The homepage references only the public copy. Unpublishing may remove that public copy, but must retain the private original. Never send private paths or signed URLs to unauthorised users. The public bucket is intentionally readable by everyone, so only published copies belong there.

The entry point opens on the lock screen. Unlock to reach the desktop. Double-click or double-tap desktop icons to open applications; keyboard users can activate an icon with Enter. Application windows can be minimized, maximized, restored, closed, repositioned and switched from the taskbar. Open Settings to change between light and dark themes. Locking the desktop preserves open windows.

## Desktop applications

- About Me
- GradeWise
- INEC Eligibility Checker
- MathBlox
- Mini Cart
- Learning Journal
- GitHub
- Notes
- My Files
- Recycle Bin
- Contact
- Settings

`journey.html` redirects to the desktop with the Learning Journal queued to open after unlocking. The standalone project demos and their source folders are unchanged.

## Images

The desktop reuses the supplied lock-screen wallpaper, profile photographs and project preview images in `assets/images/`. Replace those files to update the imagery.

## Project repository links

Project applications link to the supplied live demos. Separate GitHub repository URLs for the projects were not supplied.
