// Decorative spiral galaxy. The field sleeps when the stars settle.
(() => {
  const canvas = document.querySelector('#stars');
  const sky = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 760px)');
  const stars = [];
  let width, height, radius, pointer, frame, lastTime, tapTimer;
  let seed;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const normal = () => random() + random() + random() + random() - 2;

  // Pre-render the spectral colours once, including a soft halo around each point.
  function sprite(rgb, rays = false) {
    const image = document.createElement('canvas');
    image.width = image.height = rays ? 256 : 48;
    const g = image.getContext('2d');
    const r = image.width / 2;
    g.translate(r, r);
    const light = g.createRadialGradient(0, 0, 0, 0, 0, r);
    light.addColorStop(0, '#fff');
    light.addColorStop(rays ? .036 : .12, 'rgb(' + rgb + ')');
    light.addColorStop(rays ? .09 : .23, 'rgba(' + rgb + ',.44)');
    light.addColorStop(.46, 'rgba(' + rgb + ',.10)');
    light.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = light;
    g.fillRect(-r, -r, 2*r, 2*r);
    if (rays) {
      g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 2; i++) {
        g.scale(1, .065);
        g.fillRect(-r, -r, 2*r, 2*r);
        g.scale(1, 1/.065);
        g.rotate(Math.PI / 2);
      }
    }
    return image;
  }
  const palette = ['69,141,255','132,203,255','214,231,255','255,210,168'].map(c => sprite(c));
  const beacon = sprite('131,201,255', true);

  function layout() {
    cancelAnimationFrame(frame);
    pointer = frame = null;
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    if (!width || !height) return;
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.globalCompositeOperation = 'lighter';
    const small = mobile.matches;
    const cx = small ? width / 2 : width / 2 + Math.min(width * .245, 325);
    const space = small ? parseFloat(getComputedStyle(sky.querySelector('.hero'), '::after').height) : height;
    const cy = height - space * .5;
    const size = Math.min(width * (small ? .54 : .293), space * .82, 440);
    const unit = Math.min(1.15, Math.max(.74, size / 360));
    radius = Math.min(150, size * .41);
    seed = 4073;
    stars.length = 0;
    function add(x, y, diameter, alpha, texture) {
      if (x < -12 || x > width + 12 || y < -12 || y > height + 12) return;
      // Leave a quieter patch behind the title and controls.
      const edge = small ? (y - height + space) / 54 : (x - cx + size * .91) / (size * .41);
      const visibility = .32 + .68 * Math.min(1, Math.max(0, edge));
      stars.push({x, y, diameter, alpha:alpha*visibility, texture,
        dx:0, dy:0, vx:0, vy:0, depth:.6 + .6*random()});
    }

    for (let i = 0; i < Math.min(1800, width*height/720); i++) {
      add(random()*width, random()*height, 3 + 10*random()**4, .35 + .6*random(), palette[i%3]);
    }
    // Tilt a two-arm stellar disk into view, with thinner filaments and a diffuse bulge.
    const count = Math.min(11500, Math.floor(27*size));
    for (let i = 0; i < count; i++) {
      const r = random() ** .83;
      const arm = i%2 * Math.PI + (i%7 === 0 ? .66 : 0);
      const angle = arm + .88 - 5.8 * Math.sqrt(r + .05) + normal() * (.18 + .33*r);
      const dust = i%4 === 0 ? .19 : .033;
      const u = r * Math.cos(angle) + normal()*dust;
      const v = .44 * r * Math.sin(angle) + normal() * (dust + .035*(1-r));
      const x = cx + size * (.93*u + .37*v);
      const y = cy + size * (-.37*u + .93*v);
      const colour = random();
      const texture = palette[colour < .09 ? 3 : colour < .32 ? 2 : colour < .61 ? 1 : 0];
      const diameter = (3.3 + 6*random()**3 + 21*random()**68) * unit;
      const opacity = Math.min(1, (1.1 - r)*3) * (.35 + .65*random());
      add(x, y, diameter, opacity, texture);
    }
    add(cx, cy, size*.61, .68, palette[0]);
    add(cx, cy, size*.43, 1, beacon);
    paint();
  }

  function paint() {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      const d = s.diameter;
      ctx.globalAlpha = Math.min(1, s.alpha + .006 * (Math.abs(s.dx) + Math.abs(s.dy)));
      ctx.drawImage(s.texture, s.x+s.dx-d/2, s.y+s.dy-d/2, d, d);
    }
  }

  function tick(now) {
    frame = null;
    const dt = Math.max(.001, Math.min(.032, (now-lastTime)/1000));
    lastTime = now;
    const damping = Math.exp(-15*dt);
    let moving = false;
    for (const s of stars) {
      let tx = 0, ty = 0;
      if (pointer) {
        const x = s.x-pointer.x, y = s.y-pointer.y;
        const distance = Math.sqrt(x*x + y*y);
        if (distance < radius) {
          // A radial push with a small tangential component bends the arms around the cursor.
          const force = s.depth * radius * .58 * (1-distance/radius)**2 / (distance+5);
          tx = (x - .5*y)*force;
          ty = (y + .5*x)*force;
        }
      }
      if (Math.abs(tx-s.dx) + Math.abs(ty-s.dy) + .1*(Math.abs(s.vx)+Math.abs(s.vy)) < .08) {
        s.dx = tx; s.dy = ty; s.vx = s.vy = 0;
        continue;
      }
      s.vx = (s.vx + (tx-s.dx)*270*dt)*damping;
      s.vy = (s.vy + (ty-s.dy)*270*dt)*damping;
      s.dx += s.vx*dt;
      s.dy += s.vy*dt;
      moving = true;
    }
    paint();
    if (moving) frame = requestAnimationFrame(tick);
  }

  function aim(target) {
    clearTimeout(tapTimer);
    if (reduced.matches || (!target && !pointer)) return;
    pointer = target;
    if (!frame) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function follow(e) {
    if (!e.isPrimary || reduced.matches) return;
    const rect = canvas.getBoundingClientRect();
    aim({x:e.clientX-rect.left, y:e.clientY-rect.top});
  }
  const release = () => aim(null);
  sky.addEventListener('pointermove', follow, {passive:true});
  sky.addEventListener('pointerdown', follow, {passive:true});
  sky.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') release(); });
  sky.addEventListener('pointercancel', release);
  sky.addEventListener('pointerup', e => {
    // Give a quick tap time to push the stars before they spring back.
    if (e.pointerType === 'touch' && e.isPrimary && pointer) tapTimer = setTimeout(release, 150);
  });
  window.addEventListener('blur', release);
  window.addEventListener('scroll', release, {passive:true});
  reduced.addEventListener('change', layout);
  new ResizeObserver(layout).observe(sky);
})();
