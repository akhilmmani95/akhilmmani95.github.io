const PROJECTS = [
  {
    id: 'k-run',
    title: 'K Run',
    badge: 'Shipped • Play Store',
    badgeType: 'shipped',
    category: 'shipped',
    engine: 'Unity 3D • C#',
    platform: 'Android (Google Play Store) • 60 FPS Target',
    summary:
      'Complete mobile endless runner game designed and shipped from scratch featuring procedural obstacle spawning, leaderboards, in-game reward logic, and Firebase persistence.',
    highlights: [
      'Designed and shipped full game loop from prototype to Google Play Store release.',
      'Implemented leaderboard system, in-game reward logic, and Firebase backend for user data persistence.',
      'Sustained 60 FPS on mid-range Android devices via object pooling, LOD, and disciplined C# memory management.'
    ],
    tags: ['Unity 3D', 'C#', 'Object Pooling', 'Firebase', 'LOD', '60 FPS'],
    links: [{ label: 'Google Play Release (Shipped)', url: null }]
  },
  {
    id: 'pbd-ar',
    title: 'PBD AR – 3D Model Showcase',
    badge: 'Published • iOS & Android',
    badgeType: 'shipped',
    category: 'shipped',
    engine: 'Unity 3D • AR Foundation',
    platform: 'iOS (App Store) & Android (Play Store)',
    summary:
      'Cross-platform AR product viewer using ARKit and ARCore via AR Foundation, powered by dynamic AWS S3 REST API asset streaming and automated CI/CD releases.',
    highlights: [
      'Built cross-platform AR placement and inspection workflows via ARKit/ARCore and AR Foundation.',
      'Architected AWS S3 REST API asset streaming for on-demand 3D model delivery.',
      'Led GitHub CI/CD, TestFlight distribution, Apple App Store, and Google Play Store releases.'
    ],
    tags: ['AR Foundation', 'ARKit / ARCore', 'AWS S3', 'REST APIs', 'GitHub CI/CD', 'TestFlight'],
    links: [{ label: 'App Store & Play Store (Published)', url: null }]
  },
  {
    id: 'virtual-tryon',
    title: 'Virtual Try-On POC (Jewellery & Footwear)',
    badge: 'In Production • Litmus7',
    badgeType: 'shipped',
    category: 'xr',
    engine: 'Unity 3D • URP',
    platform: 'iOS (ARKit) & Android (ARCore)',
    summary:
      'Real-time mobile AR virtual try-on experience for jewellery and footwear built on a modular OOP/SOLID C# architecture and GPU-optimized URP pipeline.',
    highlights: [
      'Developing real-time 3D virtual try-on workflows using ARKit and ARCore tracking.',
      'Architected a scalable Unity C# codebase with OOP and SOLID patterns across iOS and Android.',
      'Optimized rendering pipeline and mobile GPU performance using URP and draw-call reduction.'
    ],
    tags: ['ARKit / ARCore', 'URP', 'SOLID C#', 'Draw Call Batching', 'Mobile AR'],
    links: []
  },
  {
    id: 'oil-rig-vr',
    title: 'Oil Rig VR & Training Metaverse',
    badge: 'Enterprise VR • 72+ FPS',
    badgeType: 'xr',
    category: 'xr',
    engine: 'Unity 3D + Unreal',
    platform: 'Meta Quest 2 / 3 / 3S (Standalone)',
    summary:
      'Gamified, curriculum-based VR safety and operations simulations featuring IK animation, voice assistance, performance scoring, and cross-platform multiplayer.',
    highlights: [
      'Built gamified curriculum modules for Meta Quest 2/3/3S with IK interaction and animation systems.',
      'Integrated voice assistance, scoring logic, and Photon PUN2/Voice multiplayer networking.',
      'Optimized scene rendering (draw calls, LOD, baked lighting) to maintain 72+ FPS on standalone headsets.'
    ],
    tags: ['Meta Quest 2/3/3S', 'Unity + Unreal', 'IK Animation', 'Photon PUN2/Voice', '72+ FPS'],
    links: []
  },
  {
    id: 'iot-ar',
    title: 'IOT AR – Industrial Monitoring',
    badge: 'Industrial AR • Live',
    badgeType: 'shipped',
    category: 'xr',
    engine: 'Unity 3D • C#',
    platform: 'Mobile AR • Node.js / AWS / MQTT',
    summary:
      'Industrial IoT AR monitoring platform displaying real-time sensor telemetry (temperature, pressure, flow) over physical machinery via plane detection and AR anchors.',
    highlights: [
      'Built plane detection and persistent AR anchor overlays for industrial telemetry visualization.',
      'Connected real-time MQTT and REST API telemetry streams to Unity UI dashboards.',
      'Managed Node.js/AWS admin backend integration for live device status monitoring.'
    ],
    tags: ['AR Anchors', 'MQTT', 'REST APIs', 'Node.js / AWS', 'Digital Twin'],
    links: [{ label: 'Visit IOT AR Website', url: 'http://www.iot-ar.com' }]
  },
  {
    id: 'daynext-axyz',
    title: 'Daynext Live / AXYZ Metaverse',
    badge: 'Multiplayer • Live Worlds',
    badgeType: 'xr',
    category: 'xr',
    engine: 'Unity 3D • Photon',
    platform: 'PC / Cross-Platform Multiplayer',
    summary:
      'Real-time multiplayer 3D virtual spaces featuring Photon PUN2 networking, Agora voice/video SDK, Ready Player Me avatars, matchmaking, and RPC state synchronization.',
    highlights: [
      'Implemented multiplayer lobby systems, matchmaking, and room management.',
      'Synchronized avatar locomotion and game state via Photon RPCs.',
      'Integrated Agora voice/video communication and customizable Ready Player Me avatars.'
    ],
    tags: ['Photon PUN2', 'Agora SDK', 'Ready Player Me', 'Matchmaking', 'RPC Sync'],
    links: [
      { label: 'Daynext Studios', url: 'https://daynextstudios.com/' },
      { label: 'AXYZ Metaverse', url: 'https://axyzmetaverse.com/' }
    ]
  },
  {
    id: 'inara-ai',
    title: 'INARA – AI Virtual Fashion Show',
    badge: 'AI / Computer Vision',
    badgeType: 'xr',
    category: 'xr',
    engine: 'Unity Barracuda • C#',
    platform: 'PC • Intel RealSense',
    summary:
      'Real-time full-body pose estimation and avatar rigging pipeline using Unity Barracuda and Intel RealSense depth sensors for an AI-powered virtual fashion show.',
    highlights: [
      'Engineered real-time full-body pose estimation inference inside Unity using Barracuda.',
      'Mapped tracked skeletal joints onto stylized 3D fashion avatars with low latency.',
      'Integrated Intel RealSense camera streams into a smooth production showcase pipeline.'
    ],
    tags: ['Unity Barracuda', 'Intel RealSense', 'Pose Estimation', 'Avatar Rigging', 'AI/ML'],
    links: []
  },
  {
    id: 'medical-vr',
    title: 'Medical VR Training & Enterprise VR',
    badge: 'PC VR • HDRP + Haptics',
    badgeType: 'xr',
    category: 'xr',
    engine: 'Unity HDRP • Quest 2',
    platform: 'PC VR (SenseGloves) & Meta Quest 2',
    summary:
      'High-fidelity PC VR medical simulation featuring HDRP rendering, SenseGloves haptic feedback, and procedural guidance alongside a secure Quest 2 enterprise metaverse.',
    highlights: [
      'Developed PC VR medical training workflows using Unity HDRP for photorealistic lighting.',
      'Integrated SenseGloves haptic feedback and procedural step-by-step surgical guidance.',
      'Built a secure enterprise VR collaboration space on Meta Quest 2 with spatial audio and custom avatars.'
    ],
    tags: ['HDRP', 'SenseGloves Haptics', 'PC VR', 'Meta Quest 2', 'Spatial Audio'],
    links: []
  },
  {
    id: 'eternia',
    title: 'Eternia',
    badge: 'Personal Prototype • 3D',
    badgeType: 'proto',
    category: 'prototype',
    engine: 'Unity 3D • C#',
    platform: 'PC • 3D Action / Adventure',
    summary:
      '3D adventure/action prototype showcasing character locomotion, combat and interaction mechanics, environment traversal, and custom camera controller systems.',
    highlights: [
      'Built third-person character locomotion and smooth camera controller systems.',
      'Implemented combat/interaction hit detection and environment traversal mechanics.',
      'Structured gameplay systems cleanly using modular C# scripts and state-driven logic.'
    ],
    tags: ['Unity 3D', 'C#', 'Locomotion', 'Combat Mechanics', 'Camera Controller'],
    links: []
  },
  {
    id: 'angry-birds-clone',
    title: 'Angry Birds Clone',
    badge: 'Personal Prototype • 2D',
    badgeType: 'proto',
    category: 'prototype',
    engine: 'Unity 2D • C#',
    platform: 'Mobile / PC • 2D Physics',
    summary:
      '2D physics-based trajectory launcher game implementing slingshot mechanics, rigidbody collision destruction, projectile prediction, and level progression.',
    highlights: [
      'Implemented elastic slingshot launch physics and dotted trajectory prediction arc.',
      'Built destructible structures using Unity 2D Rigidbodies and impulse thresholds.',
      'Added multi-level progression and win/loss state evaluation.'
    ],
    tags: ['Unity 2D', 'C#', '2D Physics', 'Trajectory Prediction', 'Level Progression'],
    links: []
  },
  {
    id: 'cube-run',
    title: 'Cube Run',
    badge: 'Personal Prototype • 3D',
    badgeType: 'proto',
    category: 'prototype',
    engine: 'Unity 3D • C#',
    platform: 'Mobile • Arcade Runner',
    summary:
      '3D arcade runner implementing lane and obstacle avoidance, dynamic speed scaling, collision detection, and score tracking with smooth mobile touch controls.',
    highlights: [
      'Implemented responsive mobile swipe/touch input for crisp lane switching.',
      'Built dynamic speed curve scaling and deterministic collision handling.',
      'Added persistent score tracking and clean arcade HUD feedback.'
    ],
    tags: ['Unity 3D', 'C#', 'Touch Input', 'Speed Scaling', 'Score Tracking'],
    links: []
  },
  {
    id: 'color-bump',
    title: 'Color Bump',
    badge: 'Personal Prototype • 3D',
    badgeType: 'proto',
    category: 'prototype',
    engine: 'Unity 3D • C#',
    platform: 'Mobile • Color-Matching Arcade',
    summary:
      '3D color-matching arcade game utilizing dynamic material/shader switching, physics-based obstacle pushing, and level state management.',
    highlights: [
      'Built dynamic material and shader property switching for color-coded hazards.',
      'Tuned 3D Rigidbody interactions for satisfying obstacle pushing physics.',
      'Implemented clean level state management and instant restart flow.'
    ],
    tags: ['Unity 3D', 'C#', 'Shader / Material', '3D Physics', 'State Management'],
    links: []
  },
  {
    id: 'flappy-plane',
    title: 'Flappy Plane',
    badge: 'Personal Prototype • 2D',
    badgeType: 'proto',
    category: 'prototype',
    engine: 'Unity 2D • C#',
    platform: 'Mobile / PC • Endless Flyer',
    summary:
      '2D endless arcade flyer implementing tap-based impulse physics, procedural pipe obstacle generation, object recycling, and high-score persistence.',
    highlights: [
      'Tuned tap-based impulse physics and pitch rotation feedback.',
      'Implemented procedural obstacle spawning backed by object recycling.',
      'Persisted local high scores with instant replay responsiveness.'
    ],
    tags: ['Unity 2D', 'C#', 'Impulse Physics', 'Object Recycling', 'Procedural Gen'],
    links: []
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    badge: 'Personal Prototype • Strategy',
    badgeType: 'proto',
    category: 'prototype',
    engine: 'Unity • C#',
    platform: 'Cross-Platform • Board Game',
    summary:
      'Classic strategy board game implementing grid state validation, win-condition algorithms, turn-based game loop, and responsive UI.',
    highlights: [
      'Implemented clean grid state validation and win/draw evaluation algorithms.',
      'Built a deterministic turn-based game loop with responsive Unity UI scaling.'
    ],
    tags: ['Unity', 'C#', 'Turn-Based Loop', 'Grid Algorithms', 'Responsive UI'],
    links: []
  }
];

