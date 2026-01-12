import * as THREE from 'three';

class HeroEngine {
  constructor() {
    this.ui = {
      viewport: document.getElementById('hero-viewport'),
      canvasContainer: document.getElementById('canvas-container'),
      scrambleTargets: document.querySelectorAll('.scramble-target'),
      headlineLines: document.querySelectorAll('.hero-headline .line-wrapper'),
      immersiveMsgs: document.querySelectorAll('.immersive-msg'),
      resolution: document.querySelector('.hero-resolution'),
      scrollTrigger: document.querySelector('.scroll-trigger'),
      audioToggle: document.getElementById('audio-toggle'),
      audioLabel: document.getElementById('audio-label'),
      audioBars: document.querySelectorAll('.bar'),
      cursor: document.getElementById('custom-cursor'), // Halo
      hudCoords: document.getElementById('hud-coords'),
      trailCanvas: document.getElementById('cursor-trail'),

      // SECTION 02 ELEMENTS
      principleLayer: document.querySelector('.layer-principle'),
      pBlocks: [
        document.querySelector('.block-thesis'),
        document.querySelector('.block-argument'),
        document.querySelector('.block-closing')
      ],

      // SECTION 03 ELEMENTS
      capabilitiesLayer: document.querySelector('.layer-capabilities'),
      hTrack: document.querySelector('.h-track'),

      // OMNI-NAV
      omniNav: document.querySelector('.omni-nav'),
      omniProgress: document.getElementById('omni-progress-bar'),
      omniNeedle: document.getElementById('omni-needle'),
      omniItems: document.querySelectorAll('.omni-item'),

      // SECTION 04
      workflowLayer: document.querySelector('.layer-workflow'),
      scannerReal: document.getElementById('scanner-real'),
      scannerBar: document.getElementById('scanner-bar'),

      // SECTION 05
      projectsLayer: document.getElementById('projects-section'),
      pCards: document.querySelectorAll('.project-card'),
      portal: document.getElementById('project-portal'),
      portalFrame: document.getElementById('portal-frame'),
      portalScroll: document.getElementById('portal-scroll-container'),
      portalLoader: document.querySelector('.portal-loader'),
      closePortalBtn: document.getElementById('close-portal'),
      projectBtns: document.querySelectorAll('.prj-open-btn'),
      endTrigger: document.getElementById('portal-end-trigger'),
      securityAlert: document.getElementById('portal-security-alert'),
      foundersLayer: document.getElementById('founders-section'),
      monolith3D: document.querySelector('.monolith-3d'),
      uplinkLayer: document.getElementById('uplink-section'),
      terminalLayer: document.getElementById('terminal-section'),
      dashCells: document.querySelectorAll('.dash-cell'),
      crossH: document.querySelector('.cross-h'),
      crossV: document.querySelector('.cross-v'),
      shutdownBtn: document.getElementById('shutdown-btn'),
      ringProgress: document.getElementById('ring-progress'),

      // SYSTEM BOOT & PROTOCOL ELEMENTS
      systemBoot: document.getElementById('system-boot'),
      bootBar: document.querySelector('.boot-bar-fill'),
      bootPercent: document.getElementById('boot-percent'),
      protocolOverlay: document.getElementById('audio-protocol'),
      btnAudioAccept: document.getElementById('btn-audio-accept'),
      btnAudioDeny: document.getElementById('btn-audio-deny'),

      // NEW AUDIO UI
      audioSwitchLed: document.getElementById('audio-switch-led'),

      // CONTACT OVERLAY (TACTICAL)
      contactOverlay: document.getElementById('contact-protocol'),
      btnCloseContact: document.getElementById('btn-close-contact'),
      contactForm: document.getElementById('overlay-form')
    };

    this.state = {
      progress: 0,
      targetProgress: 0, // Kept for scroll logic
      time: 0, // Kept for animation
      mouse: { x: 0, y: 0 }, // Raw mouse coordinates
      rawMouse: { x: window.innerWidth / 2, y: window.innerHeight / 2 }, // Kept for cursor trailing
      cursorPos: { x: window.innerWidth / 2, y: window.innerHeight / 2 }, // Kept for cursor trailing
      trailHistory: [], // Kept for cursor trailing
      audioActive: false, // Kept for audio toggle
      currentProjectId: "01", // Kept for project navigation
      portalSessionId: 0, // Track loads within a single project session
      terminalActive: false, // For entry effects
      isShuttingDown: false,
      shutdownProgress: 0,
      rafPending: false, // Throttling flag for mousemove

      // AUDIO STATE
      audioAllowed: false,
      audioSource: null,
      analyser: null,
      dataArray: null,

      // HYPER-DRIVE STATE
      isWarping: false
    };

    // Trail Config
    this.trailCtx = this.ui.trailCanvas ? this.ui.trailCanvas.getContext('2d') : null;

    this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    this.curve = null;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.particles = null;
    this.dust = null;

    // Audio Context
    this.audioCtx = null;
    this.oscillators = [];

    this.init();
  }

