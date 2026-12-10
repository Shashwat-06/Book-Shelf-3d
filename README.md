# Bookshelf Configurator

An interactive 3D product configurator for a bookshelf, built with Three.js and React Three Fiber. Change the shelf finish, pick any book and recolour its cover, and see every change in real time.

The bookshelf and books are my own 3D model, built and textured in Blender.

**Live demo:** _add your Vercel link here_

## Features

- **Shelf finishes:** original wood, walnut tint, white and matte black paint, and brushed steel. Each finish changes colour, texture, roughness and metalness.
- **Per-book customisation:** click a book to select it, then change only that book's cover colour.
- **Interactive parts:** books lift on hover and stay raised while selected, using raycasting and frame-rate-independent damping.
- **Drag-safe selection:** rotating the camera never selects a book by accident.
- **Responsive UI:** a side panel on desktop and a bottom sheet on mobile.
- Environment lighting, orbit controls, a loading indicator, and a one-click reset.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Three.js](https://threejs.org)
- [React Three Fiber](https://r3f.docs.pmnd.rs) + [drei](https://drei.docs.pmnd.rs)
- Tailwind CSS
- Blender (modelling, texturing, GLB export)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  page.tsx           Page layout, configuration state, 3D canvas
  layout.tsx
  globals.css
components/
  Bookshelf.tsx      Loads the GLB, applies finishes and cover colours, handles hover and click
  ConfigPanel.tsx    Options UI
lib/
  options.ts         Finish presets, cover colours, helpers
public/
  bookshelf.glb      3D model
```

## How it works

- The model is loaded once with `useGLTF`. On load, the scene graph is traversed to find the shelf and every book. Each book is a group made of a cover mesh and a pages mesh.
- Cover materials are cloned per book, so recolouring one book never affects the others.
- The selected options live in React state. Effects apply them to the Three.js materials, and animation runs in `useFrame` outside React's render cycle.
- The shelf's original texture and material values are saved before any change, so every finish can be undone.

## 3D model and copyright

The 3D model in this repository (`public/bookshelf.glb`), including its geometry, UV layout, shelf texture and scene composition, was created by **Shashwat** in Blender.

**© 2026 Shashwat. All rights reserved.**

The model is shared here for viewing and evaluating this project only. You may not download, copy, modify, redistribute, resell, or use the model or its textures in other projects, games, videos or products, or to train AI models, without my written permission.

The book cover artwork used as textures is based on published book covers, which remain the property of their respective publishers and designers. It is used here for non-commercial demonstration purposes only.

For permission or project enquiries, get in touch through [shashwatdev.com](https://www.shashwatdev.com).

## Author

**Shashwat** — full-stack developer and 3D artist

Portfolio: [shashwatdev.com](https://www.shashwatdev.com)
