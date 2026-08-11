# Task Manager — DCIT 324 Assignment 1

React Native (Expo) rebuild of the Figma task manager home screen, extended
to 7 categories and 8 ongoing tasks as required.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app on your phone, or press `w` for
web, `a` for Android emulator, `i` for iOS simulator.

## What's inside

- `App.tsx` — assembles the screen: header, search bar, horizontally
  scrollable Categories row, vertically scrollable Ongoing Task list.
- `src/components/` — `Header`, `SearchBar`, `CategoryCard`, `TaskCard`.
- `src/data/` — `categories.ts` (7 items) and `tasks.ts` (8 items).
- `src/theme/colors.ts` — the cream/orange palette pulled from the design.

## About the images

I couldn't open your Figma file directly (it's login-gated), so the
category "photos" are built as colored icon tiles using
`@expo/vector-icons` instead of real stock photos — same card shape and
layout, placeholder imagery. Two easy options before you submit:

1. **Keep the icon tiles** — they already read as original, consistent
   design, which satisfies "content and imagery should be original."
2. **Swap in real photos** — export the Exercise/Study images from Figma
   (right-click the image layer → Export), drop them in `assets/`, and
   replace the `<Ionicons .../>` block in `CategoryCard.tsx` with an
   `<Image source={require("../../assets/exercise.jpg")} />`.

Double check spacing, colors, and corner radii against your Figma file
side-by-side and nudge the values in `src/theme/colors.ts` and the
component `StyleSheet`s if anything's off — I built this from a
screenshot, not the live file, so it should be close but worth a compare.

## Submitting

```bash
git init
git add .
git commit -m "Task manager screen"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```

Then on GitHub: **Code → Download ZIP**, and upload that ZIP to Sakai.
