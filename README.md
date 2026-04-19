# Bloom Haven — Scroll-Driven 3D Luxury Bouquet Landing Page

Bloom Haven is a cinematic, scroll-controlled 3D storytelling experience for a fictional luxury flower bouquet house. Instead of a conventional webpage, the entire site behaves like a directed art piece where scroll drives camera choreography, bouquet assembly, gallery reveals and the final petal storm.

## 1. Concept Planning

### Visual direction
- Dark botanical cinema with velvet blacks, blush highlights and champagne-gold accents.
- Soft-glow lighting, floating particles and translucent materials to make the flowers feel precious.
- A hybrid visual language: procedural hero flowers for premium silhouette control plus optimized free 3D assets for environmental richness.

### Interaction style
- Full-screen fixed WebGL stage.
- ScrollTrigger maps scroll progress to one uninterrupted animation timeline.
- UI panels fade in as editorial overlays rather than traditional page sections.
- Hovering gallery cards subtly amplifies bouquet motion in the 3D scene.

### Storyboard
1. **Birth of a Flower** — a single rose blooms from darkness.
2. **Bouquet Formation** — flowers spiral inward and assemble into a hero arrangement.
3. **Product Gallery** — three collectible bouquet concepts hover like luxury objects.
4. **Occasion Garden** — the world opens into a dream garden with glowing occasion nodes.
5. **Bouquet Builder** — stems, florals, wrap and ribbon form in layers.
6. **Testimonials** — glass review cards orbit a featured bouquet.
7. **Grand Finale** — bouquet dissolves into petals while the brand message lands.

### Animation behaviors
- Scroll drives scene progress, camera position, bloom amount, object visibility and staging.
- Flowers sway with subtle idle motion for a living-world feel.
- Petals drift continuously, then accelerate into a finale burst.
- Bouquet cards trigger stronger float/rotation responses on hover.

### User journey
Visitors are guided from emotion to composition to product selection. The narrative begins with mystery, builds into craftsmanship, opens into browsing, invites customization, establishes trust and ends with a premium purchase cue.

## 2. Asset Research & Collection

### Integrated external assets
The experience ships with optimized GLB versions of selected free assets from Kenney Nature Kit for environmental support:
- `flower_redA.glb`
- `flower_yellowA.glb`
- `flower_purpleA.glb`
- `lily_large.glb`
- `grass_large.glb`
- `plant_bushDetailed.glb`
- `rock_largeA.glb`

### Source research notes
- Kenney Nature Kit provides 330 CC0 3D assets and a direct downloadable ZIP [Kenney Nature Kit](https://kenney.nl/assets/nature-kit)
- Poly Pizza flower listings provide additional CC0 / CC BY fallback references [Flowers by Quaternius](https://poly.pizza/m/4JgnDpC3SK) [Flower by Hannah Boyd](https://poly.pizza/m/7ebMaET5KBR)
- ambientCG confirms CC0 licensing for its free 3D ecosystem and foliage references [ambientCG](https://ambientcg.com/view?id=Foliage005)

### Why hero flowers are procedural
High-end bouquet direction required more cinematic silhouettes than the freely downloadable flower packs offered. Roses, tulips, lilies and peonies used in the hero compositions are therefore generated procedurally in React Three Fiber so bloom timing, layering and art direction remain fully controllable while environmental accents still come from downloaded open assets.

## 3. Tech Stack
- **Framework:** Next.js
- **3D Engine:** React Three Fiber / Three.js
- **Scroll System:** GSAP ScrollTrigger
- **UI Motion:** Framer Motion
- **Styling:** TailwindCSS

## 4. Project Structure

```text
/components
/scenes
/models
/textures
/animations
/pages
/public/assets
/scripts
/styles
```

## 5. Running locally

### Install dependencies
```bash
npm install
```

### Prepare optimized GLB assets
If the converted GLBs are not already present, run:
```bash
npm run prepare:assets
```

### Start development server
```bash
npm run dev
```
Then open `http://localhost:3000`.

### Production build
```bash
npm run build
npm run start
```

## 6. Deployment

### Vercel
1. Push the project to a Git repository.
2. Import it into Vercel.
3. Use the default Next.js settings.
4. Ensure `public/assets/models/external` is committed so asset preparation is not required during deployment.

### Any Node host
- Run `npm install`
- Run `npm run build`
- Serve with `npm run start`

## 7. Performance Notes
- Canvas DPR is capped to avoid unnecessary GPU cost.
- External 3D files are converted to GLB and optimized with `gltf-transform`.
- Procedural flowers reuse memoized geometries instead of loading heavy hero meshes.
- Asset loading is wrapped in `Suspense` and preloaded strategically.
- Lighting is stylized but restrained to keep frame pacing smooth.
- The site is responsive, with shallower camera depth on smaller screens.

## 8. Known Extension Ideas
- Replace the procedural overlay cards with live commerce data.
- Add WebAudio-reactive floral ambience.
- Swap environment accents with higher-fidelity botanical scans if a broader asset budget is available.
- Add touch drag augmentation for mobile while keeping scroll as the primary timeline control.
