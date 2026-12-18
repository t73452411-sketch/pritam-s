# Portfolio Content & Asset Update Guide

All personal details, wallpaper, projects, software skills, and contact links are separated from the UI components so you can update everything in one place without modifying React layouts.

## 1. Home Screen Wallpaper
- Put your wallpaper image in `public/assets/` (e.g., `public/assets/wallpaper.jpg`).
- Open `src/data/siteConfig.js` and update `siteConfig.wallpaper.src` to `'/assets/wallpaper.jpg'`.
- The image renders full-bleed inside the iPad screen using `object-cover` without distortion.

## 2. About Me
- Put your portrait photo in `public/assets/` (e.g., `public/assets/portrait.jpg`).
- Edit `src/data/aboutMe.js` with your name, introduction, background, design philosophy, experience, achievements, and optional education.

## 3. My Work (Projects, Photos & Gameplay Videos)
- Put project images in `public/assets/projects/` and gameplay videos (`.mp4` or `.webm`) in `public/assets/videos/`.
- Edit `src/data/projects.js`. To add a new project, append a new object to `projectsData`.
- For each project's `gameplayVideo`, set `src: '/assets/videos/your-video.mp4'` and `isPlaceholder: false`.

## 4. Skills (Software Icons)
- Put custom software icons in `public/assets/icons/` (PNG/SVG).
- Edit `src/data/skills.js` with your software names, icon paths (`iconSrc`), capabilities, practical experience, and matching `relatedProjectIds`.

## 5. Contact Information
- Edit `src/data/contact.js` with your real phone number, email address, LinkedIn URL, and any optional social links.
