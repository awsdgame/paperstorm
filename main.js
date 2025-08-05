 const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    const gravity = 0.4;
    const flapStrength = -6;
    const windZones = [];
    const paper = {
      x: 100,
      y: 200,
      width: 20,
      height: 20,
      vy: 0,
    };

    function createWindZone() {
      const zone = {
        x: canvas.width,
        y: Math.random() * (canvas.height - 100),
        width: 100,
        height: 100,
        force: Math.random() > 0.5 ? 1 : -1, // left or right
        speed: 2 + Math.random() * 2,
      };
      windZones.push(zone);
    }

    function drawPaper() {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(paper.x, paper.y, paper.width, paper.height);
      ctx.strokeStyle = "#aaa";
      ctx.strokeRect(paper.x, paper.y, paper.width, paper.height);
    }

    function drawWindZones() {
      windZones.forEach((z) => {
        ctx.fillStyle = z.force > 0 ? "rgba(135, 206, 250, 0.4)" : "rgba(255, 182, 193, 0.4)";
        ctx.fillRect(z.x, z.y, z.width, z.height);
      });
    }

    function update() {
      paper.vy += gravity;
      paper.y += paper.vy;

      // Keep within screen
      if (paper.y + paper.height > canvas.height) {
        paper.y = canvas.height - paper.height;
        paper.vy = 0;
      } else if (paper.y < 0) {
        paper.y = 0;
        paper.vy = 0;
      }

      // Update wind zones
      windZones.forEach((z) => {
        z.x -= z.speed;

        const inZone =
          paper.x + paper.width > z.x &&
          paper.x < z.x + z.width &&
          paper.y + paper.height > z.y &&
          paper.y < z.y + z.height;

        if (inZone) {
          paper.x += z.force * 0.5; // push paper sideways
        }
      });

      // Remove offscreen wind zones
      while (windZones.length && windZones[0].x + windZones[0].width < 0) {
        windZones.shift();
      }

      // Auto-spawn zones
      if (Math.random() < 0.02) {
        createWindZone();
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawWindZones();
      drawPaper();
    }

    function loop() {
      update();
      draw();
      requestAnimationFrame(loop);
    }

    function flap() {
      paper.vy = flapStrength;
    }

    window.addEventListener("click", flap);
    window.addEventListener("keydown", (e) => {
      if (e.key === " ") flap();
    });

    createWindZone();
    loop();