function renderProjects(filter = 'all') {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? PROJECTS
    : filter === 'shipped'
      ? PROJECTS.filter((p) => p.category === 'shipped' || p.badgeType === 'shipped')
      : PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = filtered.map((project) => {
    const badgeClass =
      project.badgeType === 'shipped'
        ? 'is-shipped'
        : project.badgeType === 'xr'
          ? 'is-xr'
          : 'is-proto';

    const primaryExternal = project.links.find((l) => l.url);

    return `
      <article class="project-card" data-category="${project.category}">
        <div>
          <div class="project-top">
            <span class="project-badge ${badgeClass}">${project.badge}</span>
            <span class="engine-tag">${project.engine}</span>
          </div>
          <h3>${project.title}</h3>
          <div class="project-platform">${project.platform}</div>
          <p class="project-desc">${project.summary}</p>
          <div class="project-tags">
            ${project.tags.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join('')}
          </div>
        </div>
        <div class="project-footer">
          <button type="button" class="inspect-btn" data-project-id="${project.id}">
            Inspect Specs &rarr;
          </button>
          ${
            primaryExternal
              ? `<a href="${primaryExternal.url}" target="_blank" rel="noopener noreferrer" class="ext-link">Live Link &#8599;</a>`
              : `<span class="engine-tag">Resume Build</span>`
          }
        </div>
      </article>
    `;
  }).join('');
}

function setupProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter);
    });
  });
}

function setupProjectModal() {
  const grid = document.getElementById('projects-grid');
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!grid || !modal || !closeBtn) return;

  const metaEl = document.getElementById('modal-meta');
  const titleEl = document.getElementById('modal-title');
  const summaryEl = document.getElementById('modal-summary');
  const highlightsEl = document.getElementById('modal-highlights');
  const tagsEl = document.getElementById('modal-tags');
  const linksEl = document.getElementById('modal-links');

  function openModal(project) {
    const badgeClass =
      project.badgeType === 'shipped'
        ? 'is-shipped'
        : project.badgeType === 'xr'
          ? 'is-xr'
          : 'is-proto';

    metaEl.innerHTML = `
      <span class="project-badge ${badgeClass}">${project.badge}</span>
      <span class="project-badge">${project.engine}</span>
      <span class="project-badge">${project.platform}</span>
    `;
    titleEl.textContent = project.title;
    summaryEl.textContent = project.summary;
    highlightsEl.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join('');
    tagsEl.innerHTML = project.tags.map((t) => `<span class="pill pill-accent">${t}</span>`).join('');

    const actionableLinks = project.links.filter((l) => l.url);
    if (actionableLinks.length > 0) {
      linksEl.innerHTML = actionableLinks
        .map(
          (l) =>
            `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${l.label} &#8599;</a>`
        )
        .join('');
    } else {
      linksEl.innerHTML = `<a href="#contact" class="btn btn-secondary" id="modal-contact-link">Request Demo / Code Walkthrough</a>`;
      const contactLink = document.getElementById('modal-contact-link');
      if (contactLink) {
        contactLink.addEventListener('click', closeModal);
      }
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  grid.addEventListener('click', (event) => {
    const btn = event.target.closest('.inspect-btn');
    if (!btn) return;
    const project = PROJECTS.find((p) => p.id === btn.dataset.projectId);
    if (project) openModal(project);
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function setupNavigation() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}

function setupCopyEmail() {
  const copyBtn = document.getElementById('copy-email-hero');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || 'akhilmmani2011@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard`);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

function initBackgroundCanvas() {
  if (typeof THREE === 'undefined') return;
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 120;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const count = 420;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 280;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 180;

    const isEmerald = i % 2 === 0;
    colors[i * 3] = isEmerald ? 0.06 : 0.22;
    colors[i * 3 + 1] = isEmerald ? 0.72 : 0.74;
    colors[i * 3 + 2] = isEmerald ? 0.5 : 0.97;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 1.6,
    vertexColors: true,
    transparent: true,
    opacity: 0.7
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    points.rotation.y += 0.00055;
    points.rotation.x += 0.0002;
    renderer.render(scene, camera);
  }
  animate();
}

function initHeroViewport() {
  if (typeof THREE === 'undefined') return;
  const stage = document.getElementById('hero-viewport');
  if (!stage) return;

  const width = stage.clientWidth || 420;
  const height = stage.clientHeight || 300;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 0.4, 4.4);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  stage.appendChild(renderer.domElement);

  const group = new THREE.Group();
  scene.add(group);

  // Outer spatial wireframe icosahedron
  const outerGeo = new THREE.IcosahedronGeometry(1.38, 1);
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.42
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  group.add(outerMesh);

  // Inner torus knot representing real-time 3D rendering
  const innerGeo = new THREE.TorusKnotGeometry(0.68, 0.2, 96, 16);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x052e22,
    metalness: 0.45,
    roughness: 0.28,
    wireframe: true
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  group.add(innerMesh);

  // Subtle floor grid inside the engine viewport
  const gridHelper = new THREE.GridHelper(6, 12, 0x10b981, 0x1e293b);
  gridHelper.position.y = -1.6;
  scene.add(gridHelper);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
  keyLight.position.set(3, 4, 4);
  const fillLight = new THREE.DirectionalLight(0x10b981, 1.1);
  fillLight.position.set(-3, -2, 3);
  scene.add(ambientLight, keyLight, fillLight);

  let targetRotX = 0.2;
  let targetRotY = 0.4;

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    targetRotY = nx * 1.1;
    targetRotX = ny * 0.65;
  });

  const wireBtn = document.getElementById('toggle-wireframe');
  const resetBtn = document.getElementById('reset-camera');

  if (wireBtn) {
    wireBtn.addEventListener('click', () => {
      const next = !innerMat.wireframe;
      innerMat.wireframe = next;
      wireBtn.classList.toggle('is-active', next);
      wireBtn.setAttribute('aria-pressed', String(next));
      wireBtn.textContent = next ? 'Wireframe' : 'Shaded';
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      targetRotX = 0.2;
      targetRotY = 0.4;
      group.rotation.set(0, 0, 0);
    });
  }

  window.addEventListener('resize', () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  function animate() {
    requestAnimationFrame(animate);
    innerMesh.rotation.y += 0.008;
    innerMesh.rotation.x += 0.004;
    outerMesh.rotation.y -= 0.003;

    group.rotation.y += (targetRotY - group.rotation.y) * 0.06;
    group.rotation.x += (targetRotX - group.rotation.x) * 0.06;
    renderer.render(scene, camera);
  }
  animate();
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderProjects('all');
  setupProjectFilters();
  setupProjectModal();
  setupNavigation();
  setupCopyEmail();
  initBackgroundCanvas();
  initHeroViewport();
});
