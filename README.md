# Social Share App

A simple React + TypeScript app to share your social profiles and copy their links to clipboard. Built with Vite for fast development.

## Features

- Displays social icons (LinkedIn, GitHub, Email)
- Click an icon to show its link
- Copy link to clipboard with one click
- Responsive, centered layout with dark mode styling

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation


```sh
npm install
```

### Development

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```sh
npm run build
```

### Lint

```sh
npm run lint
```

## Project Structure

```
src/
  App.tsx
  main.tsx
  components/
    Share.tsx
    Share.css
  assets/
public/
```

## Customization

- Edit [`src/components/Share.tsx`](src/components/Share.tsx) to add or change social links.
- Style in [`src/components/Share.css`](src/components/Share.css).
