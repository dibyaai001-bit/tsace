// The S-ACE Odisha 3D Souvenir & Merchandise Showroom
// Awwwards-inspired 3D Curved Gallery Showroom + Clean 6-Showcase Catalog + 3D Add-to-Bag Drop
(function initSouvenirsShowroom() {
  document.addEventListener('DOMContentLoaded', () => {
    const showcases = [
      {
        id: 'tees',
        code: '01',
        category: '01 · Apparel',
        title: 'Organic Cotton Konark Tees',
        description: 'Soft-washed 180 GSM organic cotton crew-neck tees on wooden hangers, printed with the Konark Sun Wheel emblem in studio white and charcoal black.',
        image: 'images/souvenirs/product-tees.jpg',
        items: [
          { id: 'tee-white', name: 'Konark Odisha Tee (Studio White)', variant: '180 GSM · White', price: 650 },
          { id: 'tee-black', name: 'Konark Odisha Tee (Charcoal Black)', variant: '180 GSM · Black', price: 650 },
        ],
      },
      {
        id: 'drinkware',
        code: '02',
        category: '02 · Drinkware',
        title: 'Insulated Flasks & Ceramic Mug',
        description: 'Double-wall vacuum-insulated stainless steel bottles in matte black (gold print) and matte white (copper cap), paired with our glossy ivory ceramic mug.',
        image: 'images/souvenirs/product-drinkware.jpg',
        items: [
          { id: 'flask-black', name: 'Odisha Insulated Flask (Matte Black)', variant: '500 ml · Gold Print', price: 890 },
          { id: 'flask-white', name: 'Odisha Insulated Flask (Matte White)', variant: '500 ml · Copper Cap', price: 890 },
          { id: 'mug-ivory', name: 'Odisha Ceramic Mug', variant: '330 ml · Glossy Ivory', price: 320 },
        ],
      },
      {
        id: 'carry',
        code: '03',
        category: '03 · Carry & Travel',
        title: 'Canvas Tote & Branded Backpack',
        description: 'Everyday carry pieces tailored for cultural conferences, campus kits, and eco-conscious hospitality retail.',
        image: 'images/souvenirs/merchandise.jpg',
        items: [
          { id: 'tote-cream', name: 'Odisha Canvas Tote Bag', variant: 'Unbleached Cotton', price: 380 },
          { id: 'backpack-black', name: 'Odisha Branded Backpack', variant: 'Matte Black · Laptop Sleeve', price: 1650 },
        ],
      },
      {
        id: 'crafts',
        code: '04',
        category: '04 · Art & Handicrafts',
        title: 'Heritage Crafts & Handloom Weaves',
        description: 'Hand-carved teak Konark Sun Wheel, framed Pattachitra Tree of Life art, Sambalpuri Ikat handloom stoles, and hand-painted wooden chests.',
        image: 'images/souvenirs/art-handicrafts.jpg',
        items: [
          { id: 'konark-wheel', name: 'Carved Wooden Konark Wheel', variant: 'Natural Teak · Plinth', price: 1450 },
          { id: 'pattachitra', name: 'Framed Pattachitra Wall Art', variant: 'Tree of Life · Hardwood', price: 2800 },
          { id: 'ikat-stole', name: 'Sambalpuri Ikat Handloom Stole', variant: 'Crimson & Charcoal', price: 1150 },
          { id: 'wooden-box', name: 'Hand-Painted Wooden Treasure Box', variant: 'Artisan Lacquer', price: 1250 },
        ],
      },
      {
        id: 'souvenirs',
        code: '05',
        category: '05 · Souvenirs & Gifts',
        title: 'Keepsakes & Desk Accents',
        description: 'Laser-engraved wooden keychains, illustrated Odisha heritage coasters, miniature Pipili appliqué umbrella lamps, and painted desk pen holders.',
        image: 'images/souvenirs/souvenirs-gifts.jpg',
        items: [
          { id: 'keychains', name: 'Odisha Engraved Keychain Set', variant: 'Set of 5 · Wood', price: 450 },
          { id: 'coasters', name: 'Odisha Illustrated Coaster Pack', variant: 'Set of 4 · Cork-Backed', price: 520 },
          { id: 'pipili-lamp', name: 'Miniature Pipili Appliqué Lamp', variant: 'Traditional Multicolor', price: 980 },
          { id: 'pen-holder', name: 'Hand-Painted Desk Pen Holder', variant: 'Emerald & Gold Floral', price: 490 },
        ],
      },
      {
        id: 'giftboxes',
        code: '06',
        category: '06 · Premium Gift Boxes',
        title: 'Signature Odisha Gift Collections',
        description: 'Matte-black magnetic collector box embossed with the gold Konark Wheel (housing a mug, mini Konark wheel & Ikat stole), plus ribbon-wrapped ivory editions.',
        image: 'images/souvenirs/premium-gifts.jpg',
        items: [
          { id: 'collector-box', name: 'Signature Black Collector Box', variant: 'Mug + Wheel + Ikat Stole', price: 2450 },
          { id: 'heritage-box', name: 'Ribbon-Wrapped Heritage Box', variant: 'Ivory & Crimson Satin', price: 1650 },
        ],
      },
    ];

    // ---------------------------------------------------------------
    // DOM References & Sample Bag State
    // ---------------------------------------------------------------
    const stageCat = document.getElementById('stageCat');
    const stageTitle = document.getElementById('stageTitle');
    const stageDesc = document.getElementById('stageDesc');
    const stageItemsList = document.getElementById('stageItemsList');
    const stageDots = document.getElementById('stageDots');
    const showcaseGrid = document.getElementById('showcaseGrid');

    const bagDrawer = document.getElementById('bagDrawer');
    const bagItemsEl = document.getElementById('bagItems');
    const bagCountEl = document.getElementById('bagCount');
    const bagTotalEl = document.getElementById('bagTotal');
    const bagWaLink = document.getElementById('bagWhatsappLink');
    const bagMailLink = document.getElementById('bagEmailLink');

    let activeIndex = 0;
    const bag = [];

    function renderBag() {
      const totalQty = bag.reduce((s, item) => s + item.qty, 0);
      const totalVal = bag.reduce((s, item) => s + item.price * item.qty, 0);
      if (bagCountEl) bagCountEl.textContent = String(totalQty);
      if (bagTotalEl) bagTotalEl.textContent = totalVal > 0 ? `₹${totalVal.toLocaleString('en-IN')}` : '₹0';

      if (!bagItemsEl) return;
      if (!bag.length) {
        bagItemsEl.innerHTML = '<p class="text-sm text-muted py-6">Your sample bag is empty. Add items from the 3D showroom or catalog to request samples or bulk pricing.</p>';
      } else {
        bagItemsEl.innerHTML = bag.map((item, idx) => `
          <div class="flex items-center justify-between gap-3 p-3 bg-cream/70 border border-sand">
            <div class="min-w-0">
              <strong class="block text-sm font-semibold text-ink truncate">${item.name}</strong>
              <span class="block text-xs text-muted">${item.variant} · ₹${item.price.toLocaleString('en-IN')}/unit</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button type="button" data-qty-dec="${idx}" class="w-6 h-6 border border-sand text-xs text-ink hover:border-orange cursor-pointer bg-ivory">-</button>
              <span class="text-xs font-semibold w-5 text-center">${item.qty}</span>
              <button type="button" data-qty-inc="${idx}" class="w-6 h-6 border border-sand text-xs text-ink hover:border-orange cursor-pointer bg-ivory">+</button>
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

    function addToBag(item, image, btnEl) {
      const existing = bag.find(i => i.name === item.name && i.variant === item.variant);
      if (existing) existing.qty += 1;
      else bag.push({ name: item.name, price: item.price, variant: item.variant, qty: 1 });
      renderBag();

      if (bagCountEl) {
        bagCountEl.classList.add('scale-125');
        setTimeout(() => bagCountEl.classList.remove('scale-125'), 260);
      }

      if (window.playBagDrop3D) {
        window.playBagDrop3D({ image });
      }

      if (btnEl) {
        const orig = btnEl.textContent;
        btnEl.textContent = '✓ Added';
        setTimeout(() => { btnEl.textContent = orig; }, 1100);
      }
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
    document.getElementById('bagCloseBtn')?.addEventListener('click', closeBag);
    bagDrawer?.addEventListener('click', e => {
      if (e.target === bagDrawer) closeBag();
    });

    // ---------------------------------------------------------------
    // Active Showcase Panel & 6-Showcase Catalog Grid
    // ---------------------------------------------------------------
    function updateActivePanel(idx) {
      activeIndex = ((idx % showcases.length) + showcases.length) % showcases.length;
      const sc = showcases[activeIndex];
      if (stageCat) stageCat.textContent = sc.category;
      if (stageTitle) stageTitle.textContent = sc.title;
      if (stageDesc) stageDesc.textContent = sc.description;

      if (stageItemsList) {
        stageItemsList.innerHTML = sc.items.map(it => `
          <div class="flex items-center justify-between gap-3 p-2.5 bg-cream/65 border border-sand">
            <div class="min-w-0">
              <strong class="block text-[13px] font-semibold text-ink truncate">${it.name}</strong>
              <span class="block text-[11.5px] text-muted">${it.variant} · ₹${it.price.toLocaleString('en-IN')}</span>
            </div>
            <button type="button" data-stage-add="${it.id}" class="shrink-0 bg-ink hover:bg-orange text-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer">+ Add</button>
          </div>
        `).join('');

        stageItemsList.querySelectorAll('[data-stage-add]').forEach(btn => {
          btn.addEventListener('click', () => {
            const item = sc.items.find(x => x.id === btn.getAttribute('data-stage-add'));
            if (item) addToBag(item, sc.image, btn);
          });
        });
      }

      if (stageDots) {
        stageDots.querySelectorAll('.stage-dot').forEach((dot, dIdx) => {
          dot.classList.toggle('active', dIdx === activeIndex);
        });
      }

      if (window.focusShowroomIndex) {
        window.focusShowroomIndex(activeIndex);
      }
    }

    if (stageDots) {
      stageDots.innerHTML = showcases.map((sc, i) => `
        <button type="button" data-dot-idx="${i}" class="stage-dot ${i === 0 ? 'active' : ''} px-2.5 py-1 text-[11px] font-semibold bg-ivory/90 border border-sand text-ink hover:border-orange transition-colors cursor-pointer">${sc.code}</button>
      `).join('');
      stageDots.querySelectorAll('[data-dot-idx]').forEach(btn => {
        btn.addEventListener('click', () => updateActivePanel(parseInt(btn.getAttribute('data-dot-idx'), 10)));
      });
    }

    document.getElementById('stagePrevBtn')?.addEventListener('click', () => updateActivePanel(activeIndex - 1));
    document.getElementById('stageNextBtn')?.addEventListener('click', () => updateActivePanel(activeIndex + 1));

    if (showcaseGrid) {
      showcaseGrid.innerHTML = showcases.map((sc, sIdx) => `
        <article class="showcase-card bg-ivory border border-sand flex flex-col justify-between overflow-hidden">
          <div>
            <div class="relative aspect-[16/10] overflow-hidden bg-cream border-b border-sand cursor-pointer" data-focus-showcase="${sIdx}">
              <img src="${sc.image}" alt="${sc.title}" loading="lazy" class="w-full h-full object-cover block">
            </div>
            <div class="p-5">
              <span class="block text-[11px] font-semibold uppercase tracking-[0.12em] text-orange mb-1">${sc.category}</span>
              <h3 class="font-serif text-2xl text-ink mb-2">${sc.title}</h3>
              <p class="text-[13px] leading-relaxed text-muted mb-4">${sc.description}</p>
            </div>
          </div>

          <div class="px-5 pb-5 pt-3 border-t border-sand/80 space-y-2">
            ${sc.items.map(it => `
              <div class="flex items-center justify-between gap-2 text-[12.5px]">
                <span class="text-ink font-medium truncate">${it.name}</span>
                <div class="flex items-center gap-3 shrink-0">
                  <span class="font-semibold text-ink">₹${it.price.toLocaleString('en-IN')}</span>
                  <button type="button" data-grid-add="${sIdx}:${it.id}" class="text-[11.5px] font-semibold text-orange hover:text-ink transition-colors cursor-pointer bg-transparent border-0">+ Add</button>
                </div>
              </div>
            `).join('')}
          </div>
        </article>
      `).join('');

      showcaseGrid.querySelectorAll('[data-focus-showcase]').forEach(el => {
        el.addEventListener('click', () => {
          const idx = parseInt(el.getAttribute('data-focus-showcase'), 10);
          updateActivePanel(idx);
          document.getElementById('showroom')?.scrollIntoView({ behavior: 'smooth' });
        });
      });

      showcaseGrid.querySelectorAll('[data-grid-add]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [sIdxStr, itemId] = btn.getAttribute('data-grid-add').split(':');
          const sc = showcases[parseInt(sIdxStr, 10)];
          const item = sc?.items.find(x => x.id === itemId);
          if (item) addToBag(item, sc.image, btn);
        });
      });
    }

    updateActivePanel(0);
    renderBag();
    initShowroom3D();
    initBagDrop3D();

    // ---------------------------------------------------------------
    // 3D Curved Gallery Showroom (Three.js r128)
    // ---------------------------------------------------------------
    function initShowroom3D() {
      const canvas = document.getElementById('showroomCanvas');
      if (!canvas || typeof THREE === 'undefined') return;

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1.6, 0.1, 50);
      camera.position.set(0, 1.35, 6.4);
      camera.lookAt(0, 0.45, 0);

      function resizeShowroom() {
        const parent = canvas.parentElement;
        if (!parent) return;
        const w = parent.clientWidth || 720;
        const h = parent.clientHeight || 440;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resizeShowroom();
      window.addEventListener('resize', resizeShowroom);

      // Warm museum lighting
      scene.add(new THREE.HemisphereLight(0xfff8ef, 0xb8a892, 0.95));
      const key = new THREE.DirectionalLight(0xfff4e6, 1.15);
      key.position.set(4, 8, 6);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      scene.add(key);

      // Subtle warm gallery floor
      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(14, 64),
        new THREE.MeshStandardMaterial({ color: 0xe6ddd0, roughness: 0.78, metalness: 0.05 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -0.85;
      floor.receiveShadow = true;
      scene.add(floor);

      // Build 6 curved gallery plaques in a 3D ring
      const ringGroup = new THREE.Group();
      scene.add(ringGroup);

      const texLoader = new THREE.TextureLoader();
      const radius = 3.3;
      const frameMat = new THREE.MeshStandardMaterial({ color: 0x181a1f, roughness: 0.42, metalness: 0.25 });
      const brassMat = new THREE.MeshStandardMaterial({ color: 0xc89b4b, roughness: 0.28, metalness: 0.8 });
      const plaqueMeshes = [];

      showcases.forEach((sc, i) => {
        const angle = (i / showcases.length) * Math.PI * 2;
        const plaque = new THREE.Group();
        plaque.position.set(Math.sin(angle) * radius, 0.45, Math.cos(angle) * radius);
        plaque.rotation.y = angle;
        plaque.userData = { index: i };

        // Architectural dark frame + brass trim + crisp photo face
        const frame = new THREE.Mesh(new THREE.BoxGeometry(2.34, 1.62, 0.08), frameMat);
        frame.castShadow = true;
        frame.userData = { index: i };
        plaque.add(frame);

        const trim = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.03, 0.095), brassMat);
        trim.position.y = -0.81;
        plaque.add(trim);

        const tex = texLoader.load(sc.image);
        tex.encoding = THREE.sRGBEncoding;
        const photo = new THREE.Mesh(
          new THREE.PlaneGeometry(2.18, 1.46),
          new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 })
        );
        photo.position.z = 0.045;
        photo.userData = { index: i };
        plaque.add(photo);

        // Minimal pedestal plinth below plaque
        const plinth = new THREE.Mesh(
          new THREE.BoxGeometry(1.5, 0.24, 0.42),
          new THREE.MeshStandardMaterial({ color: 0xd6cab8, roughness: 0.7 })
        );
        plinth.position.y = -1.18;
        plinth.castShadow = true;
        plaque.add(plinth);

        ringGroup.add(plaque);
        plaqueMeshes.push(frame, photo);
      });

      let targetYaw = 0;
      let currentYaw = 0;
      let isDragging = false;
      let prevX = 0;
      let dragDelta = 0;

      window.focusShowroomIndex = function focusShowroomIndex(idx) {
        const step = (Math.PI * 2) / showcases.length;
        targetYaw = -idx * step;
      };

      canvas.addEventListener('pointerdown', e => {
        isDragging = true;
        prevX = e.clientX;
        dragDelta = 0;
      });
      window.addEventListener('pointerup', e => {
        if (!isDragging) return;
        isDragging = false;
        if (Math.abs(dragDelta) < 6) {
          // Click to focus nearest plaque
          const rect = canvas.getBoundingClientRect();
          const ndc = new THREE.Vector2(
            ((e.clientX - rect.left) / rect.width) * 2 - 1,
            -((e.clientY - rect.top) / rect.height) * 2 + 1
          );
          const raycaster = new THREE.Raycaster();
          raycaster.setFromCamera(ndc, camera);
          const hits = raycaster.intersectObjects(plaqueMeshes, false);
          if (hits.length > 0 && typeof hits[0].object.userData.index === 'number') {
            updateActivePanel(hits[0].object.userData.index);
          }
        }
      });
      window.addEventListener('pointermove', e => {
        if (!isDragging) return;
        const dx = e.clientX - prevX;
        dragDelta += Math.abs(dx);
        targetYaw += dx * 0.006;
        prevX = e.clientX;
      }, { passive: true });

      const clock = new THREE.Clock();
      function animateShowroom() {
        requestAnimationFrame(animateShowroom);
        const dt = Math.min(clock.getDelta(), 0.05);
        currentYaw += (targetYaw - currentYaw) * (1 - Math.exp(-6.5 * dt));
        ringGroup.rotation.y = currentYaw;
        renderer.render(scene, camera);
      }
      animateShowroom();
    }
  });

  // -----------------------------------------------------------------
  // 3D Animated Bag & Falling Product Drop Effect (Three.js r128)
  // -----------------------------------------------------------------
  function initBagDrop3D() {
    const canvas = document.getElementById('bagDropCanvas');
    if (!canvas || typeof THREE === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(canvas.clientWidth || 270, canvas.clientHeight || 290, false);
    renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, (canvas.clientWidth || 270) / (canvas.clientHeight || 290), 0.1, 30);
    camera.position.set(0, 1.15, 4.6);
    camera.lookAt(0, 0.25, 0);

    scene.add(new THREE.HemisphereLight(0xfff5e8, 0x0b1524, 0.95));
    const key = new THREE.DirectionalLight(0xfff2e0, 1.35);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.PointLight(0xd94e14, 1.6, 12);
    rim.position.set(-2.5, 2.2, 2);
    scene.add(rim);

    function makeBagFrontTex() {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 512;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#0f1b2e';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
      ctx.lineWidth = 8;
      ctx.strokeRect(26, 26, 460, 460);

      ctx.save();
      ctx.translate(256, 215);
      ctx.strokeStyle = '#e5b94c';
      ctx.fillStyle = '#e5b94c';
      ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(0, 0, 95, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ctx.lineWidth = i % 2 === 0 ? 7 : 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 24, Math.sin(a) * 24);
        ctx.lineTo(Math.cos(a) * 90, Math.sin(a) * 90);
        ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#faf7f2';
      ctx.font = '600 44px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('THE S-ACE', 256, 375);

      ctx.fillStyle = '#ff6b35';
      ctx.font = '500 22px sans-serif';
      ctx.fillText('ODISHA BOUTIQUE', 256, 418);

      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      return tex;
    }

    const bagGroup = new THREE.Group();
    bagGroup.position.set(0, -0.35, 0);
    bagGroup.rotation.set(0.14, -0.32, 0);

    const bagWallMat = new THREE.MeshStandardMaterial({ color: 0x0f1b2e, roughness: 0.65, metalness: 0.12 });
    const bagFrontMat = new THREE.MeshStandardMaterial({ map: makeBagFrontTex(), roughness: 0.55, metalness: 0.1 });
    const bagInnerMat = new THREE.MeshStandardMaterial({ color: 0x050911, roughness: 0.9, side: THREE.BackSide });

    const bw = 1.28, bh = 1.38, bd = 0.64, wt = 0.04;
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, wt), bagFrontMat);
    frontWall.position.set(0, bh / 2, bd / 2);
    bagGroup.add(frontWall);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, wt), bagWallMat);
    backWall.position.set(0, bh / 2, -bd / 2);
    bagGroup.add(backWall);

    [-1, 1].forEach(side => {
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(wt, bh, bd), bagWallMat);
      sideWall.position.set(side * (bw / 2 - wt / 2), bh / 2, 0);
      bagGroup.add(sideWall);
    });

    const bottomWall = new THREE.Mesh(new THREE.BoxGeometry(bw, wt, bd), bagWallMat);
    bottomWall.position.set(0, wt / 2, 0);
    bagGroup.add(bottomWall);

    const innerCavity = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.06, bh - 0.06, bd - 0.06), bagInnerMat);
    innerCavity.position.set(0, bh / 2, 0);
    bagGroup.add(innerCavity);

    const handleMat = new THREE.MeshStandardMaterial({ color: 0xd94e14, roughness: 0.4, metalness: 0.25 });
    [-bd / 2 + 0.03, bd / 2 - 0.03].forEach(zPos => {
      const hCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.28, bh - 0.02, zPos),
        new THREE.Vector3(-0.24, bh + 0.34, zPos),
        new THREE.Vector3(0, bh + 0.44, zPos),
        new THREE.Vector3(0.24, bh + 0.34, zPos),
        new THREE.Vector3(0.28, bh - 0.02, zPos),
      ]);
      bagGroup.add(new THREE.Mesh(new THREE.TubeGeometry(hCurve, 24, 0.026, 10, false), handleMat));
    });

    scene.add(bagGroup);

    const texLoader = new THREE.TextureLoader();
    const texCache = {};
    const fallingItems = [];
    const sparks = [];
    let isRunning = false;
    let bagScale = 0;
    let bagTargetScale = 0;
    let bounceVel = 0;
    let bounceOffset = 0;
    let hideTimer = null;
    const clock = new THREE.Clock();

    function spawnSparks() {
      const sparkGeo = new THREE.SphereGeometry(0.035, 8, 8);
      for (let i = 0; i < 16; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0xd94e14 : 0xe5b94c,
          transparent: true,
          opacity: 1,
        });
        const m = new THREE.Mesh(sparkGeo, mat);
        m.position.set((Math.random() - 0.5) * 0.5, 0.95, (Math.random() - 0.5) * 0.25);
        scene.add(m);
        sparks.push({
          mesh: m,
          vx: (Math.random() - 0.5) * 2.2,
          vy: 1.4 + Math.random() * 1.8,
          vz: (Math.random() - 0.5) * 1.6,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.25,
        });
      }
    }

    function spawnProductParcel(product) {
      let tex = texCache[product.image];
      if (!tex) {
        tex = texLoader.load(product.image);
        tex.encoding = THREE.sRGBEncoding;
        texCache[product.image] = tex;
      }

      const parcel = new THREE.Group();
      const sideMat = new THREE.MeshStandardMaterial({ color: 0xe5b94c, roughness: 0.35, metalness: 0.65 });
      const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4 });
      parcel.add(new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.54, 0.14),
        [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]
      ));

      parcel.position.set(-0.55, 2.35, 0.2);
      parcel.scale.setScalar(0.2);
      scene.add(parcel);

      fallingItems.push({
        mesh: parcel,
        t: 0,
        duration: 0.72,
        startX: -0.55 + (Math.random() - 0.5) * 0.3,
        spinX: (Math.random() > 0.5 ? 1 : -1) * 5.5,
        spinY: (Math.random() > 0.5 ? 1 : -1) * 6.5,
        caught: false,
      });
    }

    function tick() {
      if (!isRunning) return;
      requestAnimationFrame(tick);

      const dt = Math.min(clock.getDelta(), 0.05);
      bagScale += (bagTargetScale - bagScale) * (1 - Math.exp(-10 * dt));

      bounceVel += (-bounceOffset * 180 - bounceVel * 14) * dt;
      bounceOffset += bounceVel * dt;

      const sx = bagScale * (1 - bounceOffset * 0.45);
      const sy = bagScale * (1 + bounceOffset * 0.65);
      const sz = bagScale * (1 - bounceOffset * 0.45);
      bagGroup.scale.set(Math.max(0.001, sx), Math.max(0.001, sy), Math.max(0.001, sz));
      bagGroup.rotation.y = -0.32 + Math.sin(clock.elapsedTime * 2.2) * 0.08;

      for (let i = fallingItems.length - 1; i >= 0; i--) {
        const it = fallingItems[i];
        it.t += dt / it.duration;
        const p = Math.min(1, it.t);

        const arcY = 2.15 + Math.sin(p * Math.PI * 0.72) * 0.75 - p * p * 2.55;
        const arcX = it.startX * (1 - p);
        const arcZ = 0.2 * (1 - p);
        const popScale = p < 0.25 ? THREE.MathUtils.lerp(0.2, 1.05, p / 0.25) : THREE.MathUtils.lerp(1.05, 0.55, (p - 0.25) / 0.75);

        it.mesh.position.set(arcX, arcY, arcZ);
        it.mesh.scale.setScalar(popScale);
        it.mesh.rotation.x += it.spinX * dt;
        it.mesh.rotation.y += it.spinY * dt;

        if (p >= 0.85 && !it.caught) {
          it.caught = true;
          bounceVel = -2.8;
          spawnSparks();
        }
        if (p >= 1) {
          scene.remove(it.mesh);
          fallingItems.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += dt;
        sp.vy -= 4.5 * dt;
        sp.mesh.position.x += sp.vx * dt;
        sp.mesh.position.y += sp.vy * dt;
        sp.mesh.position.z += sp.vz * dt;
        const left = Math.max(0, 1 - sp.life / sp.maxLife);
        sp.mesh.material.opacity = left;
        sp.mesh.scale.setScalar(left);
        if (sp.life >= sp.maxLife) {
          scene.remove(sp.mesh);
          sparks.splice(i, 1);
        }
      }

      renderer.render(scene, camera);

      if (bagTargetScale === 0 && bagScale < 0.02 && fallingItems.length === 0 && sparks.length === 0) {
        isRunning = false;
        canvas.classList.add('hidden');
      }
    }

    window.playBagDrop3D = function playBagDrop3D(product) {
      canvas.classList.remove('hidden');
      const w = canvas.clientWidth || 270;
      const h = canvas.clientHeight || 290;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      bagTargetScale = 1;
      spawnProductParcel(product);

      if (!isRunning) {
        isRunning = true;
        clock.getDelta();
        tick();
      }

      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        bagTargetScale = 0;
      }, 2100);
    };
  }
})();
