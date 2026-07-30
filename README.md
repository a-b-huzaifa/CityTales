# CityTales — Cinematic Editorial Travel Walks

> **DevWeekends Task 8**  
> **React Project 0 — Tour & Travel App**  
> *Objective: Build a responsive static tour and travel website in React. Focus areas include component decomposition, props drilling, and CSS inside React.*  
>  
> 🌐 **Live Site**: [https://citytaless.netlify.app/](https://citytaless.netlify.app/)

CityTales is an editorial archive of self-guided travel walks. Centered around a "Cinematic Editorial" aesthetic, it bridges high-end print journalism with modern digital utility. The platform targets the discerning traveler who values storytelling, cultural depth, and sophisticated curation.

---

## 📸 Screenshots

### 1. Home Page
*The landing page featuring a custom canvas-based scroll sequence and typography matching the design system.*
![Home Page](./screenshots/home.jpg)

### 2. Tours Catalog
*The client-side search, sorting, and filter catalog for narrative travel walks.*
![Tours Catalog](./screenshots/tours.png)

### 3. About Page
*The editorial history page featuring developer profiles and values.*
![About Page](./screenshots/about.png)

### 4. Contact Form
*The interactive contact page for editorial submissions with real-time validation.*
![Contact Page](./screenshots/contact.png)

---

## ✨ Features

*   **GSAP Canvas Scroll Sequence**: Desktop users experience an interactive, high-fidelity 40-frame visual scrubbing sequence matching page scroll progression.
*   **Synchronized Text Overlays**: Text fades out and a second story block fades in seamlessly as the scrolling visual sequence transitions to the active walking state.
*   **Responsive Graceful Degradation**: Skips the memory-heavy canvas loop on mobile viewports for performance optimization, presenting a clean static design.
*   **Dynamic Client-side Catalog**: Search, filter, and sort walks by city (Paris, Rome, Tokyo, New York, etc.), category (History, Architecture, Culinary), price, and ratings.
*   **Subroute Modals**: Uses URL query parameters (`?tour=id`) to trigger details modal, allowing deep-linking and handling native browser navigation.

---

## 🎯 Focus Areas & Acceptance Criteria Met

### Focus Areas
1.  **Component Decomposition**: Broken down into structural templates ([`src/pages`](./src/pages)) and modular, reusable logic units ([`src/components`](./src/components)).
2.  **Props Drilling**: Data flows downwards via standard React parameters (e.g. passing `tour` objects and interactive triggers from views to `TourCard` and custom `Button` widgets).
3.  **CSS Inside React**: Styling is encapsulated in corresponding component stylesheet files (e.g. `HeroScroll.css`) using unified styling tokens defined in [`index.css`](./src/index.css) according to the design spec.

### Acceptance Criteria
*   **5 Reusable Components**: Includes custom `Button`, `TourCard`, `HeroScroll` animation widget, sticky `Navbar`, and unified `Footer`.
*   **Responsive Across Mobile & Desktop**: Tailored layouts adapt automatically across viewports, using flex grids and typography resizing rules.
*   **LinkedIn Integrations**: Linked profile details to redirect to developer profile.
*   **Netlify Deployment Ready**: Includes a customized [`public/_redirects`](./public/_redirects) file to rewrite client-side subroutes to `index.html` on Netlify, preventing 404 page load errors.

---

## 🛠️ Tech Stack & Dependencies

*   **Framework**: React 19 + React DOM
*   **Build Tool / Server**: Vite v8 + ESBuild
*   **Animation**: GSAP + ScrollTrigger
*   **Routing**: React Router DOM v7
*   **Linting**: Oxlint

---

## 🚀 Installation & Local Development

1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Start local development server**:
    ```bash
    npm run dev
    ```
    *The website will typically be served on `http://localhost:5173`.*

3.  **Build production-ready bundle**:
    ```bash
    npm run build
    ```
    *The optimized output files will be created in the `dist` folder, ready for Netlify upload.*
