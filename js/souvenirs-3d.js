// Realistic 3D Odisha Souvenir & Merchandise Store (Three.js r128)
// Sculpted 3D garments, lathe ceramics, PBR studio environment, and procedural Odisha textures
(function initSouvenirs3D() {
  document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('souvenirScene');
    const bagDrawer = document.getElementById('bagDrawer');
    const bagItemsEl = document.getElementById('bagItems');
    const bagCountEl = document.getElementById('bagCount');
    const bagTotalEl = document.getElementById('bagTotal');
    const bagWaLink = document.getElementById('bagWhatsappLink');
    const bagMailLink = document.getElementById('bagEmailLink');
    const routeLinks = [...document.querySelectorAll('#routeRail a')];
    const zones = [...document.querySelectorAll('main section[data-zone]')];

    // ---------------------------------------------------------------
    // 1. Sample Bag State & UI
    // ---------------------------------------------------------------
    const bag = [];

    function renderBag() {
      const totalQty = bag.reduce((s, item) => s + item.qty, 0);
      const totalVal = bag.reduce((s, item) => s + item.price * item.qty, 0);
      if (bagCountEl) bagCountEl.textContent = String(totalQty);
      if (bagTotalEl) bagTotalEl.textContent = totalVal > 0 ? `₹${totalVal.toLocaleString('en-IN')}` : 'Custom Quote';

      if (!bagItemsEl) return;
      if (!bag.length) {
        bagItemsEl.innerHTML = '<p class="text-sm text-slate-400 py-6">Your sample bag is empty. Add items from the 3D collection to request samples or bulk pricing.</p>';
      } else {
        bagItemsEl.innerHTML = bag.map((item, idx) => `
          <div class="flex items-center justify-between gap-3 p-3 bg-white/[0.04] border border-white/10">
            <div class="min-w-0">
              <strong class="block text-sm font-medium text-white truncate">${item.name}</strong>
              <span class="block text-xs text-slate-400">${item.variant} ${item.price ? `· ₹${item.price.toLocaleString('en-IN')}/unit` : '· Custom'}</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button type="button" data-qty-dec="${idx}" class="w-6 h-6 border border-white/20 text-xs text-slate-200 hover:border-orange cursor-pointer bg-transparent">-</button>
              <span class="font-mono text-xs w-5 text-center">${item.qty}</span>
              <button type="button" data-qty-inc="${idx}" class="w-6 h-6 border border-white/20 text-xs text-slate-200 hover:border-orange cursor-pointer bg-transparent">+</button>
            </div>
          </div>
        `).join('');

        bagItemsEl.querySelectorAll('[data-qty-dec]').forEach(b => {
          b.addEventListener('click', () => {
            const i = parseInt(b.getAttribute('data-qty-dec'), 10);
            bag[i].qty -= 1;
            if (bag[i].qty <= 0) bag.splice(i, 1);
            renderBag();
          });
        });
        bagItemsEl.querySelectorAll('[data-qty-inc]').forEach(b => {
          b.addEventListener('click', () => {
            const i = parseInt(b.getAttribute('data-qty-inc'), 10);
            bag[i].qty += 1;
            renderBag();
          });
        });
      }

      const summary = bag.length
        ? 'Hello The S-ACE Team,\n\nI would like to request samples / bulk pricing for:\n' +
          bag.map(it => `- ${it.name} (${it.variant}) × ${it.qty}`).join('\n')
        : 'Hello The S-ACE Team, I would like to enquire about custom branded Odisha souvenirs.';
      if (bagWaLink) bagWaLink.href = `https://wa.me/918079970799?text=${encodeURIComponent(summary)}`;
      if (bagMailLink) bagMailLink.href = `mailto:info@thee-aceconsultancysolutions.com?subject=${encodeURIComponent('Souvenir & Merchandise Enquiry')}&body=${encodeURIComponent(summary)}`;
    }

    function openBag() {
      bagDrawer?.classList.remove('hidden');
      bagDrawer?.classList.add('flex');
    }
    function closeBag() {
      bagDrawer?.classList.add('hidden');
      bagDrawer?.classList.remove('flex');
    }

    document.getElementById('bagToggleBtn')?.addEventListener('click', openBag);
    document.getElementById('openBagFromBundles')?.addEventListener('click', openBag);
    document.getElementById('bagCloseBtn')?.addEventListener('click', closeBag);
    bagDrawer?.addEventListener('click', e => {
      if (e.target === bagDrawer) closeBag();
    });

    const selectedVariants = {
      shirt: 'White / Black',
      tote: 'Natural Cream',
      bottle: 'Matte Black / White',
    };

    document.querySelectorAll('[data-add-item]').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-add-item');
        const price = parseInt(btn.getAttribute('data-price') || '0', 10);
        const variant = name.includes('Tee')
          ? selectedVariants.shirt
          : name.includes('Tote')
            ? selectedVariants.tote
            : name.includes('Bottle')
              ? selectedVariants.bottle
              : 'Standard';

        const existing = bag.find(i => i.name === name && i.variant === variant);
        if (existing) existing.qty += 1;
        else bag.push({ name, price, variant, qty: 1 });
        renderBag();

        const orig = btn.textContent;
        btn.textContent = '✓ Added';
        setTimeout(() => { btn.textContent = orig; }, 1200);
      });
    });

    renderBag();

    // ---------------------------------------------------------------
    // 2. Route Rail Scroll Spy
    // ---------------------------------------------------------------
    let activeZoneIndex = 0;
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const z = entry.target.getAttribute('data-zone');
            activeZoneIndex = parseInt(z || '0', 10);
            routeLinks.forEach(a => a.classList.toggle('on', a.getAttribute('data-zone') === z));
          }
        });
      }, { threshold: 0.45 });
      zones.forEach(z => obs.observe(z));
    }

    if (!canvas || typeof THREE === 'undefined') return;

    // ---------------------------------------------------------------
    // 3. Three.js Renderer, Studio Environment & Lighting
    // ---------------------------------------------------------------
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08101c, 0.024);

    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 1.35, 5.2);

    function buildStudioEnvMap() {
      const pmrem = new THREE.PMREMGenerator(renderer);
      pmrem.compileEquirectangularShader();
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x0c1626);

      const overhead = new THREE.Mesh(
        new THREE.PlaneGeometry(18, 18),
        new THREE.MeshBasicMaterial({ color: 0xfff5e8, side: THREE.DoubleSide })
      );
      overhead.position.set(0, 7, 0);
      overhead.rotation.x = Math.PI / 2;
      envScene.add(overhead);

      const warmSoftbox = new THREE.Mesh(
        new THREE.PlaneGeometry(12, 8),
        new THREE.MeshBasicMaterial({ color: 0xffd7ba, side: THREE.DoubleSide })
      );
      warmSoftbox.position.set(7, 3, 5);
      warmSoftbox.lookAt(0, 0, 0);
      envScene.add(warmSoftbox);

      const coolFill = new THREE.Mesh(
        new THREE.PlaneGeometry(12, 8),
        new THREE.MeshBasicMaterial({ color: 0x6b9ad0, side: THREE.DoubleSide })
      );
      coolFill.position.set(-7, 2.5, -3);
      coolFill.lookAt(0, 0, 0);
      envScene.add(coolFill);

      const target = pmrem.fromScene(envScene, 0.04);
      pmrem.dispose();
      return target.texture;
    }

    scene.environment = buildStudioEnvMap();

    const hemi = new THREE.HemisphereLight(0xfff5e8, 0x0b1524, 0.68);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff2e2, 1.4);
    keyLight.position.set(6, 12, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillDir = new THREE.DirectionalLight(0x8bb8e8, 0.45);
    fillDir.position.set(-7, 5, -4);
    scene.add(fillDir);

    // ---------------------------------------------------------------
    // 4. Procedural High-Resolution Textures (Odisha Craft & Brand)
    // ---------------------------------------------------------------
    function makeTex(w, h, drawFn, repeatX = 1, repeatY = 1) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      drawFn(ctx, w, h);
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      if (repeatX > 1 || repeatY > 1) {
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeatX, repeatY);
      }
      return tex;
    }

    function drawKonarkWheel(ctx, cx, cy, r, color) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.translate(cx, cy);

      ctx.lineWidth = r * 0.09;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = r * 0.035;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r * 0.97, Math.sin(a) * r * 0.97, r * 0.035, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const isMajor = i % 2 === 0;
        ctx.lineWidth = isMajor ? r * 0.065 : r * 0.03;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r * 0.24, Math.sin(a) * r * 0.24);
        ctx.lineTo(Math.cos(a) * r * 0.84, Math.sin(a) * r * 0.84);
        ctx.stroke();

        if (isMajor) {
          ctx.beginPath();
          ctx.arc(Math.cos(a) * r * 0.56, Math.sin(a) * r * 0.56, r * 0.055, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.lineWidth = r * 0.045;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.23, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function makeKonarkPrintTex(bg, ink, withWaves = false, transparent = false) {
      return makeTex(512, 512, (ctx, w, h) => {
        if (!transparent) {
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);
        } else {
          ctx.clearRect(0, 0, w, h);
        }
        drawKonarkWheel(ctx, w / 2, h * 0.39, 134, ink);
        ctx.fillStyle = ink;
        ctx.font = 'italic 600 84px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Odisha', w / 2, h * 0.76);

        if (withWaves) {
          ctx.strokeStyle = ink;
          ctx.lineWidth = 6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(w * 0.28, h * 0.87);
          ctx.quadraticCurveTo(w * 0.40, h * 0.83, w * 0.50, h * 0.87);
          ctx.quadraticCurveTo(w * 0.60, h * 0.91, w * 0.72, h * 0.87);
          ctx.stroke();
        }
      });
    }

    const cottonBumpTex = makeTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const v = 120 + ((x + y) % 4 === 0 ? 18 : -14) + (Math.random() * 10 - 5);
          ctx.fillStyle = `rgb(${v},${v},${v})`;
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }, 6, 6);
    cottonBumpTex.encoding = THREE.LinearEncoding;

    const canvasWeaveTex = makeTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#f1dfc6';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 3) {
        ctx.fillStyle = y % 6 === 0 ? 'rgba(130, 98, 62, 0.14)' : 'rgba(255, 250, 240, 0.18)';
        ctx.fillRect(0, y, w, 1.5);
      }
      for (let x = 0; x < w; x += 3) {
        ctx.fillStyle = x % 6 === 0 ? 'rgba(130, 98, 62, 0.12)' : 'rgba(255, 250, 240, 0.15)';
        ctx.fillRect(x, 0, 1.5, h);
      }
    }, 4, 4);

    const woodTex = makeTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#a56734';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        const wave = Math.sin(y * 0.08) * 14;
        ctx.fillStyle = y % 4 === 0 ? 'rgba(72, 36, 12, 0.22)' : 'rgba(218, 160, 102, 0.14)';
        ctx.fillRect(0, y + wave * 0.1, w, 2);
      }
    }, 2, 2);

    const pattachitraTex = makeTex(512, 640, (ctx, w, h) => {
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 10;
      ctx.strokeRect(18, 18, w - 36, h - 36);
      for (let x = 28; x < w - 20; x += 28) {
        ctx.fillStyle = x % 56 === 0 ? '#15803d' : '#fef3c7';
        ctx.beginPath();
        ctx.arc(x, 18, 7, 0, Math.PI * 2);
        ctx.arc(x, h - 18, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let y = 28; y < h - 20; y += 28) {
        ctx.fillStyle = y % 56 === 0 ? '#15803d' : '#fef3c7';
        ctx.beginPath();
        ctx.arc(18, y, 7, 0, Math.PI * 2);
        ctx.arc(w - 18, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#0f2942';
      ctx.fillRect(44, 44, w - 88, h - 88);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.48, 182, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#fef3c7';
      ctx.lineCap = 'round';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(w / 2, h * 0.78);
      ctx.lineTo(w / 2, h * 0.34);
      ctx.stroke();

      const branches = [
        [0, 0, -90, -70], [0, 0, 90, -70],
        [0, -40, -120, -110], [0, -40, 120, -110],
        [0, -90, -70, -160], [0, -90, 70, -160],
        [0, -120, 0, -195],
      ];
      branches.forEach(([x1, y1, x2, y2]) => {
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w / 2 + x1, h * 0.56 + y1);
        ctx.quadraticCurveTo(w / 2 + x2 * 0.5, h * 0.56 + y1 - 20, w / 2 + x2, h * 0.56 + y2);
        ctx.stroke();
      });

      const palette = ['#ef4444', '#f59e0b', '#22c55e', '#fef3c7', '#fb923c'];
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2 + (i % 3) * 0.2;
        const rad = 40 + (i % 5) * 28;
        const lx = w / 2 + Math.cos(a) * rad;
        const ly = h * 0.43 + Math.sin(a) * rad * 0.92;
        ctx.fillStyle = palette[i % palette.length];
        ctx.beginPath();
        ctx.ellipse(lx, ly, 12, 7, a, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    });

    const ikatTex = makeTex(512, 640, (ctx, w, h) => {
      ctx.fillStyle = '#141418';
      ctx.fillRect(0, 0, w, h);
      const cols = 4;
      const rows = 5;
      const cw = w / cols;
      const ch = h / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = (c + 0.5) * cw;
          const cy = (r + 0.5) * ch;

          ctx.fillStyle = (r + c) % 2 === 0 ? '#991b1b' : '#1e1b24';
          ctx.beginPath();
          ctx.moveTo(cx, cy - ch * 0.46);
          ctx.lineTo(cx + cw * 0.46, cy);
          ctx.lineTo(cx, cy + ch * 0.46);
          ctx.lineTo(cx - cw * 0.46, cy);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = '#faf7f2';
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.fillStyle = '#faf7f2';
          ctx.beginPath();
          ctx.moveTo(cx, cy - ch * 0.16);
          ctx.lineTo(cx + cw * 0.16, cy);
          ctx.lineTo(cx, cy + ch * 0.16);
          ctx.lineTo(cx - cw * 0.16, cy);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.arc(cx, cy, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
    });

    const silverPeacockTex = makeTex(512, 512, (ctx, w, h) => {
      const grad = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, 256);
      grad.addColorStop(0, '#e5e7eb');
      grad.addColorStop(0.75, '#9ca3af');
      grad.addColorStop(1, '#4b5563');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = '#374151';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 224, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        ctx.fillStyle = '#f3f4f6';
        ctx.beginPath();
        ctx.arc(w / 2 + Math.cos(a) * 204, h / 2 + Math.sin(a) * 204, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#f9fafb';
      ctx.strokeStyle = '#374151';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(w * 0.48, h * 0.56, 46, 72, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      for (let i = 0; i < 9; i++) {
        const a = -0.9 + i * 0.24;
        ctx.beginPath();
        ctx.ellipse(
          w * 0.52 + Math.cos(a) * 105,
          h * 0.50 + Math.sin(a) * 105,
          34, 14, a, 0, Math.PI * 2
        );
        ctx.fill();
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(w * 0.43, h * 0.34, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    const paintedCraftTex = makeTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#14532d';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, 0, w, 46);
      ctx.fillRect(0, h - 46, w, 46);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 5;
      ctx.strokeRect(8, 52, w - 16, h - 104);

      for (let gx = 85; gx < w; gx += 170) {
        for (let gy = 135; gy < h - 70; gy += 150) {
          for (let p = 0; p < 8; p++) {
            const a = (p / 8) * Math.PI * 2;
            ctx.fillStyle = p % 2 === 0 ? '#ef4444' : '#f59e0b';
            ctx.beginPath();
            ctx.ellipse(gx + Math.cos(a) * 34, gy + Math.sin(a) * 34, 18, 10, a, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#fef3c7';
          ctx.beginPath();
          ctx.arc(gx, gy, 14, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });

    function makeCoasterTex(theme) {
      return makeTex(256, 256, (ctx, w, h) => {
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        if (theme === 'temple') { bg.addColorStop(0, '#0284c7'); bg.addColorStop(1, '#fef3c7'); }
        if (theme === 'wheel')  { bg.addColorStop(0, '#1e3a8a'); bg.addColorStop(1, '#f97316'); }
        if (theme === 'peacock'){ bg.addColorStop(0, '#0ea5e9'); bg.addColorStop(1, '#22c55e'); }
        if (theme === 'coast')  { bg.addColorStop(0, '#38bdf8'); bg.addColorStop(1, '#fde047'); }
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        if (theme === 'temple') {
          ctx.fillStyle = '#78350f';
          ctx.fillRect(78, 110, 100, 95);
          ctx.beginPath();
          ctx.moveTo(85, 110); ctx.lineTo(128, 32); ctx.lineTo(171, 110);
          ctx.fill();
        } else if (theme === 'wheel') {
          drawKonarkWheel(ctx, w / 2, h * 0.45, 76, '#7c2d12');
        } else if (theme === 'peacock') {
          ctx.fillStyle = '#1d4ed8';
          ctx.beginPath(); ctx.ellipse(115, 128, 22, 42, -0.3, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#15803d';
          ctx.beginPath(); ctx.arc(145, 115, 48, -0.9, 0.9); ctx.fill();
        } else {
          ctx.fillStyle = '#0369a1';
          ctx.fillRect(0, 145, w, 111);
          ctx.fillStyle = '#15803d';
          ctx.beginPath(); ctx.arc(54, 92, 34, 0, Math.PI * 2); ctx.fill();
        }

        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.fillRect(0, h - 52, w, 52);
        ctx.fillStyle = '#faf7f2';
        ctx.font = 'italic 600 32px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('Odisha', w / 2, h - 18);
      });
    }

    const whiteTeePrintTex = makeKonarkPrintTex('#f5f7fa', '#1e293b', true, true);
    const blackTeePrintTex = makeKonarkPrintTex('#16181d', '#f1f5f9', false, true);
    const totePrintTex = makeKonarkPrintTex('#f1dfc6', '#291c12', false, true);
    const mugPrintTex = makeKonarkPrintTex('#f8fafc', '#1e293b', false, true);
    const goldPrintTex = makeKonarkPrintTex('#14161b', '#eab308', false, true);
    const whiteBottlePrintTex = makeKonarkPrintTex('#f8fafc', '#1e293b', false, true);
    const boxLidPrintTex = makeKonarkPrintTex('#15171c', '#d4af37', false);

    // ---------------------------------------------------------------
    // 5. Gallery Floor & Architectural Stepped Pedestals
    // ---------------------------------------------------------------
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(90, 120),
      new THREE.MeshStandardMaterial({ color: 0x060c15, roughness: 0.28, metalness: 0.72 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -1.65, -18);
    floor.receiveShadow = true;
    scene.add(floor);

    function createPedestal(x, z, radius = 1.65) {
      const g = new THREE.Group();
      g.position.set(x, -1.65, z);

      const lowerTier = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.08, radius * 1.16, 0.24, 64),
        new THREE.MeshStandardMaterial({ color: 0x0e1929, roughness: 0.32, metalness: 0.72 })
      );
      lowerTier.position.y = 0.12;
      lowerTier.receiveShadow = true;
      g.add(lowerTier);

      const upperDeck = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius * 1.02, 0.16, 64),
        new THREE.MeshStandardMaterial({ color: 0xe6dac6, roughness: 0.65, metalness: 0.06 })
      );
      upperDeck.position.y = 0.32;
      upperDeck.receiveShadow = true;
      g.add(upperDeck);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius + 0.015, 0.014, 16, 72),
        new THREE.MeshBasicMaterial({ color: 0xff6b35 })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.245;
      g.add(ring);

      const spot = new THREE.PointLight(0xfff1dc, 1.35, 9);
      spot.position.set(0, 3.6, 1.4);
      g.add(spot);

      scene.add(g);
      return g;
    }

    // Helper: Wooden Coat Hanger + Brass Hook (sits inside the T-shirt collar)
    function createWoodenHanger() {
      const hg = new THREE.Group();
      const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.42, metalness: 0.06 });
      const metalMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.18, metalness: 0.92 });

      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.38, -0.10, 0),
        new THREE.Vector3(-0.15, 0.04, 0),
        new THREE.Vector3(0, 0.10, 0),
        new THREE.Vector3(0.15, 0.04, 0),
        new THREE.Vector3(0.38, -0.10, 0),
      ]);
      hg.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.022, 10, false), woodMat));

      const hookCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.10, 0),
        new THREE.Vector3(0, 0.22, 0),
        new THREE.Vector3(0.045, 0.28, 0),
        new THREE.Vector3(0.085, 0.23, 0),
      ]);
      hg.add(new THREE.Mesh(new THREE.TubeGeometry(hookCurve, 16, 0.009, 8, false), metalMat));
      return hg;
    }

    // Helper: True Sculpted 3D Organic Cotton T-Shirt on Hanger
    // Built from a contoured open torso cylinder + naturally angled cylindrical sleeves + scooped crew neck
    function createTShirt(colorHex, printTex, collarHex) {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.88,
        metalness: 0.02,
        bumpMap: cottonBumpTex,
        bumpScale: 0.006,
        side: THREE.DoubleSide,
      });

      // 1) Sculpted Open Torso (CylinderGeometry reshaped into an anatomically draped T-shirt torso)
      const torsoHeight = 1.24;
      const torsoGeo = new THREE.CylinderGeometry(0.42, 0.41, torsoHeight, 48, 28, true);
      const pos = torsoGeo.attributes.position;

      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);

        // Normalized height: 0 at bottom hem, 1 at top shoulder/neck line
        const ny = (y + torsoHeight / 2) / torsoHeight;
        const theta = Math.atan2(z, x);

        // Flatten Z to realistic draped shirt thickness; slightly fuller across chest
        const depthScale = THREE.MathUtils.lerp(0.34, 0.26, Math.pow(ny, 1.5));
        z *= depthScale;

        // Subtle waist taper in middle, broader shoulders near top
        let widthScale = 1.0 - Math.sin(ny * Math.PI) * 0.06;
        if (ny > 0.72) {
          widthScale += (ny - 0.72) * 0.35;
        }
        x *= widthScale;

        // Gentle vertical cloth drape folds near lower hem
        const fold = Math.sin(theta * 5 + ny * 2.0) * 0.012 * (1.0 - ny);
        z += fold;

        // Shoulder slope: drop outer shoulder edges smoothly while keeping neck high
        const absX = Math.abs(x);
        if (ny > 0.78 && absX > 0.16) {
          const shoulderDrop = ((absX - 0.16) / 0.32) * ((ny - 0.78) / 0.22) * 0.13;
          y -= shoulderDrop;
        }

        // Crew-neck scoop at the top center (deeper in front z > 0, shallower in back z < 0)
        if (ny > 0.82 && absX < 0.19) {
          const neckFactor = Math.cos((absX / 0.19) * (Math.PI * 0.5));
          const frontBias = z >= 0 ? 1.0 : 0.32;
          y -= neckFactor * frontBias * ((ny - 0.82) / 0.18) * 0.15;
        }

        pos.setXYZ(i, x, y, z);
      }
      torsoGeo.computeVertexNormals();
      const torsoMesh = new THREE.Mesh(torsoGeo, mat);
      torsoMesh.castShadow = true;
      g.add(torsoMesh);

      // 2) Angled Cylindrical Sleeves (draping naturally downward at ~36 degrees)
      [-1, 1].forEach(side => {
        const sleeveGeo = new THREE.CylinderGeometry(0.145, 0.122, 0.44, 24, 8, true);
        const sPos = sleeveGeo.attributes.position;
        for (let i = 0; i < sPos.count; i++) {
          // Slightly oval sleeve cross-section
          sPos.setZ(i, sPos.getZ(i) * 0.72);
        }
        sleeveGeo.computeVertexNormals();
        const sleeve = new THREE.Mesh(sleeveGeo, mat);
        sleeve.position.set(side * 0.50, 0.35, 0.0);
        sleeve.rotation.z = side * 0.92; // slopes downward naturally from shoulder
        sleeve.castShadow = true;
        g.add(sleeve);

        // Stitched sleeve cuff ring
        const cuff = new THREE.Mesh(
          new THREE.TorusGeometry(0.122, 0.008, 8, 24),
          mat
        );
        cuff.scale.set(1, 0.72, 1);
        cuff.rotation.x = Math.PI / 2;
        cuff.position.set(0, -0.22, 0);
        sleeve.add(cuff);
      });

      // 3) Ribbed Crew-Neck Collar Ring hugging the neck opening
      const collarCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.16, 0.57, 0.02),
        new THREE.Vector3(-0.10, 0.47, 0.085),
        new THREE.Vector3(0.0, 0.44, 0.105),
        new THREE.Vector3(0.10, 0.47, 0.085),
        new THREE.Vector3(0.16, 0.57, 0.02),
        new THREE.Vector3(0.08, 0.58, -0.075),
        new THREE.Vector3(0.0, 0.57, -0.09),
        new THREE.Vector3(-0.08, 0.58, -0.075),
      ], true);
      const collarRing = new THREE.Mesh(
        new THREE.TubeGeometry(collarCurve, 40, 0.018, 10, true),
        new THREE.MeshStandardMaterial({ color: collarHex, roughness: 0.78 })
      );
      g.add(collarRing);

      // 4) Curved Chest Graphic (conforms smoothly to the front chest curvature)
      const printGeo = new THREE.CylinderGeometry(0.425, 0.425, 0.46, 24, 1, true, -0.56, 1.12);
      const pPos = printGeo.attributes.position;
      for (let i = 0; i < pPos.count; i++) {
        pPos.setZ(i, pPos.getZ(i) * 0.34 + 0.008);
      }
      printGeo.computeVertexNormals();
      const printMesh = new THREE.Mesh(
        printGeo,
        new THREE.MeshStandardMaterial({ map: printTex, roughness: 0.78, transparent: true })
      );
      printMesh.position.set(0, 0.14, 0);
      g.add(printMesh);

      // 5) Wooden Hanger tucked inside the collar
      const hanger = createWoodenHanger();
      hanger.position.set(0, 0.52, -0.01);
      g.add(hanger);

      return { group: g, mat };
    }

    // Helper: Carved Konark Wheel 3D Mesh
    function createKonarkWheel3D(radius = 0.55, colorHex = 0xb97738, metalness = 0.12, roughness = 0.55) {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        map: metalness > 0.5 ? null : woodTex,
        roughness,
        metalness,
      });

      const outerRim = new THREE.Mesh(new THREE.TorusGeometry(radius, radius * 0.085, 16, 48), mat);
      outerRim.castShadow = true;
      g.add(outerRim);

      const innerRim = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.74, radius * 0.04, 12, 40), mat);
      g.add(innerRim);

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.22, radius * 0.22, radius * 0.16, 24), mat);
      hub.rotation.x = Math.PI / 2;
      g.add(hub);

      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const spoke = new THREE.Mesh(
          new THREE.CylinderGeometry(i % 2 === 0 ? radius * 0.042 : radius * 0.022, radius * 0.028, radius * 1.65, 10),
          mat
        );
        spoke.rotation.z = a;
        g.add(spoke);
      }
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const bead = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.05, 10, 10), mat);
        bead.position.set(Math.cos(a) * radius * 1.08, Math.sin(a) * radius * 1.08, 0);
        g.add(bead);
      }

      const base = new THREE.Mesh(
        new THREE.BoxGeometry(radius * 1.05, radius * 0.16, radius * 0.36),
        mat
      );
      base.position.y = -radius * 1.08;
      base.castShadow = true;
      g.add(base);

      return g;
    }

    // Helper: Glossy Lathe Ceramic Mug with Hollow Interior & Handle
    function createCeramicMug(scale = 1) {
      const mg = new THREE.Group();
      const mugMat = new THREE.MeshPhysicalMaterial({
        color: 0xfafafa,
        roughness: 0.08,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
      });

      // Hollow lathe profile (outer wall -> rounded rim -> inner cavity -> inner floor)
      const mugPts = [
        new THREE.Vector2(0, -0.18),
        new THREE.Vector2(0.18, -0.18),
        new THREE.Vector2(0.19, -0.16),
        new THREE.Vector2(0.19, 0.17),
        new THREE.Vector2(0.18, 0.185),
        new THREE.Vector2(0.165, 0.17),
        new THREE.Vector2(0.165, -0.14),
        new THREE.Vector2(0, -0.14),
      ];
      const mugBody = new THREE.Mesh(new THREE.LatheGeometry(mugPts, 40), mugMat);
      mugBody.castShadow = true;
      mg.add(mugBody);

      const handle = new THREE.Mesh(
        new THREE.TorusGeometry(0.105, 0.02, 12, 24, Math.PI),
        mugMat
      );
      handle.rotation.z = Math.PI / 2;
      handle.position.set(-0.185, 0, 0);
      mg.add(handle);

      const print = new THREE.Mesh(
        new THREE.CylinderGeometry(0.193, 0.193, 0.27, 32, 1, true, -0.7, 1.4),
        new THREE.MeshStandardMaterial({ map: mugPrintTex, roughness: 0.12, transparent: true })
      );
      mg.add(print);

      mg.scale.setScalar(scale);
      return { group: mg, mat: mugMat };
    }

    // ---------------------------------------------------------------
    // ZONE 1: MERCHANDISE (x = -1.65, z = -6)
    // ---------------------------------------------------------------
    createPedestal(-1.65, -6, 1.72);
    const zone1Group = new THREE.Group();
    zone1Group.position.set(-1.65, -1.25, -6);

    const whiteTee = createTShirt(0xf8fafc, whiteTeePrintTex, 0xe2e8f0);
    whiteTee.group.position.set(-0.62, 1.46, -0.34);
    whiteTee.group.rotation.y = 0.14;
    zone1Group.add(whiteTee.group);

    const blackTee = createTShirt(0x16181d, blackTeePrintTex, 0x262932);
    blackTee.group.position.set(0.35, 1.50, -0.46);
    blackTee.group.rotation.y = -0.10;
    zone1Group.add(blackTee.group);

    // Sculpted Matte-Black Backpack (right-back)
    const packGroup = new THREE.Group();
    packGroup.position.set(0.95, 0.48, -0.08);
    packGroup.rotation.y = -0.26;
    const packMat = new THREE.MeshStandardMaterial({ color: 0x181a20, roughness: 0.72, metalness: 0.08 });
    const packBodyGeo = new THREE.BoxGeometry(0.66, 0.78, 0.32, 12, 12, 8);
    const bpPos = packBodyGeo.attributes.position;
    for (let i = 0; i < bpPos.count; i++) {
      const x = bpPos.getX(i);
      const y = bpPos.getY(i);
      const z = bpPos.getZ(i);
      // Round top shoulders & soften corners
      if (y > 0.15) {
        const taper = 1.0 - Math.pow((y - 0.15) / 0.25, 2) * 0.14;
        bpPos.setX(i, x * taper);
        bpPos.setZ(i, z * taper);
      }
    }
    packBodyGeo.computeVertexNormals();
    const packBody = new THREE.Mesh(packBodyGeo, packMat);
    packBody.castShadow = true;
    packGroup.add(packBody);

    const packTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.30, 24, 1, false, 0, Math.PI),
      packMat
    );
    packTop.rotation.z = Math.PI / 2;
    packTop.rotation.y = Math.PI / 2;
    packTop.position.y = 0.38;
    packGroup.add(packTop);

    const packPocket = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.34, 0.1), packMat);
    packPocket.position.set(0, -0.19, 0.17);
    packGroup.add(packPocket);

    const packPrint = new THREE.Mesh(
      new THREE.PlaneGeometry(0.36, 0.36),
      new THREE.MeshStandardMaterial({ map: blackTeePrintTex, roughness: 0.65, transparent: true })
    );
    packPrint.position.set(0, 0.15, 0.165);
    packGroup.add(packPrint);

    const packLoop = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.016, 8, 20, Math.PI), packMat);
    packLoop.position.set(0, 0.68, 0);
    packGroup.add(packLoop);
    zone1Group.add(packGroup);

    // Sculpted Natural Canvas Tote Bag (front-center)
    const toteGroup = new THREE.Group();
    toteGroup.position.set(-0.22, 0.44, 0.45);
    const toteGeo = new THREE.BoxGeometry(0.76, 0.84, 0.22, 16, 16, 6);
    const tPos = toteGeo.attributes.position;
    for (let i = 0; i < tPos.count; i++) {
      let x = tPos.getX(i);
      let y = tPos.getY(i);
      let z = tPos.getZ(i);
      const ny = (y + 0.42) / 0.84;
      // Taper wider at top, pinched slightly at gusset, gentle cloth wave
      x *= 0.92 + ny * 0.12;
      z *= 1.15 - ny * 0.25;
      z += Math.sin(x * 8 + y * 4) * 0.008;
      tPos.setXYZ(i, x, y, z);
    }
    toteGeo.computeVertexNormals();
    const toteMat = new THREE.MeshStandardMaterial({
      color: 0xf1dfc6,
      map: canvasWeaveTex,
      bumpMap: canvasWeaveTex,
      bumpScale: 0.008,
      roughness: 0.88,
    });
    const toteBody = new THREE.Mesh(toteGeo, toteMat);
    toteBody.castShadow = true;
    toteGroup.add(toteBody);

    const totePrint = new THREE.Mesh(
      new THREE.PlaneGeometry(0.50, 0.50),
      new THREE.MeshStandardMaterial({ map: totePrintTex, roughness: 0.82, transparent: true })
    );
    totePrint.position.set(0, -0.02, 0.118);
    toteGroup.add(totePrint);

    [-0.085, 0.085].forEach(zOff => {
      const hCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.18, 0.40, zOff),
        new THREE.Vector3(-0.15, 0.72, zOff),
        new THREE.Vector3(0, 0.80, zOff),
        new THREE.Vector3(0.15, 0.72, zOff),
        new THREE.Vector3(0.18, 0.40, zOff),
      ]);
      toteGroup.add(new THREE.Mesh(new THREE.TubeGeometry(hCurve, 24, 0.02, 8, false), toteMat));
    });
    zone1Group.add(toteGroup);

    // Ceramic Mug on small riser (front-left)
    const mugGroup = new THREE.Group();
    mugGroup.position.set(-0.96, 0.26, 0.52);
    const mugRiser = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.14, 32),
      new THREE.MeshStandardMaterial({ color: 0xd8c8b0, roughness: 0.7 })
    );
    mugRiser.position.y = -0.19;
    mugGroup.add(mugRiser);
    const mugObj = createCeramicMug(1.0);
    mugGroup.add(mugObj.group);
    zone1Group.add(mugGroup);

    // Insulated Bottles (Matte Black + Gold, Matte White + Copper)
    function makeBottle(bodyHex, capHex, printTex, height) {
      const bg = new THREE.Group();
      const pts = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(0.13, 0),
        new THREE.Vector2(0.145, 0.04),
        new THREE.Vector2(0.145, height * 0.68),
        new THREE.Vector2(0.085, height * 0.85),
        new THREE.Vector2(0.085, height * 0.96),
      ];
      const bGeo = new THREE.LatheGeometry(pts, 36);
      const bMat = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.26, metalness: 0.52 });
      const bMesh = new THREE.Mesh(bGeo, bMat);
      bMesh.castShadow = true;
      bg.add(bMesh);

      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.092, 0.092, 0.1, 32),
        new THREE.MeshStandardMaterial({ color: capHex, roughness: 0.2, metalness: 0.85 })
      );
      cap.position.y = height * 0.99;
      bg.add(cap);

      const label = new THREE.Mesh(
        new THREE.CylinderGeometry(0.148, 0.148, 0.26, 32, 1, true, -0.75, 1.5),
        new THREE.MeshStandardMaterial({ map: printTex, roughness: 0.3, transparent: true })
      );
      label.position.y = height * 0.36;
      bg.add(label);
      return { group: bg, mat: bMat };
    }

    const blackBottle = makeBottle(0x14161b, 0x1e2028, goldPrintTex, 0.86);
    blackBottle.group.position.set(0.42, 0, 0.45);
    zone1Group.add(blackBottle.group);

    const whiteBottle = makeBottle(0xf8fafc, 0xc87d4b, whiteBottlePrintTex, 0.76);
    whiteBottle.group.position.set(0.76, 0, 0.52);
    zone1Group.add(whiteBottle.group);

    scene.add(zone1Group);

    // ---------------------------------------------------------------
    // ZONE 2: ART & HANDICRAFTS (x = 1.65, z = -15)
    // ---------------------------------------------------------------
    createPedestal(1.65, -15, 1.78);
    const zone2Group = new THREE.Group();
    zone2Group.position.set(1.65, -1.25, -15);

    function createFramedArt(tex, width, height) {
      const fg = new THREE.Group();
      const frameMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.4, metalness: 0.1 });
      const back = new THREE.Mesh(new THREE.BoxGeometry(width + 0.12, height + 0.12, 0.05), frameMat);
      back.castShadow = true;
      fg.add(back);
      const art = new THREE.Mesh(
        new THREE.PlaneGeometry(width, height),
        new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.35, clearcoat: 0.4 })
      );
      art.position.z = 0.028;
      fg.add(art);
      return fg;
    }

    const pattachitraFrame = createFramedArt(pattachitraTex, 1.08, 1.32);
    pattachitraFrame.position.set(-0.62, 1.28, -0.58);
    pattachitraFrame.rotation.y = 0.08;
    zone2Group.add(pattachitraFrame);

    const ikatFrame = createFramedArt(ikatTex, 0.94, 1.18);
    ikatFrame.position.set(0.56, 1.24, -0.58);
    ikatFrame.rotation.y = -0.08;
    zone2Group.add(ikatFrame);

    const woodWheel = createKonarkWheel3D(0.52, 0xb97738, 0.08, 0.58);
    woodWheel.position.set(-0.92, 0.65, 0.08);
    woodWheel.rotation.y = 0.2;
    zone2Group.add(woodWheel);

    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd49b35, roughness: 0.24, metalness: 0.88 });
    const dancerGroup = new THREE.Group();
    dancerGroup.position.set(-0.08, 0, 0.1);
    const dancerPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.12, 24), brassMat);
    dancerPedestal.position.y = 0.06;
    dancerGroup.add(dancerPedestal);
    const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.46, 20), brassMat);
    skirt.position.y = 0.35;
    skirt.castShadow = true;
    dancerGroup.add(skirt);
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, 0.3, 16), brassMat);
    torso.position.y = 0.68;
    dancerGroup.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), brassMat);
    head.position.y = 0.90;
    dancerGroup.add(head);
    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.12, 12), brassMat);
    crown.position.y = 1.00;
    dancerGroup.add(crown);
    [-1, 1].forEach(side => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.28, 10), brassMat);
      arm.position.set(side * 0.13, 0.72, 0.02);
      arm.rotation.z = side * (side > 0 ? 0.55 : -0.75);
      dancerGroup.add(arm);
    });
    zone2Group.add(dancerGroup);

    // Concave Silver-Finish Peacock Relief Plate on Easel
    const plateGroup = new THREE.Group();
    plateGroup.position.set(0.55, 0.55, 0.06);
    plateGroup.rotation.x = -0.14;
    plateGroup.rotation.y = -0.18;
    const plateMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.36, 0.035, 40),
      new THREE.MeshStandardMaterial({
        map: silverPeacockTex,
        bumpMap: silverPeacockTex,
        bumpScale: 0.022,
        roughness: 0.28,
        metalness: 0.82,
      })
    );
    plateMesh.rotation.x = Math.PI / 2;
    plateMesh.castShadow = true;
    plateGroup.add(plateMesh);
    const easel = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.12, 0.18),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.6 })
    );
    easel.position.set(0, -0.44, 0.04);
    plateGroup.add(easel);
    zone2Group.add(plateGroup);

    // Folded Sambalpuri Ikat Stoles with Fringes
    const ikatClothMat = new THREE.MeshStandardMaterial({ map: ikatTex, roughness: 0.85, bumpMap: cottonBumpTex, bumpScale: 0.008 });
    for (let i = 0; i < 2; i++) {
      const stole = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.11, 0.42), ikatClothMat);
      stole.position.set(-0.72, 0.06 + i * 0.11, 0.56);
      stole.rotation.y = i * 0.12;
      stole.castShadow = true;
      zone2Group.add(stole);
    }

    // Hand-Painted Wooden Treasure Box
    const paintedBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.32, 0.38),
      new THREE.MeshPhysicalMaterial({ map: paintedCraftTex, roughness: 0.28, clearcoat: 0.5 })
    );
    paintedBox.position.set(0.12, 0.18, 0.58);
    paintedBox.castShadow = true;
    zone2Group.add(paintedBox);

    // Carved Wooden Elephant
    const eleGroup = new THREE.Group();
    eleGroup.position.set(0.95, 0, 0.42);
    eleGroup.rotation.y = -0.35;
    const eleMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xb47335, roughness: 0.5 });
    const eleBody = new THREE.Mesh(new THREE.SphereGeometry(0.20, 20, 16), eleMat);
    eleBody.scale.set(1.25, 0.82, 0.72);
    eleBody.position.y = 0.26;
    eleBody.castShadow = true;
    eleGroup.add(eleBody);
    const eleHead = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 16), eleMat);
    eleHead.position.set(-0.22, 0.34, 0);
    eleGroup.add(eleHead);
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.32, 0.32, 0),
      new THREE.Vector3(-0.4, 0.22, 0),
      new THREE.Vector3(-0.36, 0.12, 0),
    ]);
    eleGroup.add(new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 12, 0.032, 8, false), eleMat));
    [[-0.12, -0.07], [-0.12, 0.07], [0.12, -0.07], [0.12, 0.07]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.16, 12), eleMat);
      leg.position.set(lx, 0.08, lz);
      eleGroup.add(leg);
    });
    zone2Group.add(eleGroup);

    scene.add(zone2Group);

    // ---------------------------------------------------------------
    // ZONE 3: SOUVENIRS & GIFTS (x = -1.65, z = -24)
    // ---------------------------------------------------------------
    createPedestal(-1.65, -24, 1.72);
    const zone3Group = new THREE.Group();
    zone3Group.position.set(-1.65, -1.25, -24);

    const rackGroup = new THREE.Group();
    rackGroup.position.set(-0.72, 0, -0.18);
    rackGroup.rotation.y = 0.16;
    const rackMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.55 });
    const rackBase = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.06, 0.26), rackMat);
    rackBase.position.y = 0.03;
    rackGroup.add(rackBase);
    [-0.48, 0.48].forEach(px => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.56, 12), rackMat);
      post.position.set(px, 0.31, 0);
      rackGroup.add(post);
    });
    const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.04, 14), rackMat);
    crossbar.rotation.z = Math.PI / 2;
    crossbar.position.y = 0.58;
    rackGroup.add(crossbar);

    const silverMetal = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.22, metalness: 0.9 });
    for (let i = 0; i < 5; i++) {
      const kx = -0.36 + i * 0.18;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.006, 8, 16), silverMetal);
      ring.position.set(kx, 0.54, 0.02);
      rackGroup.add(ring);
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.12, 8), silverMetal);
      chain.position.set(kx, 0.46, 0.02);
      rackGroup.add(chain);
      const tagMat = i === 4
        ? new THREE.MeshStandardMaterial({ map: paintedCraftTex, roughness: 0.35 })
        : new THREE.MeshStandardMaterial({ color: 0x7c4319, map: woodTex, roughness: 0.5 });
      const medallion = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.02, 20), tagMat);
      medallion.rotation.x = Math.PI / 2;
      medallion.position.set(kx, 0.34, 0.02);
      rackGroup.add(medallion);
    }
    zone3Group.add(rackGroup);

    const coasterThemes = ['temple', 'wheel', 'peacock', 'coast'];
    coasterThemes.forEach((theme, idx) => {
      const cTex = makeCoasterTex(theme);
      const coaster = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.035, 0.28),
        [
          new THREE.MeshStandardMaterial({ color: 0x8d6e63, roughness: 0.8 }),
          new THREE.MeshStandardMaterial({ color: 0x8d6e63, roughness: 0.8 }),
          new THREE.MeshPhysicalMaterial({ map: cTex, roughness: 0.15, clearcoat: 0.8 }),
          new THREE.MeshStandardMaterial({ color: 0x5d4037, roughness: 0.9 }),
          new THREE.MeshStandardMaterial({ color: 0x8d6e63, roughness: 0.8 }),
          new THREE.MeshStandardMaterial({ color: 0x8d6e63, roughness: 0.8 }),
        ]
      );
      coaster.position.set(-0.92 + idx * 0.33, 0.05, 0.54);
      coaster.rotation.x = 0.22;
      coaster.castShadow = true;
      zone3Group.add(coaster);
    });

    const lampGroup = new THREE.Group();
    lampGroup.position.set(0.08, 0, -0.05);
    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.20, 0.14, 24),
      new THREE.MeshStandardMaterial({ map: paintedCraftTex, roughness: 0.35 })
    );
    lampBase.position.y = 0.07;
    lampGroup.add(lampBase);
    const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.52, 16), brassMat);
    lampStem.position.y = 0.38;
    lampGroup.add(lampStem);
    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.24, 16, 1, false),
      new THREE.MeshStandardMaterial({ map: paintedCraftTex, roughness: 0.55, side: THREE.DoubleSide })
    );
    canopy.position.y = 0.68;
    canopy.castShadow = true;
    lampGroup.add(canopy);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const tassel = new THREE.Mesh(
        new THREE.SphereGeometry(0.024, 8, 8),
        new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xdc2626 : 0xfacc15, roughness: 0.6 })
      );
      tassel.position.set(Math.cos(a) * 0.4, 0.54, Math.sin(a) * 0.4);
      lampGroup.add(tassel);
    }
    const lampGlow = new THREE.PointLight(0xffb347, 1.2, 3.2);
    lampGlow.position.set(0, 0.52, 0);
    lampGroup.add(lampGlow);
    zone3Group.add(lampGroup);

    // Painted Peacock Figurine
    const peacockGroup = new THREE.Group();
    peacockGroup.position.set(0.56, 0, 0.38);
    peacockGroup.rotation.y = -0.35;
    const pBodyMat = new THREE.MeshPhysicalMaterial({ color: 0x1d4ed8, roughness: 0.25, clearcoat: 0.5 });
    const pTailMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.35 });
    const pBody = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), pBodyMat);
    pBody.scale.set(0.8, 1.35, 0.9);
    pBody.position.set(0, 0.22, 0);
    peacockGroup.add(pBody);
    const pHead = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 14), pBodyMat);
    pHead.position.set(-0.08, 0.42, 0.04);
    peacockGroup.add(pHead);
    const pTail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.48, 14), pTailMat);
    pTail.rotation.z = -1.1;
    pTail.position.set(0.22, 0.16, -0.05);
    peacockGroup.add(pTail);
    zone3Group.add(peacockGroup);

    // Hand-Painted Desk Pen Holder with Pens
    const penHolderGroup = new THREE.Group();
    penHolderGroup.position.set(0.95, 0, 0.08);
    const cup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.13, 0.34, 24),
      new THREE.MeshPhysicalMaterial({ map: paintedCraftTex, roughness: 0.28, clearcoat: 0.5 })
    );
    cup.position.y = 0.17;
    cup.castShadow = true;
    penHolderGroup.add(cup);
    [-0.04, 0, 0.04].forEach((px, idx) => {
      const pen = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.38, 10),
        new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.25, metalness: 0.6 })
      );
      pen.position.set(px, 0.34, (idx - 1) * 0.025);
      pen.rotation.z = (idx - 1) * 0.14;
      penHolderGroup.add(pen);
    });
    zone3Group.add(penHolderGroup);

    scene.add(zone3Group);

    // ---------------------------------------------------------------
    // ZONE 4: PREMIUM GIFT COLLECTIONS (x = 1.65, z = -33)
    // ---------------------------------------------------------------
    createPedestal(1.65, -33, 1.72);
    const zone4Group = new THREE.Group();
    zone4Group.position.set(1.65, -1.25, -33);

    const collectorBox = new THREE.Group();
    collectorBox.position.set(-0.34, 0, 0.1);
    collectorBox.rotation.y = 0.18;

    const matteBlackBoxMat = new THREE.MeshStandardMaterial({ color: 0x14161b, roughness: 0.58, metalness: 0.14 });
    const boxTray = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.28, 0.68), matteBlackBoxMat);
    boxTray.position.y = 0.14;
    boxTray.castShadow = true;
    collectorBox.add(boxTray);

    [-0.22, 0.22].forEach(dx => {
      const div = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.24, 0.62), matteBlackBoxMat);
      div.position.set(dx, 0.18, 0);
      collectorBox.add(div);
    });

    const boxLid = new THREE.Group();
    boxLid.position.set(0, 0.28, -0.34);
    boxLid.rotation.x = -0.35;
    const lidPanel = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.68, 0.05), matteBlackBoxMat);
    lidPanel.position.set(0, 0.34, 0);
    boxLid.add(lidPanel);
    const lidArt = new THREE.Mesh(
      new THREE.PlaneGeometry(0.56, 0.56),
      new THREE.MeshStandardMaterial({ map: boxLidPrintTex, roughness: 0.35, metalness: 0.35 })
    );
    lidArt.position.set(0, 0.34, 0.028);
    boxLid.add(lidArt);
    collectorBox.add(boxLid);

    // 1) Glossy Ceramic Mug inside left slot
    const boxMugObj = createCeramicMug(0.68);
    boxMugObj.group.position.set(-0.44, 0.26, 0.02);
    collectorBox.add(boxMugObj.group);

    // 2) Miniature Gold Konark Wheel inside center slot
    const miniWheel = createKonarkWheel3D(0.16, 0xd4af37, 0.85, 0.26);
    miniWheel.position.set(0, 0.31, 0.02);
    collectorBox.add(miniWheel);

    // 3) Folded Crimson Sambalpuri Ikat Stole inside right slot
    const miniStole = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.46), ikatClothMat);
    miniStole.position.set(0.44, 0.25, 0.02);
    collectorBox.add(miniStole);

    zone4Group.add(collectorBox);

    // Ribbon-Wrapped Ivory Heritage Box (right)
    const ivoryBoxGroup = new THREE.Group();
    ivoryBoxGroup.position.set(0.86, 0.34, 0.16);
    ivoryBoxGroup.rotation.y = -0.22;
    const ivoryBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.68, 0.26),
      new THREE.MeshStandardMaterial({ color: 0xf7f1e5, roughness: 0.72 })
    );
    ivoryBox.castShadow = true;
    ivoryBoxGroup.add(ivoryBox);

    const ribbonMat = new THREE.MeshPhysicalMaterial({ color: 0x991b1b, roughness: 0.22, clearcoat: 0.7 });
    ivoryBoxGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.695, 0.275), ribbonMat));
    const hRibbon = new THREE.Mesh(new THREE.BoxGeometry(0.535, 0.10, 0.275), ribbonMat);
    hRibbon.position.y = 0.08;
    ivoryBoxGroup.add(hRibbon);

    [-1, 1].forEach(side => {
      const bowLoop = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.024, 10, 20), ribbonMat);
      bowLoop.position.set(side * 0.08, 0.12, 0.155);
      bowLoop.rotation.z = side * 0.4;
      ivoryBoxGroup.add(bowLoop);
    });

    const woodTag = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.22, 0.018),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.5 })
    );
    woodTag.position.set(0, -0.06, 0.15);
    ivoryBoxGroup.add(woodTag);

    zone4Group.add(ivoryBoxGroup);

    scene.add(zone4Group);

    // ---------------------------------------------------------------
    // 6. Floating Golden Dust Particles
    // ---------------------------------------------------------------
    const pCount = 300;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 18;
      pPos[i * 3 + 1] = (Math.random() - 0.25) * 7;
      pPos[i * 3 + 2] = -Math.random() * 40 + 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xffd8c7, size: 0.04, transparent: true, opacity: 0.5 })
    );
    scene.add(particles);

    // ---------------------------------------------------------------
    // 7. Pointer Drag-to-Orbit & Smooth Keyframe Camera Rig
    // ---------------------------------------------------------------
    let isDragging = false;
    let prevX = 0;
    let dragYaw = 0;
    let targetDragYaw = 0;
    let pointerX = 0;
    let pointerY = 0;

    canvas.addEventListener('pointerdown', e => {
      isDragging = true;
      prevX = e.clientX;
    });
    window.addEventListener('pointerup', () => { isDragging = false; });
    window.addEventListener('pointermove', e => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (isDragging) {
        targetDragYaw += (e.clientX - prevX) * 0.008;
        prevX = e.clientX;
      }
    }, { passive: true });

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight, false);
    });

    const keyframes = [
      { cam: new THREE.Vector3(0.45, 1.05, 3.8),   look: new THREE.Vector3(-0.35, 0.2, -6) },
      { cam: new THREE.Vector3(0.75, 0.65, -1.1),  look: new THREE.Vector3(-0.75, 0.05, -6) },
      { cam: new THREE.Vector3(-0.75, 0.65, -10.1), look: new THREE.Vector3(0.75, 0.05, -15) },
      { cam: new THREE.Vector3(0.75, 0.55, -19.1), look: new THREE.Vector3(-0.75, -0.15, -24) },
      { cam: new THREE.Vector3(-0.75, 0.55, -28.1), look: new THREE.Vector3(0.75, -0.15, -33) },
    ];

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    const curLook = new THREE.Vector3(-0.35, 0.2, -6);

    function lerpVec3(a, b, t) {
      return new THREE.Vector3(
        a.x + (b.x - a.x) * t,
        a.y + (b.y - a.y) * t,
        a.z + (b.z - a.z) * t
      );
    }

    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollP = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      const segFloat = scrollP * (keyframes.length - 1);
      const segIdx = Math.min(keyframes.length - 2, Math.floor(segFloat));
      const segT = segFloat - segIdx;
      const smoothT = segT * segT * (3 - 2 * segT);

      const targetCam = lerpVec3(keyframes[segIdx].cam, keyframes[segIdx + 1].cam, smoothT);
      const targetLook = lerpVec3(keyframes[segIdx].look, keyframes[segIdx + 1].look, smoothT);

      targetCam.x += pointerX * 0.28;
      targetCam.y -= pointerY * 0.18;

      const damp = 1 - Math.exp(-4.8 * dt);
      camera.position.lerp(targetCam, damp);
      curLook.lerp(targetLook, damp);
      camera.lookAt(curLook);

      dragYaw += (targetDragYaw - dragYaw) * (1 - Math.exp(-6.5 * dt));

      if (!prefersReduced) {
        const sway = Math.sin(elapsed * 0.65) * 0.14;
        zone1Group.rotation.y = sway + (activeZoneIndex <= 1 ? dragYaw : 0);
        zone2Group.rotation.y = -sway + (activeZoneIndex === 2 ? dragYaw : 0);
        zone3Group.rotation.y = sway + (activeZoneIndex === 3 ? dragYaw : 0);
        zone4Group.rotation.y = -sway + (activeZoneIndex === 4 ? dragYaw : 0);
        particles.rotation.y = elapsed * 0.018;
      }

      renderer.render(scene, camera);
    }

    animate();
  });
})();
