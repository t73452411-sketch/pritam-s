export const projectsData = [
  {
    id: 'project-01',
    title: 'Dustline Outpost',
    tagline: 'Environment & Level Artist',
    // Replace this SVG with your hero render PNG/JPG:
    // '/assets/projects/dustline-outpost/hero-render.jpg'
    coverImage: '/assets/placeholders/dustline-outpost.svg',
    coverIsPlaceholder: true,
    role: 'Environment & Level Artist',
    duration: '4 Weeks',
    toolsUsed: [
      'Unreal Engine 5',
      'Autodesk Maya',
      'Substance 3D Painter',
      'ZBrush',
    ],
    cardSummary:
      'Post-apocalyptic desert canyon outpost built in Unreal Engine 5 with modular kits and PBR weathering.',
    description:
      'Dustline Outpost is a real-time 3D game environment set in an arid, abandoned desert canyon. Built to demonstrate modular architecture, realistic PBR weathering, and strong environmental storytelling, the scene guides players along a worn canyon road toward a weathered steel relay structure framed by dramatic midday sunlight and desert foliage.',
    gameplayVideo: {
      // Replace src with '/assets/videos/dustline-outpost.mp4' or a YouTube embed URL.
      src: null,
      // Replace poster with '/assets/projects/dustline-outpost/video-poster.jpg'
      poster: '/assets/placeholders/dustline-outpost.svg',
      isPlaceholder: true,
      caption:
        'Real-time flythrough captured in Unreal Engine 5 at 60 FPS',
      durationSeconds: 14,
    },
    gallery: [
      {
        // Replace with '/assets/projects/dustline-outpost/hero-establishing.png'
        src: '/assets/placeholders/gallery-placeholder.svg',
        caption: 'Hero Establishing Shot — Final UE5 Render',
        isPlaceholder: true,
      },
      {
        // Replace with '/assets/projects/dustline-outpost/weathering.png'
        src: '/assets/placeholders/gallery-placeholder.svg',
        caption:
          'Modular Steel & Dust Weathering (Substance 3D Painter)',
        isPlaceholder: true,
      },
      {
        // Replace with '/assets/projects/dustline-outpost/greybox-layout.png'
        src: '/assets/placeholders/gallery-placeholder.svg',
        caption: 'Greybox Layout & Composition Study',
        isPlaceholder: true,
      },
    ],
    designProcess:
      'Started with moodboard gathering and silhouette exploration to establish a grounded desert industrial vibe. Blocked out canyon sightlines and the relay landmark in greybox inside UE5, modeled modular props in Maya, sculpted organic rock formations in ZBrush, and layered dust and rust masks in Substance 3D Painter.',
    challengesFaced:
      'Balancing harsh desert sunlight without washing out mid-tones or crushing shadows. Optimizing high-detail foliage and rock meshes to maintain smooth real-time frame rates while preserving rich close-up surface fidelity.',
    myContribution:
      'End-to-end environment production: concept composition, level blockout, modular hard-surface modeling, UV unwrapping, PBR material authoring, terrain sculpting, lighting setup, and post-processing.',
    finalOutcome:
      'Delivered a cohesive, portfolio-ready real-time environment that reads clearly from both wide establishing shots and close-ups. Strengthened my workflow for texture optimization, smart material layering, and environmental storytelling.',
  },
  {
    id: 'project-02',
    title: 'Neon Alley — Sector 07',
    tagline: '3D Generalist & Lighting Artist',
    // Replace this SVG with your hero render PNG/JPG:
    // '/assets/projects/neon-alley-sector-07/hero-render.jpg'
    coverImage: '/assets/placeholders/neon-alley-sector-07.svg',
    coverIsPlaceholder: true,
    role: '3D Generalist & Lighting Artist',
    duration: '3 Weeks',
    toolsUsed: [
      'Unreal Engine 5',
      'Blender',
      'Substance 3D Painter',
      'Adobe Photoshop',
    ],
    cardSummary:
      'Atmospheric cyberpunk street scene focused on wet-surface reflections, neon signage, and volumetric fog.',
    description:
      'Neon Alley — Sector 07 is a night-time urban environment study built to push real-time lighting, puddle reflections, and layered urban clutter. Every sign, pipe, and wet asphalt decal was placed to guide the viewer’s eye through a dense, lived-in city corridor.',
    gameplayVideo: {
      // Replace src with '/assets/videos/neon-alley-sector-07.mp4' or a YouTube embed URL.
      src: null,
      // Replace poster with '/assets/projects/neon-alley-sector-07/video-poster.jpg'
      poster: '/assets/placeholders/neon-alley-sector-07.svg',
      isPlaceholder: true,
      caption: 'Night-time Lumen lighting & rain reflection showcase',
      durationSeconds: 12,
    },
    gallery: [
      {
        // Replace with '/assets/projects/neon-alley-sector-07/final-night-render.png'
        src: '/assets/placeholders/gallery-placeholder.svg',
        caption: 'Final Night Render — Lumen Lighting & Reflections',
        isPlaceholder: true,
      },
      {
        // Replace with '/assets/projects/neon-alley-sector-07/hero-props.png'
        src: '/assets/placeholders/gallery-placeholder.svg',
        caption:
          'Hero Props & Custom Neon Decals (Blender / Photoshop)',
        isPlaceholder: true,
      },
    ],
    designProcess:
      'Gathered reference photography of rain-soaked dense city streets, blocked out tight vertical framing in Blender, created custom signage and decal sheets in Photoshop, textured grime and wetness variation in Substance 3D Painter, and assembled the final lighting pass with volumetric fog in UE5.',
    challengesFaced:
      'Preventing multiple colored neon lights from turning the scene muddy or overly saturated, while keeping reflective wet asphalt materials realistic without sacrificing frame-time performance.',
    myContribution:
      'Complete scene assembly, prop modeling, custom decal creation, PBR roughness map authoring for wet surfaces, cinematic camera framing, and real-time lighting.',
    finalOutcome:
      'Produced a striking moody portfolio piece that showcases contrast, mood, and storytelling through lighting alone. Improved my control over roughness breakup and emissive lighting balance.',
  },
  {
    id: 'project-03',
    title: 'Sanctum of Roots',
    tagline: 'Level Designer & Sculpting Artist',
    // Replace this SVG with your hero render PNG/JPG:
    // '/assets/projects/sanctum-of-roots/hero-render.jpg'
    coverImage: '/assets/placeholders/sanctum-of-roots.svg',
    coverIsPlaceholder: true,
    role: 'Level Designer & Sculpting Artist',
    duration: '5 Weeks',
    toolsUsed: [
      'Autodesk Maya',
      'ZBrush',
      'Unreal Engine 5',
      'Adobe Photoshop',
    ],
    cardSummary:
      'Ancient overgrown temple ruins sculpted in ZBrush with stylized-realistic foliage and playable traversal paths.',
    description:
      'Sanctum of Roots is an ancient, overgrown temple level designed around exploration and vertical sightlines. Combining mossy stone architecture sculpted in ZBrush with dynamic canopy lighting, the environment leads players naturally from a shaded forest entrance into a sunlit central courtyard.',
    gameplayVideo: {
      // Replace src with '/assets/videos/sanctum-of-roots.mp4' or a YouTube embed URL.
      src: null,
      // Replace poster with '/assets/projects/sanctum-of-roots/video-poster.jpg'
      poster: '/assets/placeholders/sanctum-of-roots.svg',
      isPlaceholder: true,
      caption:
        'Level walkthrough showing player sightlines and foliage wind',
      durationSeconds: 10,
    },
    gallery: [
      {
        // Replace with '/assets/projects/sanctum-of-roots/courtyard.png'
        src: '/assets/placeholders/gallery-placeholder.svg',
        caption: 'Sunlit Courtyard — Leading Lines & Atmosphere',
        isPlaceholder: true,
      },
      {
        // Replace with '/assets/projects/sanctum-of-roots/stone-carvings.png'
        src: '/assets/placeholders/gallery-placeholder.svg',
        caption:
          'High-Poly Stone Carvings & Moss Blending (ZBrush)',
        isPlaceholder: true,
      },
    ],
    designProcess:
      'Designed a top-down level flow map focusing on tension and release between narrow stone corridors and an open courtyard. Sculpted weathered stone pillars and organic roots in ZBrush, baked clean normal maps onto low-poly Maya meshes, and used vertex painting in UE5 to blend moss naturally across ruins.',
    challengesFaced:
      'Keeping natural foliage dense enough to feel wild and overgrown while ensuring clear player navigation so key doorways and stairs remain instantly readable.',
    myContribution:
      'Level layout design, organic and architectural sculpting, retopology and baking, vertex-painted shader setup, foliage dressing, and atmospheric lighting.',
    finalOutcome:
      'Built a playable, atmospheric level that demonstrates both artistic sculpting and practical game level design. Deepened my understanding of player sightlines, foliage optimization, and vertex blending.',
  },
];
