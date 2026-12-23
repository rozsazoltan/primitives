# Stack Overflow Question 79743803 — Answers

- Question ID: 79743803
- Question title: Trying to create a trail effect when the mouse pointer moves
- Question URL: https://stackoverflow.com/questions/79743803/trying-to-create-a-trail-effect-when-the-mouse-pointer-moves
- Question author: Raihan89
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79743874
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79743803/trying-to-create-a-trail-effect-when-the-mouse-pointer-moves/79743874#79743874
- Question author: Raihan89

### Answer Markdown

I made a few tweaks to the code. Since the feature shown in the video didn't actually exist—only the line generation and color change - I added my own lines that spread out. I also highlighted a few variables at the top of the code. Have fun.

The only little drawback is that when I move the outer lines apart, their height stays the same, so gaps appear at the joints.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    // CONFIGURATION VARIABLES - Customize trail behavior
    const MAX_TRAIL_LENGTH = 100;    // Maximum number of trail points
    const TRAIL_LIFETIME = 3000;     // How long trail persists (ms)
    const COLOR_SPEED = 0.05;        // Rate of color change
    const BASE_LINE_WIDTH = 5;       // Base trail thickness
    const SPREAD_FACTOR = 0.8;       // How much the trail spreads
    const FADE_FACTOR = 1.8;         // How quickly the trail fades

    // Initialize canvas and context
    const canvas = document.getElementById("cursorTrail");
    const ctx = canvas.getContext("2d");

    // Set canvas dimensions
    function setCanvasSize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    setCanvasSize();

    let mouse = { 
      x: window.innerWidth / 2, 
      y: window.innerHeight / 2 
    };

    let trail = [];

    // Handle window resize
    window.addEventListener("resize", () => {
      setCanvasSize();
    });

    // Track mouse movement
    document.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    // Add new trail point and manage trail length
    function addTrailPoint() {
      trail.push({
        x: mouse.x,
        y: mouse.y,
        time: Date.now(),
        // Store the angle of movement for spreading effect
        angle: trail.length > 0 ? 
          Math.atan2(mouse.y - trail[trail.length-1].y, mouse.x - trail[trail.length-1].x) 
          : 0
      });

      const now = Date.now();

      // Filter out old points
      trail = trail.filter(point => now - point.time < TRAIL_LIFETIME);

      // Limit trail length
      if (trail.length > MAX_TRAIL_LENGTH) {
        trail.shift();
      }
    }

    // Main drawing function
    function drawTrail() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (trail.length < 2) return;

      const now = Date.now();

      // Draw the main trail with spreading effect
      for (let i = 0; i < trail.length - 1; i++) {
        const point = trail[i];
        const nextPoint = trail[i + 1];

        const age = now - point.time;
        const progress = age / TRAIL_LIFETIME;

        // Calculate opacity based on age and position in trail
        const opacity = Math.max(0, 1 - progress * FADE_FACTOR);

        if (opacity <= 0) continue;

        // Calculate spread amount based on progress
        const spread = progress * SPREAD_FACTOR * 50;

        // Calculate color based on position and time
        const hue = (i * 10 + Date.now() * COLOR_SPEED) % 360;

        // Calculate perpendicular angle for spreading
        const perpendicularAngle = point.angle + Math.PI / 2;

        // Calculate spread offsets
        const offsetX = Math.cos(perpendicularAngle) * spread;
        const offsetY = Math.sin(perpendicularAngle) * spread;

        // Draw the spreading lines
        ctx.beginPath();
        ctx.moveTo(point.x - offsetX, point.y - offsetY);
        ctx.lineTo(nextPoint.x - offsetX, nextPoint.y - offsetY);

        ctx.lineWidth = BASE_LINE_WIDTH * (1 - progress);
        ctx.strokeStyle = `hsla(${hue}, 100%, 70%, ${opacity * 0.7})`;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(point.x + offsetX, point.y + offsetY);
        ctx.lineTo(nextPoint.x + offsetX, nextPoint.y + offsetY);

        ctx.lineWidth = BASE_LINE_WIDTH * (1 - progress);
        ctx.strokeStyle = `hsla(${hue}, 100%, 70%, ${opacity * 0.7})`;
        ctx.stroke();

        // Draw the central line (more opaque)
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
        ctx.lineTo(nextPoint.x, nextPoint.y);

        ctx.lineWidth = BASE_LINE_WIDTH * (1 - progress) * 0.7;
        ctx.strokeStyle = `hsla(${hue}, 100%, 60%, ${opacity})`;
        ctx.stroke();
      }
    }

    // Main animation loop
    function animate() {
      addTrailPoint();
      drawTrail();
      requestAnimationFrame(animate);
    }

    // Start the animation
    animate();

    // Handle mouse visibility effects
    document.addEventListener("mouseenter", () => {
      canvas.style.opacity = "1";
    });

    document.addEventListener("mouseleave", () => {
      canvas.style.opacity = "0";
    });

<!-- language: lang-css -->

    * {
      margin: 0;
      padding: 0;
    }

    body {
      background: #0a0a0a;
      overflow: hidden;
      cursor: none;
    }

    #cursorTrail {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 50;
    }

<!-- language: lang-html -->

    <canvas id="cursorTrail"></canvas>

<!-- end snippet -->