  init() {
    console.log("SYSTEM STATUS: CORE_UPDATED_V2.5 // DASHBOARD_EXPANSION");
    this.initThreeJS(); // Still init visuals immediately behind curtain

    // START SYSTEM BOOT SEQUENCE
    this.initSystemBoot();

    this.initPortalEvents(); // Initialize portal listeners
    this.initUplinkLogic(); // Initialize form logic
    this.initOverlayTelemetry(); // Initialize Modal form (New)
    this.initTerminalLogic(); // MISSION_DASHBOARD_INIT
    this.initShutdownProtocol(); // THE_SINGULARITY_EXIT

    this.animate();

    window.addEventListener('scroll', () => this.onScroll(), { passive: true });
    window.addEventListener('resize', () => {
      this.onResize();
      if (this.ui.trailCanvas) {
        this.ui.trailCanvas.width = window.innerWidth;
        this.ui.trailCanvas.height = window.innerHeight;
      }
    }, { passive: true });

    // MOUSE LOGIC (Cursor + HUD)
    window.addEventListener('mousemove', (e) => {
      // Raw coords for Cursor (kept for trailing)
      this.state.rawMouse.x = e.clientX;
      this.state.rawMouse.y = e.clientY;

      // Push history for trail
      this.state.trailHistory.push({ x: e.clientX, y: e.clientY });
      if (this.state.trailHistory.length > 20) this.state.trailHistory.shift();

      // Update current mouse position for HUD/Tilt logic
      this.state.mouse.x = e.clientX;
      this.state.mouse.y = e.clientY;

      // Normalized for ThreeJS (kept for ThreeJS interaction)
      // This is a separate mouse object for ThreeJS specific calculations
      if (this.particles && this.particles.material.uniforms.mouse) {
        this.particles.material.uniforms.mouse.value.x = (e.clientX / window.innerWidth) * 2 - 1;
        this.particles.material.uniforms.mouse.value.y = -(e.clientY / window.innerHeight) * 2 + 1;
      }

      // 1. RAW INPUT - ZERO LATENCY (Direct Hardware Map)
      // 1. RAW INPUT - ZERO LATENCY (Handled in animate for consistency, but lerp removed)
      // Removed direct transform here to prevent jitter with animate loop

      // 2. THROTTLE HEAVY CALCULATIONS ONLY (HUD, 3D Tilt)
      if (!this.state.rafPending) {
        this.state.rafPending = true;
        requestAnimationFrame(() => {
          this.syncTechnicalHUD();
          this.state.rafPending = false;
        });
      }
    }, { passive: true });

    // TRIGGER/CLICK STATE
    window.addEventListener('mousedown', () => {
      if (this.ui.cursor) this.ui.cursor.classList.add('clicking');
    });
    window.addEventListener('mouseup', () => {
      if (this.ui.cursor) this.ui.cursor.classList.remove('clicking');
    });

    // VIRTUAL SCROLL (Wheel Hijack) - Guarantees flight
    // We mix native scroll with virtual to ensure robustness z-index blockers
    // VIRTUAL SCROLL (Wheel Hijack)
    window.addEventListener('wheel', (e) => {
      // Base Sensitivity - Cinematic Precision (Ultra-Smooth)
      // Ajustado para 0.00016 para bater 4 voltas até a frase base
      let sensitivity = 0.0005;

      // NARRATIVE FRICTION (Section 01 Dilation)
      // Increased range and friction for Intro Messages (Estrutura Clara / Interface Inevitável)
      if (this.state.targetProgress < 1.2) {
        sensitivity *= 0.35;
      }

      let newTarget = this.state.targetProgress + (e.deltaY * sensitivity);
      // CRITICAL FIX: UPDATED MAX SCROLL TO 16.0 TO REACH TERMINAL
      this.state.targetProgress = Math.max(0, Math.min(16.0, newTarget));
    }, { passive: true });


    // Magnet Logic (Active state) & Glitch Hover
    // GLOBAL HOVER DELEGATION (Robust State Machine)
    let isHovering = false;

    // ... (Keep existing hover logic if inside range, or just replace block carefully)

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('a, button, .audio-control-container, .word, .intro-logo');
      if (target) {
        if (!isHovering) {
          isHovering = true;
          this.ui.cursor.classList.add('active');
          this.playHoverSound();
          if (target.classList.contains('word')) this.glitchText(target);
        }
      } else {
        if (isHovering) {
          isHovering = false;
          this.ui.cursor.classList.remove('active');
        }
      }
    });

    // Audio Click
    if (this.ui.audioToggle) {
      this.ui.audioToggle.addEventListener('click', () => this.toggleAudio());
    }

    // Nav Click & Hudson Sync
    if (this.ui.omniItems) {
      const totalMax = 16.0; // ERROR FIX: Also update Nav Click Max
      this.ui.omniItems.forEach(item => {
        const target = parseFloat(item.dataset.target);
        const topPct = (target / totalMax) * 100;
        item.style.top = `${topPct}%`;

        item.addEventListener('click', () => {
          if (!isNaN(target)) {
            // TACTICAL NAV: HYPER-DRIVE
            this.engageHyperDrive(target);
          }
        });
      });
    }

    // Contact Triggers (Global & Card 4)
    document.querySelectorAll('[data-action="contact"], .cap-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        // OPTION A: OVERLAY OS (No Scroll)
        this.openContactProtocol();
      });
    });

    if (this.ui.btnCloseContact) {
      this.ui.btnCloseContact.addEventListener('click', () => this.closeContactProtocol());
    }

    // Close on background click
    window.addEventListener('click', (e) => {
      if (e.target === this.ui.contactOverlay) this.closeContactProtocol();
    });

    // Project Portal Logic
    this.projectData = {
      "01": { name: "PLENA SAÚDE", url: "https://694b6ee8ba8931a1150836f1--sage-centaur-47a08f.netlify.app/" },
      "02": { name: "FINFLOW", url: "https://694b6ee8ba8931a1150836f1--sage-centaur-47a08f.netlify.app/" },
      "03": { name: "NEOESTATE", url: "https://694b6ee8ba8931a1150836f1--sage-centaur-47a08f.netlify.app/" }
    };

    if (this.ui.projectBtns) {
      this.ui.projectBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          console.log("PROJECT CLICK DETECTED"); // DEBUG
          const id = btn.getAttribute('data-project-id');
          this.openPortal(id);
        });
      });
    }

    if (this.ui.closePortalBtn) {
      this.ui.closePortalBtn.addEventListener('click', () => this.closePortal());
    }

    // Modal Internal Scroll is now handled by the iframe itself (Armored)
    // No more detection needed for end-trigger fade in this mode.

    // Modal Buttons
    const btnPrev = document.querySelector('.btn-prev');
    const btnNext = document.querySelector('.btn-next');

    if (btnPrev) btnPrev.addEventListener('click', () => {
      let prevId = parseInt(this.state.currentProjectId) - 1;
      if (prevId < 1) prevId = 3; // Loop back to max
      const idStr = prevId.toString().padStart(2, '0');
      this.openPortal(idStr);
    });

    if (btnNext) btnNext.addEventListener('click', () => {
      let nextId = parseInt(this.state.currentProjectId) + 1;
      if (nextId > 3) nextId = 1; // Loop back to 01
      const idStr = nextId.toString().padStart(2, '0');
      this.openPortal(idStr);
    });

    // Iframe Interaction Detection (The Blur Trick)
    // Detects when user clicks inside the shielded iframe
    window.addEventListener('blur', () => {
      if (this.ui.portal && this.ui.portal.classList.contains('active')) {
        if (document.activeElement === this.ui.portalFrame) {
          this.showSecurityAlert();
        }
      }
    });

    // Auto-Refocus on HUDs to ensure the next iframe click is detected
    const huds = document.querySelectorAll('.portal-hud-top, .portal-hud-bottom');
    huds.forEach(hud => {
      hud.addEventListener('mouseenter', () => window.focus());
      hud.addEventListener('mousemove', () => {
        if (document.activeElement !== window) window.focus();
      });
    });
  }

  openPortal(id) {
    const data = this.projectData[id];
    if (!data) return;
    this.state.currentProjectId = id;

    // 1. Set Info
    document.getElementById('portal-current-id').innerText = `PRJ_${id}`;
    document.getElementById('portal-current-name').innerText = data.name;

    // 2. Clear previous frame
    this.ui.portalFrame.src = "about:blank";
    this.ui.portalFrame.classList.remove('loaded');

    // 3. Open UI
    this.ui.portal.classList.add('active');
    this.ui.portalLoader.style.opacity = "1";
    this.ui.portalLoader.style.display = "flex";

    // 4. Load iFrame
    this.state.portalSessionId = 0;
    this.ui.portalFrame.onload = () => {
      this.state.portalSessionId++;
      if (this.state.portalSessionId === 1) {
        this.ui.portalLoader.style.opacity = "0";
        setTimeout(() => {
          this.ui.portalLoader.style.display = "none";
          this.ui.portalFrame.classList.add('loaded');
        }, 500);
      }
    };
    setTimeout(() => { this.ui.portalFrame.src = data.url; }, 500);
  }

  showSecurityAlert() {
    if (!this.ui.securityAlert || this.ui.securityAlert.classList.contains('active')) return;
    this.ui.securityAlert.classList.add('active');
    setTimeout(() => {
      this.ui.securityAlert.classList.remove('active');
      // Force focus back to main window after the alert to re-prime the detector
      window.focus();
    }, 2500);
  }

  closePortal() {
    this.ui.portal.classList.remove('active');
    this.ui.portalFrame.src = "about:blank";
  }

  playHoverSound() {
    // Safety check: Audio must be active AND Context running
    if (!this.state.audioActive || !this.audioCtx || this.audioCtx.state !== 'running') return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, this.audioCtx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.02, this.audioCtx.currentTime); // Lower volume
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.05);
    } catch (e) {
      console.warn("Audio glitch:", e);
    }
  }

  glitchText(element) {
    if (element.dataset.glitching) return;
    element.dataset.glitching = "true";
    const original = element.getAttribute('data-value') || element.innerText;
    let count = 0;

    const interval = setInterval(() => {
      element.innerText = original.split("").map((char, index) => {
        if (Math.random() < 0.3) return this.chars[Math.floor(Math.random() * this.chars.length)];
        return char;
      }).join("");

      count++;
      if (count > 5) { // Stop after 5 frames (very fast)
        clearInterval(interval);
        element.innerText = original;
        element.dataset.glitching = "";
      }
    }, 50);
  }

  // --- TACTICAL MODULES (HYPER-DRIVE & CONTACT) ---

  engageHyperDrive(targetIndex) {
    if (this.state.isWarping) return;
    this.state.isWarping = true;

    // 1. VISUAL: WARP SPEED
    document.body.classList.add('warp-active');

    // 2. AUDIO MOD (If active)
    // if (this.state.audioActive) ... (Implementation for later)

    // 3. LOGIC: FAST LERP
    // We hack the movement physics for 1 second
    const startProgress = this.state.progress;
    const distance = targetIndex - startProgress;
    const startTime = performance.now();
    const duration = 1200; // 1.2s warp

    const animateWarp = (time) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing: Quintic InOut
      // t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
      const t = progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      this.state.progress = startProgress + (distance * t);
      this.state.targetProgress = this.state.progress; // Sync target to avoid snap-back

      if (progress < 1) {
        requestAnimationFrame(animateWarp);
      } else {
        // LANDING
        this.state.progress = targetIndex;
        this.state.targetProgress = targetIndex;
        document.body.classList.remove('warp-active');
        this.state.isWarping = false;
      }
    };

    requestAnimationFrame(animateWarp);
  }

  openContactProtocol() {
    if (this.ui.contactOverlay) {
      // MODAL ENGINE V2.0 RESET (Fresh State)
      ['me-view-loading', 'me-view-success'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('active');
      });

      // Reset Inputs
      ['me-name', 'me-email', 'me-project'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.value = ''; el.style.borderColor = 'rgba(255,255,255,0.1)'; }
      });

      // Reset Telemetry Visuals
      const fill = document.getElementById('me-fill');
      const pct = document.getElementById('me-pct');
      const led = document.getElementById('me-led');
      const btn = document.getElementById('me-btn-submit');

      if (fill) fill.style.width = '0%';
      if (pct) pct.innerText = 'DATA: 0%';
      if (led) { led.classList.remove('on'); led.classList.add('off'); }
      if (btn) btn.style.opacity = '0.7';

      // Activate Modal
      this.ui.contactOverlay.classList.add('active');
      document.body.classList.add('silent-mode-active');
    }
  }

  closeContactProtocol() {
    if (this.ui.contactOverlay) {
      this.ui.contactOverlay.classList.remove('active');
      document.body.classList.remove('silent-mode-active');
    }
  }

  // --- AUDIO & BOOT SYSTEM (METODO-HARD) ---

  initSystemBoot() {
    // 1. Simulate Loading Process (METODO-HARD: 3000ms fixed)
    let loaded = 0;
    const duration = 3000;
    const intervalTime = 30;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const interval = setInterval(() => {
      loaded += increment;
      if (loaded > 100) loaded = 100;

      // Update UI (Round for display)
      const displayVal = Math.floor(loaded);
      if (this.ui.bootBar) this.ui.bootBar.style.width = `${displayVal}%`;
      if (this.ui.bootPercent) this.ui.bootPercent.innerText = `${displayVal}%`;

      // Completion
      if (loaded >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          // 2. Hide Boot Screen (Curtain Up)
          if (this.ui.systemBoot) this.ui.systemBoot.classList.add('boot-complete');

          // 3. Show Audio Protocol (Delay for curtain effect)
          setTimeout(() => {
            this.showAudioProtocol();
          }, 800);
        }, 500);
      }
    }, intervalTime);
  }

  showAudioProtocol() {
    if (this.ui.protocolOverlay) {
      this.ui.protocolOverlay.classList.add('active');
      document.body.classList.add('silent-mode-active'); // METODO-HARD: Silent Mode

      // Bind Events (Once)
      // Option B Logic: Mute vs Expand
      this.ui.btnAudioAccept.onclick = () => this.handleProtocolDecision(true);
      this.ui.btnAudioDeny.onclick = () => this.handleProtocolDecision(false);
    }
  }

  handleProtocolDecision(accepted) {
    // Hide Protocol Overlay
    this.ui.protocolOverlay.classList.remove('active');
    document.body.classList.remove('silent-mode-active'); // METODO-HARD: Restoration

    if (accepted) {
      // User accepted: Prepare Audio Context
      this.state.audioAllowed = true;
      this.initAudioSpace();

      // FEEDBACK: WAITING FOR SCROLL (Yellow LED)
      if (this.ui.audioSwitchLed) {
        this.ui.audioSwitchLed.style.backgroundColor = "#ffdd00";
        this.ui.audioSwitchLed.classList.remove('active');
      }
      if (this.ui.audioLabel) this.ui.audioLabel.innerText = "[ ⚠ AGUARDANDO INPUT DE SCROLL... ]";

      // Wait for first scroll to play (Browser Autoplay Policy)
      const scrollPlayHandler = () => {
        if (this.audioCtx && this.state.audioActive) {
          if (this.audioElement && this.audioElement.paused) {
            this.audioElement.play().then(() => {
              this.state.audioActive = true;

              // FEEDBACK: ACTIVE (Green/Red LED)
              if (this.ui.audioSwitchLed) {
                this.ui.audioSwitchLed.style.backgroundColor = ""; // Clear inline
                this.ui.audioSwitchLed.classList.add('active');
              }
              if (this.ui.audioLabel) this.ui.audioLabel.innerText = "[ ▶ EXECUTANDO: DEEP_FOCUS_PROTOCOL.MP3 // 128KBPS STEREO ]";

              this.ui.audioBars.forEach(b => b.style.animation = "none"); // JS Visualizer takes over
            }).catch(e => console.log("Audio Autoplay Blocked:", e));
          }
        }
        window.removeEventListener('scroll', scrollPlayHandler);
        window.removeEventListener('wheel', scrollPlayHandler);
      };

      // Add one-time listeners
      window.addEventListener('scroll', scrollPlayHandler, { once: true, passive: true });
      window.addEventListener('wheel', scrollPlayHandler, { once: true, passive: true });

    } else {
      // User Denied
      this.state.audioAllowed = false;
      this.state.audioActive = false;
      if (this.ui.audioLabel) this.ui.audioLabel.innerText = "[ 🔇 MÓDULO_DE_SOM: OFF // CLIQUE PARA ATIVAR ]";
      if (this.ui.audioSwitchLed) {
        this.ui.audioSwitchLed.classList.remove('active');
        this.ui.audioSwitchLed.style.backgroundColor = "";
      }
    }
  }

  initAudioSpace() {
    if (this.audioCtx) return; // Already inited

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.audioCtx = new AudioContext();

    // Create Audio Element
    this.audioElement = new Audio('./assets/projects/bg_audio.mp3');
    this.audioElement.loop = true;
    this.audioElement.volume = 0.5;

    // Create Source & Graph
    this.state.audioSource = this.audioCtx.createMediaElementSource(this.audioElement);
    this.state.analyser = this.audioCtx.createAnalyser();
    this.state.analyser.fftSize = 64; // Low res for 5 bars
    this.state.dataArray = new Uint8Array(this.state.analyser.frequencyBinCount);

    this.state.audioSource.connect(this.state.analyser);
    this.state.analyser.connect(this.audioCtx.destination);

    // Set flag but don't play yet (waiting for scroll trigger)
    this.state.audioActive = true;
  }

  updateAudioVisualizer() {
    if (!this.state.analyser || !this.state.audioActive || this.audioElement.paused) {
      if (this.ui.audioBars) this.ui.audioBars.forEach(bar => bar.style.height = '2px');
      return;
    }

    this.state.analyser.getByteFrequencyData(this.state.dataArray);

    // Map frequency bins to 5 bars
    const getAvg = (start, end) => {
      let sum = 0;
      for (let i = start; i <= end; i++) sum += this.state.dataArray[i];
      return sum / (end - start + 1);
    };

    const levels = [
      getAvg(0, 2),   // Bass
      getAvg(3, 5),   // Low-Mid
      getAvg(6, 10),  // Mid
      getAvg(11, 18), // High-Mid
      getAvg(19, 31)  // Treble
    ];

    this.ui.audioBars.forEach((bar, i) => {
      const val = levels[i] || 0;
      const pct = 10 + (val / 255) * 90;
      bar.style.height = `${pct}%`;
    });
  }

  toggleAudio() {
    if (!this.audioCtx) {
      // First activation (User denied initially)
      this.initAudioSpace();
      this.handleProtocolDecision(true); // Treat as manual accept
      // Force play immediately since this is a click interaction
      this.audioElement.play().then(() => {
        if (this.ui.audioSwitchLed) this.ui.audioSwitchLed.classList.add('active');
        if (this.ui.audioLabel) this.ui.audioLabel.innerText = "[ ▶ EXECUTANDO: DEEP_FOCUS_PROTOCOL.MP3 // 128KBPS STEREO ]";
      });
      return;
    }

    if (this.audioElement.paused) {
      // Resume
      this.audioElement.play();
      this.state.audioActive = true;
      if (this.ui.audioLabel) this.ui.audioLabel.innerText = "[ ▶ EXECUTANDO: DEEP_FOCUS_PROTOCOL.MP3 // 128KBPS STEREO ]";
      if (this.ui.audioSwitchLed) this.ui.audioSwitchLed.classList.add('active');
    } else {
      // Pause
      this.audioElement.pause();
      this.state.audioActive = false;
      if (this.ui.audioLabel) this.ui.audioLabel.innerText = "[ ⏸ MÓDULO_DE_SOM: PAUSADO // CLIQUE PARA RESUMIR ]";
      if (this.ui.audioSwitchLed) this.ui.audioSwitchLed.classList.remove('active');
    }
  }

  initThreeJS() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x000000, 0.002); // Pitch black fog for deep space

    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 3000);

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5)); // Optimized limit
    this.ui.canvasContainer.appendChild(this.renderer.domElement);

    // --- GALAXY CURVE PATH ---
    this.curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 100),
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-50, 20, -400),
      new THREE.Vector3(50, -20, -900),
      new THREE.Vector3(0, 0, -1500) // Longer path
    ]);

    // 1. MAIN GALAXY (Deep Space)
    this.createGalaxy();

    // 2. MICRO-DEBRIS (Interactive Dust - Option B)
    this.createDust();

    // 3. INFINITE STARS (Attached to Camera)
    this.createInfiniteStars();
  }

  createInfiniteStars() {
    const geometry = new THREE.BufferGeometry();
    const count = 3000;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Sphere around camera radius 200-500
      const r = 400 + Math.random() * 400;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = r * Math.cos(phi);
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      size: 1.5,
      color: 0xffffff,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const stars = new THREE.Points(geometry, material);
    this.camera.add(stars); // ATTACH TO CAMERA
    this.scene.add(this.camera); // Ensure camera is in scene
  }

  createGalaxy() {
    const geometry = new THREE.BufferGeometry();
    const count = 7000; // Optimized density
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    // Config
    const branches = 4;
    const radiusMax = 800;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r = Math.random() * radiusMax;
      const spin = r * 0.005; // Spin factor

      // Spiral Arm Angle
      const branchAngle = ((i % branches) / branches) * Math.PI * 2;

      // Randomness (scattering from arm core)
      // Power function concentrates stars in center
      const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 150;
      const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 150;
      const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 150;

      positions[i3] = Math.cos(branchAngle + spin) * r + randomX;
      positions[i3 + 1] = randomY * 1.5; // Flattened but with volume
      positions[i3 + 2] = Math.sin(branchAngle + spin) * r + randomZ - 600; // Z-depth

      // COLOR: Cinematic Cold (Ice / Cyan / Deep Blue)
      const colorInside = new THREE.Color('#e0f0ff'); // Ice White
      const colorOutside = new THREE.Color('#002244'); // Deep Space Blue

      const mixedColor = colorInside.clone();
      mixedColor.lerp(colorOutside, r / radiusMax);

      colors[i3] = mixedColor.r;
      colors[i3 + 1] = mixedColor.g;
      colors[i3 + 2] = mixedColor.b;

      sizes[i] = Math.random() * 2.5;

      // Random phase for twinkle
      // Use size attribute as a proxy for random speed or add new attribute
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Shader (Circles + Twinkle)
    const material = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color(0xffffff) },
        uTime: { value: 0 }
      },
      vertexShader: `
            uniform float uTime;
            attribute float size;
            varying vec3 vColor;
            void main() {
                vColor = color;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                
                // Twinkle Logic
                float twinkle = sin(uTime * 2.0 + position.x);
                float scale = size * (1.0 + twinkle * 0.3); // Pulse size
                
                gl_PointSize = scale * (400.0 / -mvPosition.z);
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
      fragmentShader: `
            varying vec3 vColor;
            void main() {
                float r = distance(gl_PointCoord, vec2(0.5));
                if (r > 0.5) discard;
                float glow = 1.0 - (r * 2.0);
                glow = pow(glow, 2.0); 
                gl_FragColor = vec4(vColor, glow); 
            }
        `,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      transparent: true,
      vertexColors: true
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }

  createDust() {
    // Foreground floating particles (FIXED: ShaderMaterial for Circles)
    const geometry = new THREE.BufferGeometry();
    const count = 1000; // Optimized count
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 300;
      positions[i3 + 1] = (Math.random() - 0.5) * 300;
      positions[i3 + 2] = (Math.random() * 300) - 100;

      sizes[i] = Math.random() * 1.5;

      // Subtle Blue/Grey
      colors[i3] = 0.6;
      colors[i3 + 1] = 0.7;
      colors[i3 + 2] = 0.8;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Shader Material for Soft Circles
    const material = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color(0xffffff) },
        uTime: { value: 0 }
      },
      vertexShader: `
          uniform float uTime;
          attribute float size;
          varying vec3 vColor;
          void main() {
              vColor = color;
              vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
              
              // Gentle float pulse
              float floatY = sin(uTime + position.x * 0.1) * 2.0;
              
              gl_PointSize = size * (300.0 / -mvPosition.z);
              gl_Position = projectionMatrix * (mvPosition + vec4(0.0, floatY, 0.0, 0.0));
          }
        `,
      fragmentShader: `
          varying vec3 vColor;
          void main() {
              float r = distance(gl_PointCoord, vec2(0.5));
              if (r > 0.5) discard;
              gl_FragColor = vec4(vColor, 0.4); 
          }
        `,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      transparent: true,
      vertexColors: true
    });

    this.dust = new THREE.Points(geometry, material);
    this.scene.add(this.dust);
  }

  createCoreHelix() {
    // FORCE VISIBILITY: BIG CYAN PARTICLES
    const geometry = new THREE.BufferGeometry();
    const count = 1500; // More particles
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Helix Shape
      const radius = 15 + Math.random() * 30;
      const theta = Math.random() * Math.PI * 8; // More spirals
      const y = (Math.random() - 0.5) * 200; // Taller

      positions[i3] = radius * Math.cos(theta);
      positions[i3 + 1] = y;
      positions[i3 + 2] = radius * Math.sin(theta); // Centered Z

      // Cyan & White Force
      const isCyan = Math.random() > 0.3;
      colors[i3] = isCyan ? 0.0 : 1.0;     // R
      colors[i3 + 1] = isCyan ? 1.0 : 1.0; // G
      colors[i3 + 2] = 1.0;                // B
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 3.5, // BIG SIZE
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.8, // HIGH OPACITY BASE
      depthTest: false // FORCE ON TOP OF BG
    });

    this.coreHelix = new THREE.Points(geometry, material);
    this.coreHelix.position.z = -100; // Safe distance
    this.scene.add(this.coreHelix);
  }

  scrambleTextSmart(element) {
    // If element has children (like spans), we scramble text content separately to preserve wrapper
    // But assuming structure is simple text for scramble targets:
    // If .word, we scramble innerText but keep the span.
    const originalText = element.getAttribute('data-value') || element.innerText;
    let iterations = 0;
    const interval = setInterval(() => {
      element.innerText = originalText.split("").map((l, i) => {
        if (i < iterations) return originalText[i];
        return this.chars[Math.floor(Math.random() * this.chars.length)];
      }).join("");
      if (iterations >= originalText.length) clearInterval(interval);
      iterations += 1;
    }, 40);
  }

  drawTrail() {
    if (!this.trailCtx || this.state.trailHistory.length < 2) return;

    const ctx = this.trailCtx;
    ctx.clearRect(0, 0, this.ui.trailCanvas.width, this.ui.trailCanvas.height);

    ctx.beginPath();
    ctx.moveTo(this.state.trailHistory[0].x, this.state.trailHistory[0].y);

    for (let i = 1; i < this.state.trailHistory.length; i++) {
      const p = this.state.trailHistory[i];
      ctx.lineTo(p.x, p.y);
    }

    // Comet Style
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Gradient fade
    const grad = ctx.createLinearGradient(
      this.state.trailHistory[0].x, this.state.trailHistory[0].y,
      this.state.trailHistory[this.state.trailHistory.length - 1].x, this.state.trailHistory[this.state.trailHistory.length - 1].y
    );
    grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0.4)');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  animate() {
    // ... (Keep start of animate)
    const lerp = 0.07;
    this.state.progress += (this.state.targetProgress - this.state.progress) * lerp;
    this.state.time += 0.005;
    const p = this.state.progress;

    // Draw Canvas Trail
    this.drawTrail();

    // UPDATE OMNI-NAV TELEMETRY (Sync with animate progress)
    this.updateOmniNav(p);

    // Remove old trail points slowly if not moving
    if (this.state.trailHistory.length > 0) {
      this.state.trailHistory.shift();
    }

    if (this.curve && this.camera) {
      const t = Math.max(0, Math.min(1, p));
      const camPos = this.curve.getPoint(t);
      const lookTarget = this.curve.getPoint(Math.min(1, t + 0.1));

      // --- HERO RECALL MANEUVER (Section 06) ---
      // START WARP AT 12.0 (Delayed to match new timeline)
      if (p > 12.0) {
        const warpFactor = Math.min(1, (p - 12.0) / 1.0);

        const heroPos = new THREE.Vector3(0, 0, 700); // Sweet spot inside stars
        const centerTarget = new THREE.Vector3(0, 0, 0); // Look at Core

        camPos.lerp(heroPos, warpFactor);
        lookTarget.lerp(centerTarget, warpFactor);
      }

      this.camera.position.copy(camPos);
      this.camera.lookAt(lookTarget);

      this.camera.lookAt(lookTarget);

      // Banking
      const banking = (this.camera.position.x - lookTarget.x) * 0.05;
      this.camera.rotation.z += banking;
    }

    // AUDIO VIZ SYNC (Every Frame)
    if (this.state.audioActive) {
      this.updateAudioVisualizer();
    }

    // GALAXY ROTATION (Independent of scroll)
    if (this.particles) {
      this.particles.rotation.z += 0.0005; // Slow spin
      // Mouse Tilt
      this.particles.rotation.x = this.state.mouse.y * 0.02;
      this.particles.rotation.y = this.state.mouse.x * 0.02;

      // Update Uniforms (Twinkle)
      if (this.particles.material.uniforms) {
        this.particles.material.uniforms.uTime.value = this.state.time;
      }
    }

    // DUST UPDATE
    if (this.dust && this.dust.material.uniforms) {
      this.dust.material.uniforms.uTime.value = this.state.time;
    }

    // CUSTOM CURSOR TRAILING
    // Lerp cursorPos towards rawMouse
    const cursorLerp = 1.0; // PURE CURSOR EXPERIENCE (Zero Lag)
    this.state.cursorPos.x += (this.state.rawMouse.x - this.state.cursorPos.x) * cursorLerp;
    this.state.cursorPos.y += (this.state.rawMouse.y - this.state.cursorPos.y) * cursorLerp;

    if (this.ui.cursor) {
      this.ui.cursor.style.transform = `translate(${this.state.cursorPos.x}px, ${this.state.cursorPos.y}px) translate(-50%, -50%)`;
    }

    // DUST INTERACTION (Inertia & Fluidity)
    if (this.dust) {
      const dustLerp = 0.02; // Very slow and smooth
      this.dust.position.x += (this.state.mouse.x * -10 - this.dust.position.x) * dustLerp;
      this.dust.position.y += (this.state.mouse.y * -10 - this.dust.position.y) * dustLerp;
      this.dust.rotation.y += 0.001; // Constant drift
    }

    // --- PHASE 1: HERO (0.0 to 1.0) ---
    // 1. Headline Persistence (Faster Exit)
    if (p < 0.35) {
      this.ui.headlineLines.forEach(l => {
        l.style.opacity = 1 - (p * 3); // Faster fade out
        l.style.transform = `translateZ(${p * 800}px) scale(${1 + p * 0.8})`; // Aggressive depth plunge
        l.style.filter = `blur(${p * 25}px)`; // Cinematic defocus
      });
    } else {
      this.ui.headlineLines.forEach(l => l.style.opacity = 0);
    }

    // 2. Immersive Messages (Stability Platform)
    this.ui.immersiveMsgs.forEach((msg, idx) => {
      // Offset ranges for secondary impact
      const start = idx === 0 ? 0.35 : 0.75; // Widened start
      const end = idx === 0 ? 0.95 : 1.35; // Widened end

      let msgOpac = 0;
      let msgZ = 0;
      let msgBlur = 0;

      if (p > start && p < end) {
        const progress = (p - start) / (end - start);
        msgOpac = Math.sin(progress * Math.PI);
        msgZ = -200 + (progress * 400);
        msgBlur = (1 - msgOpac) * 12;
      }

      msg.style.opacity = msgOpac;
      msg.style.transform = `translate(-50%, -50%) translateZ(${msgZ}px)`;
      msg.style.filter = `blur(${msgBlur}px)`;
    });

    // Resolution Enter
    if (this.ui.resolution) {
      if (p > 0.9 && p < 1.2) {
        // Fade out slightly faster to clean up for next section
        this.ui.resolution.style.opacity = Math.max(0, 1 - (p - 0.9) * 5);
      } else if (p < 1.0) {
        this.ui.resolution.style.opacity = (p > 0.9) ? (p - 0.9) / 0.1 : 0;
        this.ui.resolution.style.transform = (p > 0.9) ? `translateY(0)` : `translateY(20px)`;
      }
    }

    // --- TRANSITION HERO -> PRINCIPLE (0.8 -> 1.2) ---
    // AND GALAXY RECALL FOR SECTION 06 (11.0+)
    if (this.ui.canvasContainer) {
      let galaxyOp = 1;
      // Fade out after Hero
      if (p > 0.8 && p < 11.0) galaxyOp = 1 - ((p - 0.8) / 0.4);
      // Fade IN for Section 06 (now starts later, around 12.0)
      else if (p >= 12.0) galaxyOp = (p - 12.0) / 0.5;

      this.ui.canvasContainer.style.opacity = Math.max(0, Math.min(1, galaxyOp));
    }

    // --- SECTION 02: PRINCIPLE (1.0 -> 3.0) ---
    if (this.ui.principleLayer) {
      const peak = 1.4; // Matches Omni-Nav target
      let layerOp = 0;
      if (p > 1.0 && p < 3.0) {
        // Extended Fade Out: Starts fading only near 3.0
        if (p < 2.5) layerOp = 1;
        else layerOp = 1 - ((p - 2.5) / 0.5);
      }
      this.ui.principleLayer.style.opacity = Math.max(0, Math.min(1, layerOp));
      this.ui.principleLayer.style.display = (layerOp > 0) ? 'flex' : 'none';

      // Animate blocks relative to this section's peak
      // Block 1 (Title): Range 0.65 (Impact)
      this.animateBlock(this.ui.pBlocks[0], p, 1.4, -100, 0.65);

      // Block 2 (Text): Range 0.9 (Reading Time)
      this.animateBlock(this.ui.pBlocks[1], p, 1.8, 0, 0.9);

      // Block 3 (CTA): Range 1.0 (Persistence)
      this.animateBlock(this.ui.pBlocks[2], p, 2.2, 100, 1.0);
    }

    // --- SECTION 03: CAPABILITIES (3.0 -> 5.5) ---
    if (this.ui.capabilitiesLayer && this.ui.hTrack) {
      let capOp = 0;
      if (p > 2.8) capOp = (p - 2.8) / 0.5;
      // Smoother fade out (Linear Cross-fade METODO)
      if (p > 6.5) capOp = 1 - ((p - 6.5) / 1.2);

      this.ui.capabilitiesLayer.style.opacity = Math.max(0, Math.min(1, capOp));
      // Extend pointer events to match visual fade
      this.ui.capabilitiesLayer.style.pointerEvents = (p > 3.0 && p < 7.7) ? 'auto' : 'none';
      this.ui.capabilitiesLayer.style.display = (capOp > 0) ? 'block' : 'none'; // Block for layout

      // Horizontal Scroll Logic (Starts moving effectively at 3.0)
      if (p > 3.0 && p < 6.0) {
        // Map vertical scroll (p) to horizontal translateX
        // Range 3.0 to 5.5 = 2.5 units of scroll
        const hProgress = (p - 3.0) * 1600; // Balanced Speed (Aggressive but Readable)
        this.ui.hTrack.style.transform = `translateX(${-hProgress}px)`;
      } else {
        this.ui.hTrack.style.transform = `translateX(0px)`;
      }
    }

    // --- SECTION 04: WORKFLOW (6.5 -> 9.0) --- (Metodo Retiming v3)
    if (this.ui.workflowLayer && this.ui.scannerReal && this.ui.scannerBar) {
      let wfOp = 0;
      // Fade In (6.3 -> 6.7), Fade Out (8.7 -> 9.0)
      if (p > 6.3) wfOp = (p - 6.3) / 0.4;
      if (p > 8.5) wfOp = 1 - (p - 8.5) / 0.5;

      this.ui.workflowLayer.style.opacity = Math.max(0, Math.min(1, wfOp));
      this.ui.workflowLayer.style.pointerEvents = (p > 6.5 && p < 8.7) ? 'auto' : 'none';

      // Zero-fail Display Toggle
      this.ui.workflowLayer.style.display = (wfOp > 0) ? 'flex' : 'none';

      if (p > 6.5 && p < 8.7) {
        // Scanner Logic
        // Runs from 6.5 to 8.5 (2.0 range)
        const scanP = Math.max(0, Math.min(1, (p - 6.5) / 2.0));
        const pct = scanP * 100;
        const bottomInset = 100 - pct;
        this.ui.scannerReal.style.clipPath = `inset(0 0 ${bottomInset}% 0)`;
        this.ui.scannerBar.style.top = `${pct}%`;

        // Text Sync Logic (METODO)
        // Activate items as the laser passes them (0.2, 0.5, 0.8 thresholds)
        if (this.ui.processItems) {
          this.ui.processItems.forEach((item, idx) => {
            const threshold = 0.2 + (idx * 0.3); // 0.2, 0.5, 0.8
            if (scanP > threshold) item.classList.add('active');
            else item.classList.remove('active');
          });
        }
      }
    }

    // --- SECTION 05: PROJECTS (8.5 -> 12.0) --- (EXTENDED)
    if (this.ui.projectsLayer) {
      let prjOp = 0;

      // 1. Rise (8.5 -> 9.5)
      if (p >= 8.5 && p < 9.5) prjOp = (p - 8.5) / 1.0;
      // 2. Plateau (9.5 -> 11.5)
      else if (p >= 9.5 && p < 11.5) prjOp = 1;
      // 3. Fall (11.5 -> 12.0)
      else if (p >= 11.5 && p < 12.0) prjOp = 1 - ((p - 11.5) / 0.5);

      const finalOp = Math.max(0, Math.min(1, prjOp));
      this.ui.projectsLayer.style.opacity = finalOp;
      this.ui.projectsLayer.style.display = (finalOp > 0.01) ? 'flex' : 'none';

      // CRITICAL FIX: Enable Clicks Earlier
      this.ui.projectsLayer.style.pointerEvents = (p > 8.8 && p < 11.8) ? 'auto' : 'none';

      // --- VERTICAL STREAM SCROLL SYNC (V-PHOENIX) ---
      // Map global progress (p) to vertical translation of the stream
      // Range: 8.5 (Start) -> 11.5 (End of Plateau) = Delta 3.0
      // Target Scroll: Enough to see 6 cards. Approx 1500px total height.
      if (finalOp > 0) {
        const streamContainer = document.querySelector('.projects-stream');
        if (streamContainer) {
          // Start scrolling effectively at 9.0 (after fade in)
          const scrollProgress = Math.max(0, p - 9.0);

          // Factor 320: Moves 320px per 1.0 p. Target ~800px for 5 cards.
          // This ensures the CTA stays visible longer at the end.
          const yScroll = -(scrollProgress * 320);

          streamContainer.style.transform = `translateY(${yScroll}px)`;
        }
      }
    }

    // --- SECTION 06: FOUNDERS (11.8 -> 14.0) --- (PUSHED)
    if (this.ui.foundersLayer) {
      let fOp = 0;
      // Rise (11.8 -> 12.5)
      if (p > 11.8 && p < 12.5) fOp = (p - 11.8) / 0.7;
      // Plateau (12.5 -> 13.3)
      if (p >= 12.5 && p < 13.3) fOp = 1;
      // Fall (Transition to UPLINK) (13.3 -> 13.7)
      if (p >= 13.3) fOp = 1 - ((p - 13.3) / 0.4);

      this.ui.foundersLayer.style.opacity = Math.max(0, Math.min(1, fOp));
      this.ui.foundersLayer.style.display = (fOp > 0) ? 'flex' : 'none';
      this.ui.foundersLayer.style.pointerEvents = (p > 12.0 && p < 13.5) ? 'auto' : 'none';

      // Ensure Galaxy canvas is visible
      if (this.ui.canvasContainer) this.ui.canvasContainer.style.opacity = 1;

      // Trigger images only when Galaxy is fully established (p > 12.0)
      if (p > 12.0 && p < 13.7) {
        this.ui.foundersLayer.classList.add('active');
      } else {
        this.ui.foundersLayer.classList.remove('active');
      }

      // Monolith Opening Logic
      if (this.ui.monolith3D) {
        let openP = Math.max(0, p - 12.0);
        openP = Math.min(1, openP / 0.9);
        const ease = 1 - Math.pow(1 - openP, 3);
        const gapVal = ease * 40;
        this.ui.monolith3D.style.gap = `${gapVal}vw`;
      }
    }

    // --- SECTION 07: UPLINK (13.7 -> 15.0) --- (ADJUSTED)
    if (this.ui.uplinkLayer) {
      let upOp = 0;
      if (p > 13.7 && p < 14.2) upOp = (p - 13.7) / 0.5; // Fade In
      else if (p >= 14.2 && p < 15.0) upOp = 1; // Hold
      else if (p >= 15.0) upOp = 1 - ((p - 15.0) / 0.3); // Faster Fade Out for Terminal

      this.ui.uplinkLayer.style.opacity = Math.max(0, Math.min(1, upOp));
      this.ui.uplinkLayer.style.pointerEvents = (p > 13.8 && p < 15.1) ? 'auto' : 'none';
      this.ui.uplinkLayer.style.display = (upOp > 0) ? 'flex' : 'none';
    }

    // --- SECTION 08: TERMINAL (15.2 -> END) ---
    if (this.ui.terminalLayer) {
      let termOp = 0;
      if (p > 15.2) {
        termOp = (p - 15.2) / 0.3;
        if (!this.state.terminalActive) {
          this.state.terminalActive = true;
          this.ui.terminalLayer.classList.add('active');
        }
      } else {
        if (this.state.terminalActive) {
          this.state.terminalActive = false;
          this.ui.terminalLayer.classList.remove('active');
        }
      }

      this.ui.terminalLayer.style.opacity = Math.max(0, Math.min(1, termOp));
      this.ui.terminalLayer.style.display = (termOp > 0) ? 'flex' : 'none';

      // Subtle Depth Parallax
      if (termOp > 0) {
        const shift = (16.0 - p) * 50; // Simple upward slide
        this.ui.terminalLayer.style.transform = `translateY(${shift}px)`;
      } else {
        // Reset tilt if not in view
        if (this.ui.dashCells) {
          this.ui.dashCells.forEach(c => c.style.transform = 'rotateX(0deg) rotateY(0deg)');
        }
      }
    }

    // --- BOOTLOADER LOGIC (Stealth Mode) ---
    // Hide Scroll Prompt after user starts scrolling
    // Show Omni-Nav only after user commits to scroll (Threshold 0.5)
    // Using a slightly higher threshold to prevent accidental triggers
    const isAtStart = p < 0.5;

    // 1. SCROLL PROMPT (Exit on Action)
    const prompt = document.getElementById('scroll-prompt');
    if (prompt) {
      if (!isAtStart) prompt.classList.add('prompt-hidden');
      else prompt.classList.remove('prompt-hidden');
    }

    // 2. OMNI-NAV (Enter on Action)
    // Only apply if NOT in Terminal (which has its own logic below)
    if (this.ui.omniNav && p <= 15.2) {
      if (isAtStart) this.ui.omniNav.classList.remove('nav-visible');
      else this.ui.omniNav.classList.add('nav-visible');
    }

    // --- TERMINAL HIDE OVERRIDE ---
    if (this.ui.omniNav) {
      if (p > 15.2) {
        this.ui.omniNav.classList.add('hidden');
      } else {
        this.ui.omniNav.classList.remove('hidden');
      }
    }

    // UPDATE OMNI HUD
    this.updateOmniNav(p);

    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(() => this.animate());
  }

  syncTechnicalHUD() {
    const { x, y } = this.state.mouse;

    // NOTE: Cursor position is now handled synchronously in mousemove for zero latency.
    // Logic removed from here.

    // 1. HUD COORDINATES (Section 01/Global)
    if (this.ui.hudCoords) {
      this.ui.hudCoords.innerText = `X:${Math.round(x).toString().padStart(4, '0')} Y:${Math.round(y).toString().padStart(4, '0')}`;
    }

    // 2. TERMINAL HUD & TILT (Section 08)
    if (this.state.progress > 15.0) {
      // GPU ACCELERATED CROSSHAIRS
      if (this.ui.crossH) this.ui.crossH.style.transform = `translate3d(0, ${y}px, 0)`;
      if (this.ui.crossV) this.ui.crossV.style.transform = `translate3d(${x}px, 0, 0)`;

      if (this.ui.dashCells) {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const distFromCenter = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
        const gravityScale = Math.max(0, 1 - (distFromCenter / 1000));

        const tiltX = (y - centerY) * 0.015;
        const tiltY = (x - centerX) * -0.015;

        this.ui.dashCells.forEach(cell => {
          cell.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate3d(0, 0, ${gravityScale * 20}px)`;
        });
      }
    }
  }

  updateOmniNav(p) {
    const totalMax = 16.0; // Updated Max
    // Base the HUD on the LERPED progress for buttery smooth motion
    const progressPercent = Math.min(100, (p / totalMax) * 100);

    // 1. Progress Bar & Needle Sync (Fidelity Lock)
    if (this.ui.omniProgress) {
      this.ui.omniProgress.style.height = `${progressPercent}%`;
    }
    if (this.ui.omniNeedle) {
      this.ui.omniNeedle.style.top = `${progressPercent}%`;
    }

    // 2. Active State Logic (Threshold Based - Robust for overlaps)
    if (this.ui.omniItems) {
      // Clear all first
      this.ui.omniItems.forEach(item => item.classList.remove('active'));

      let activeTarget = "0"; // Default Hero
      if (p > 1.0) activeTarget = "1.4"; // PRINCIPLE
      if (p > 3.0) activeTarget = "4.0"; // MÁQUINA
      if (p > 5.8) activeTarget = "7.5"; // FLUXO
      if (p > 8.5) activeTarget = "10.5"; // PROJETOS (Threshold lowered to close gap)
      if (p > 11.5) activeTarget = "11.5"; // COMANDO
      if (p > 13.5) activeTarget = "13.5"; // UPLINK
      if (p > 15.0) activeTarget = "15.0"; // TERMINAL

      // Find item matching the decided target
      const activeItem = Array.from(this.ui.omniItems).find(i => i.dataset.target === activeTarget);
      if (activeItem) activeItem.classList.add('active');
    }
  }

  // --- PORTAL LOGIC (The Wormhole) ---
  openPortal(idStr) {
    const data = this.projectData[idStr] || this.projectData["01"];

    // 1. Lock Reality
    document.body.style.overflow = 'hidden';
    this.ui.portal.classList.add('active');

    // 2. Update HUD
    const idEl = document.getElementById('portal-current-id');
    const nameEl = document.getElementById('portal-current-name');
    if (idEl) idEl.innerText = `PRJ_${idStr}`;
    if (nameEl) nameEl.innerText = data.name;

    // 3. Sequence: Loader -> Iframe
    this.ui.portalLoader.style.opacity = '1';
    this.ui.portalLoader.style.pointerEvents = 'auto';
    this.ui.portalFrame.classList.remove('loaded');
    this.ui.portalFrame.src = ""; // Reset

    setTimeout(() => {
      // Loader Finish
      this.ui.portalLoader.style.opacity = '0';
      this.ui.portalLoader.style.pointerEvents = 'none';

      // Load Target
      this.ui.portalFrame.src = data.url;

      this.ui.portalFrame.onload = () => {
        this.ui.portalFrame.classList.add('loaded');
      };
    }, 2500); // 2.5s System Boot
  }

  closePortal() {
    this.ui.portal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      this.ui.portalFrame.src = ""; // Kill process
      this.ui.portalFrame.classList.remove('loaded');
    }, 500);
  }

  animateBlock(el, progress, peak, yBase, customRange = 0.60) {
    if (!el) return;
    const dist = progress - peak;
    const range = customRange;

    if (Math.abs(dist) < range) {
      let op = 1 - (Math.abs(dist) / range);
      op = Math.pow(op, 0.5);

      const yMove = -dist * 200;
      const blur = (1 - op) * 10;

      el.style.opacity = op;
      el.style.transform = `translateY(${yBase + yMove}px)`;
      el.style.filter = `blur(${blur}px)`;
    } else {
      el.style.opacity = 0;
    }
  }

  animateMessage(el, progress, peakTime, xOffset, yOffset) {
    // This function is no longer used for immersive messages,
    // but kept for potential other uses or if re-enabled.
    const dist = progress - peakTime;
    const range = 0.15; // Width of visibility window
    if (Math.abs(dist) < range) {
      let op = 1 - (Math.abs(dist) / range);
      op = Math.max(0, op);
      const z = dist * 2000; // Deep Z travel

      el.style.opacity = op;
      el.style.transform = `
            translate3d(${xOffset}px, ${yOffset}px, ${z}px) 
            scale(${1 + op * 0.2})
            rotateY(${dist * -15}deg)
          `;
      el.style.filter = `blur(${(1 - op) * 10}px)`;
    } else {
      el.style.opacity = 0;
    }
  }

  initPortalEvents() {
    // --- VERTICAL STREAM PROTOCOL (V-PHOENIX) ---
    // Target the new Stream Cards
    const streamCards = document.querySelectorAll('.stream-card');

    streamCards.forEach(card => {
      // Hover Effect: Text Scramble on Title
      const titleEl = card.querySelector('.sd-title');

      card.addEventListener('mouseenter', () => {
        if (titleEl) this.glitchText(titleEl);
      });

      // Click Action: Open Portal
      card.addEventListener('click', (e) => {
        e.preventDefault(); // Stop any default behavior
        const id = card.getAttribute('data-project');
        console.log(`STREAM_ACCESS: PROJECT_${id}`);
        this.openPortal(id);
      });
    });

    if (this.ui.closePortalBtn) {
      this.ui.closePortalBtn.addEventListener('click', () => this.closePortal());
    }
  }

  initUplinkLogic() {
    const form = document.getElementById('uplink-form');
    if (!form) return;

    // --- DATA INTEGRITY SYSTEM (New) ---
    const requiredIds = ['f-name', 'f-email', 'f-company'];
    const inputs = requiredIds.map(id => document.getElementById(id)).filter(el => el);
    const fill = document.getElementById('uplink-fill');
    const pct = document.getElementById('uplink-pct');
    const led = document.getElementById('uplink-led');
    const btn = document.getElementById('btn-submit');

    const checkIntegrity = () => {
      let filledCount = 0;
      inputs.forEach(input => {
        if (input.value.trim().length > 0) filledCount++;
      });

      const percentage = Math.floor((filledCount / requiredIds.length) * 100);

      // Visual Updates
      if (fill) fill.style.width = `${percentage}%`;
      if (pct) pct.innerText = `DATA: ${percentage}%`;

      // State Machine
      if (percentage === 100) {
        if (fill) fill.classList.add('complete');
        if (led) {
          led.classList.remove('off');
          led.classList.add('on');
        }
        if (btn) btn.style.opacity = '1';
      } else {
        if (fill) fill.classList.remove('complete');
        if (led) {
          led.classList.remove('on');
          led.classList.add('off');
        }
        if (btn) btn.style.opacity = '0.7';
      }
    };

    // Bind Listeners
    inputs.forEach(input => {
      input.addEventListener('input', checkIntegrity);
    });
    // Init check
    checkIntegrity();

    // --- SUBMIT LOGIC ---
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const overlay = document.getElementById('upload-overlay');
      const bar = document.getElementById('upload-bar');
      const text = document.getElementById('upload-text');

      if (overlay) overlay.classList.add('active');

      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;

        if (bar) bar.style.width = `${progress}%`;
        if (text) text.innerText = `> TRANSMITINDO... ${Math.floor(progress)}%`;

        if (progress === 100) {
          clearInterval(interval);
          setTimeout(() => this.finishUplink(), 1000);
        }
      }, 200);
    });
  }

  finishUplink() {
    const wrapper = document.getElementById('uplink-wrapper');
    const success = document.getElementById('uplink-success');
    if (wrapper) wrapper.classList.add('hidden');
    if (success) success.classList.add('visible');
    if (this.state.audioActive) this.playHoverSound(); // Positive feedback
  }

  // --- TERMINAL DASHBOARD LOGIC (OPÇÃO 2) ---
  initTerminalLogic() {
    const uptimeEl = document.getElementById('term-uptime');
    const logContainer = document.getElementById('system-logs');
    const startTime = Date.now();

    // 1. UPTIME COUNTER
    const updateUptime = () => {
      const diff = Date.now() - startTime;
      const hours = Math.floor(diff / 3600000).toString().padStart(2, '0');
      const mins = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
      const secs = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
      const ms = Math.floor((diff % 1000) / 10).toString().padStart(2, '0');

      if (uptimeEl) {
        uptimeEl.innerText = `${hours}:${mins}:${secs}:${ms}`;
      }
      requestAnimationFrame(updateUptime);
    };
    updateUptime();

    // 2. LIVE LOGS & MISSION STATUS
    const logPool = [
      "> GALAXY_CORE_STABLE",
      "> ENCRYPTING_SESSION_DATA...",
      "> PACKET_LOSS: 0.0001%",
      "> NODE_SÃO_PAULO_JOINED",
      "> KERNEL_INTEGRITY_VERIFIED",
      "> NEBULA_RENDER_COMPLETE",
      "> PROTOCOL_8_ACTIVE",
      "> FIREWALL_BYPASS_ATTEMPT_BLOCKED",
      "> P1D_SYSTEM_IDLE"
    ];

    const statusPool = [
      "ANALYZING_FLOW...",
      "SYSTEM_OPTIMIZING",
      "CORE_STABLE_100%",
      "DATA_TRANSMITTING",
      "ENCRYPTION_ACTIVE"
    ];

    const statusEl = document.getElementById('mission-status-text');

    setInterval(() => {
      // Only log if section is visible (p > 15)
      if (this.state.progress > 15.0) {
        // Update Logs
        const entry = document.createElement('div');
        entry.className = 'log-line';
        entry.innerText = logPool[Math.floor(Math.random() * logPool.length)];

        if (logContainer) {
          logContainer.appendChild(entry);
          if (logContainer.children.length > 5) {
            logContainer.removeChild(logContainer.children[0]);
          }
        }

        // Update Mission Status
        if (statusEl) {
          statusEl.innerText = statusPool[Math.floor(Math.random() * statusPool.length)];
        }
      }
    }, 2800);
  }

  // --- OVERLAY TELEMETRY (Same Logic, Different IDs) ---
  initOverlayTelemetry() {
    // MODAL ENGINE V2.0 (REBUILD - CLEAN)
    const btn = document.getElementById('me-btn-submit');
    if (!btn) {
      console.warn('Modal Engine: Button not found.');
      return;
    }

    const inputs = ['me-name', 'me-email', 'me-project'].map(id => document.getElementById(id));
    const views = {
      form: document.getElementById('me-view-form'),
      loading: document.getElementById('me-view-loading'),
      success: document.getElementById('me-view-success')
    };

    // Integrity Check (Visual Only)
    const checkIntegrity = () => {
      let filled = 0;
      inputs.forEach(inp => { if (inp && inp.value.length > 0) filled++; });
      const pct = Math.floor((filled / 3) * 100);

      const fillEl = document.getElementById('me-fill');
      const pctEl = document.getElementById('me-pct');
      const ledEl = document.getElementById('me-led');

      if (fillEl) fillEl.style.width = `${pct}%`;
      if (pctEl) pctEl.innerText = `DATA: ${pct}%`;

      if (pct === 100) {
        if (ledEl) { ledEl.classList.remove('off'); ledEl.classList.add('on'); }
        btn.style.opacity = '1';
      } else {
        if (ledEl) { ledEl.classList.remove('on'); ledEl.classList.add('off'); }
        btn.style.opacity = '0.7';
      }
    };

    inputs.forEach(inp => { if (inp) inp.addEventListener('input', checkIntegrity); });

    // State Machine Trigger
    btn.onclick = (e) => {
      e.preventDefault();

      // 1. Validation
      let valid = true;
      inputs.forEach(inp => {
        if (!inp || !inp.value.trim()) {
          valid = false;
          if (inp) {
            inp.style.borderColor = 'red';
            setTimeout(() => inp.style.borderColor = 'rgba(255,255,255,0.1)', 1000);
          }
        }
      });

      if (!valid) return;

      // 2. Transition: FORM -> LOADING
      console.log('[ MODAL ENGINE ] State: LOADING');
      if (views.loading) views.loading.classList.add('active');

      // 3. Cinematic Process
      const bar = document.getElementById('me-load-bar');
      const txt = document.getElementById('me-load-text');
      let progress = 0;

      const interval = setInterval(() => {
        progress += Math.random() * 5;
        if (progress > 100) progress = 100;

        if (bar) bar.style.width = `${progress}%`;
        if (txt) txt.innerText = `> CRIPTOGRAFANDO... ${Math.floor(progress)}%`;

        if (progress === 100) {
          clearInterval(interval);
          setTimeout(() => {
            // 4. Transition: LOADING -> SUCCESS
            console.log('[ MODAL ENGINE ] State: SUCCESS');
            if (views.success) views.success.classList.add('active');
          }, 600);
        }
      }, 100);
    };
  }

  // --- THE SINGULARITY: SHUTDOWN PROTOCOL ---
  initShutdownProtocol() {
    if (!this.ui.shutdownBtn) return;

    let holdInterval;
    const startHold = () => {
      if (this.state.isShuttingDown) return;
      holdInterval = setInterval(() => {
        this.state.shutdownProgress += 2;
        if (this.state.shutdownProgress >= 100) {
          this.state.shutdownProgress = 100;
          clearInterval(holdInterval);
          this.executeShutdown();
        }
        this.updateShutdownUI();
      }, 50);
    };

    const stopHold = () => {
      clearInterval(holdInterval);
      if (!this.state.isShuttingDown) {
        const drain = setInterval(() => {
          this.state.shutdownProgress -= 5;
          if (this.state.shutdownProgress <= 0) {
            this.state.shutdownProgress = 0;
            clearInterval(drain);
          }
          this.updateShutdownUI();
        }, 30);
      }
    };

    this.ui.shutdownBtn.addEventListener('mousedown', startHold);
    this.ui.shutdownBtn.addEventListener('mouseup', stopHold);
    this.ui.shutdownBtn.addEventListener('mouseleave', stopHold);
    this.ui.shutdownBtn.addEventListener('touchstart', startHold);
    this.ui.shutdownBtn.addEventListener('touchend', stopHold);
  }

  updateShutdownUI() {
    if (this.ui.ringProgress) {
      const offset = 283 - (this.state.shutdownProgress / 100) * 283;
      this.ui.ringProgress.style.strokeDashoffset = offset;
    }
    // Glitch atmosphere based on progress
    if (this.ui.terminalLayer) {
      const glitch = this.state.shutdownProgress / 5;
      this.ui.terminalLayer.style.filter = `contrast(${1 + glitch / 10}) brightness(${1 + glitch / 20}) hue-rotate(${glitch}deg)`;
    }
  }

  executeShutdown() {
    this.state.isShuttingDown = true;
    document.body.classList.add('shutting-down');

    if (this.ui.terminalLayer) {
      this.ui.terminalLayer.classList.add('tv-off-active');
      // Audio feedback (if implemented)
      if (this.state.audioActive) {
        // play power down sound
      }

      setTimeout(() => {
        window.location.reload(); // Hard Reset to Home
      }, 1000);
    }
  }
}

new HeroEngine();
