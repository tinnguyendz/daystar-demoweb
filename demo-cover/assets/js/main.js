/* Demo cover Daystar: parallax nhiều lớp khi cuộn, lệch nhẹ theo chuột, lá ngân hạnh rơi. */
(() => {
  const cover = document.getElementById("cover");
  const hdr = document.querySelector(".hdr");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s) => cover.querySelector(s);

  const scene = document.getElementById("scene");
  if (hdr) {
    // Header đặc lại khi đáy cảnh lên quá 80px đầu màn hình (dùng IntersectionObserver, không đọc bố cục khi cuộn)
    new IntersectionObserver(([en]) => hdr.classList.toggle("is-solid", !en.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px" }).observe(scene);
  }

  if (reduce) return;

  // Camera tiến về phía trước. Lớp ở độ sâu D phóng theo D / (D - c), c là quãng camera đã đi.
  // Lớp càng gần (D nhỏ) càng phóng nhanh và bay khỏi khung trước. m = độ lệch theo chuột (px).
  const layers = [
    { el: $(".ly--1"), D: 10, m: 4 },
    { el: $(".ly--haze"), D: 10, m: 4, haze: true },
    { el: $(".ly--shade"), D: 10, m: 4 },
    { el: $(".ly--2"), D: 6, m: 8 },
    { el: $(".ly--word"), D: 4.4, m: 10, word: true },
    { el: $(".ly--word-front"), D: 4.4, m: 10, word: true },
    { el: $(".ly--3"), D: 4, m: 14 },
    { el: $(".ly--3f"), D: 4, m: 14 },
    { el: $(".ly--lal"), D: 2.6, m: 22, intro: -9 },
    { el: $(".ly--lar"), D: 2.6, m: 22, intro: 9 },
    { el: $(".ly--4l"), D: 2.6, m: 22, intro: -9 },
    { el: $(".ly--4r"), D: 2.6, m: 22, intro: 9 },
    { el: $(".ly--leaves"), D: 2.2, m: 0 },
    { el: $(".ly--5l"), D: 1.8, m: 30, intro: -6 },
    { el: $(".ly--5r"), D: 1.8, m: 30, intro: 6 },
  ];
  // Núi Phú Sĩ nét (cùng ảnh với cảnh cuối) đặt thẳng vào lớp trời, nên suốt đoạn chuyển chỉ có một ngọn núi
  const fjLy = $(".ly--fj");
  const fjTint = $(".ly--fjt"); // bản phủ màu ấm, chỉ đổi opacity (thay cho filter)
  if (fjLy) layers.splice(1, 0, { el: fjLy, D: 10, m: 4, fj: true });
  const CAM = 3.7; // quãng đi tối đa: vừa xuyên qua cổng (D = 4)
  const body = cover.querySelector(".cover__body");
  const slogan = cover.querySelector(".cover__slogan");
  const hint = cover.querySelector(".cover__scroll");
  const stage = cover.querySelector(".stage");
  const fuji = cover.querySelector(".fuji");
  const fujiFg = cover.querySelector(".fuji--fg");
  const lg = cover.querySelector(".lg");
  const lgGlow = cover.querySelector(".lg-glow");
  const lgIcon = cover.querySelector(".lg-icon");
  const lgShard = cover.querySelector(".lg-shard");
  const lgStar = cover.querySelector(".lg-star");
  const lgPen = cover.querySelector(".lg-ring-pen");
  const set = (el, o, tf) => { el.style.opacity = String(o); if (tf !== undefined) el.style.transform = tf; };

  let p = 0, mx = 0, my = 0, tmx = 0, tmy = 0;
  const forceP = parseFloat(new URLSearchParams(location.search).get("p")); // kiểm tra: ?p=0.5 ghim cảnh ở mốc 50%
  const t0 = performance.now();
  const INTRO = 1800;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const inOut = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
  const seg = (v, a, b) => clamp((v - a) / (b - a)); // tiến độ 0..1 trong đoạn [a, b]

  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    tmx = e.clientX / innerWidth * 2 - 1;
    tmy = e.clientY / innerHeight * 2 - 1;
  }, { passive: true });

  let visible = true;
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    cover.classList.toggle("is-live", visible); // will-change chỉ bật khi cảnh đang trên màn hình
  }).observe(scene);

  // Đo bố cục một lần (và khi đổi cỡ cửa sổ). Trong frame() chỉ ghi style, không đọc lại kích thước.
  const G = {};
  let stageScale = 1;
  function measure() {
    G.sceneTop = scene.getBoundingClientRect().top + scrollY;
    G.sceneH = scene.offsetHeight;
    G.cw = cover.offsetWidth; G.ch = cover.offsetHeight;
    G.sw = stage.offsetWidth; G.sh = stage.offsetHeight; G.st = stage.offsetTop;
    if (fjLy) {
      G.pw = fjLy.offsetWidth; G.ph = fjLy.offsetHeight;
      G.Px = fjLy.offsetLeft + G.pw / 2; G.Py = fjLy.offsetTop + G.ph / 2;
    }
    G.narrow = innerWidth <= 640; G.vh = innerHeight;
    dirty = true;
  }
  let dirty = true;
  measure();
  addEventListener("resize", measure);
  addEventListener("load", measure);

  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (!visible) return;
    drawLeaves(dt);
    const target = clamp((scrollY - G.sceneTop) / (G.sceneH - G.ch));
    const introOn = isNaN(forceP) && now - t0 < INTRO + 50;
    // Cảnh đứng yên (không cuộn, chuột không động, hết intro): bỏ qua, không ghi lại style
    if (!dirty && !introOn && Math.abs(target - p) < 1e-4 && Math.abs(tmx - mx) < 1e-3 && Math.abs(tmy - my) < 1e-3) return;
    dirty = false;
    p = isNaN(forceP) ? p + (target - p) * 0.1 : forceP;
    mx += (tmx - mx) * 0.06;
    my += (tmy - my) * 0.06;
    const i = isNaN(forceP) ? 1 - ease(clamp((now - t0) / INTRO)) : 0; // 1 → 0 khi mở trang
    const c = CAM * inOut(seg(p, 0.04, 0.5));

    const zk = inOut(seg(p, 0.26, 0.42));
    const zoom = 1;
    // Tính phép phóng sao cho lớp núi (cùng ảnh với Phú Sĩ cuối) khớp đúng vị trí và kích thước ảnh cuối
    let Z = null;
    if (fjLy) {
      const sw = G.sw, sh = G.sh;
      const Ox = 0.5 * sw, Oy = 0.42 * sh;
      const s10 = Math.min(10 / (10 - c), 8);
      const mk = 1 - zk; // độ lệch chuột tắt dần khi phóng
      const tx = -mx * 4 * mk, ty = -my * 2 * mk;
      const pw = G.pw, Px = G.Px, Py = G.Py;
      const P1x = Ox + s10 * (Px - Ox) + tx, P1y = Oy + s10 * (Py - Oy) + ty;
      // khung ảnh Phú Sĩ cuối (object-fit: cover, vị trí 50% 40%, đẩy xuống 4%) trong toạ độ màn hình phủ
      const cw = G.cw, ch = G.ch;
      const bh = ch * 1.14, sc = Math.max(cw / 3200, bh / 1786);
      const iw = 3200 * sc, ih = 1786 * sc;
      const ix = (cw - iw) / 2 + iw / 2, iy = -0.14 * ch + (bh - ih) * 0.4 + 0.04 * bh + ih / 2;
      // đổi sang toạ độ trong stage (stage có thể bị scale trên điện thoại, gốc 50% 0)
      const f = stageScale;
      const sl = (cw - sw) / 2, st = G.st;
      const Qx = (ix - sl - sw / 2) / f + sw / 2, Qy = (iy - st) / f;
      const r = Math.pow((iw / f) / (s10 * pw), zk);
      Z = { r, Ax: P1x + (Qx - P1x) * zk, Ay: P1y + (Qy - P1y) * zk, P1x, P1y, Ox, Oy };
    }
    for (const L of layers) {
      const gap = L.D - c;
      let s = Math.min(gap > 0.05 ? L.D / gap : 8, 8);
      let op = clamp((6.5 - s) / 3);           // quá to thì mờ dần, như đi xuyên qua
      if (L.word) op *= 1 - seg(p, 0.06, 0.23);
      if (L.haze) op *= 1 - seg(c / CAM, 0.05, 0.6); // núi rõ dần
      if (L.D >= 6) s *= zoom; // trời, núi, đồi: zoom sát vào núi trước khi chuyển sang lớp Phú Sĩ cuối
      if (L.intro) s *= 1 + 0.04 * i;
      const x = (L.intro || 0) * i;
      if (Z && L.D >= 6) {
        // hợp phép camera (gốc O) với phép phóng tới khung ảnh cuối
        const mk = 1 - zk, tx = -mx * L.m * mk, ty = -my * L.m * 0.5 * mk;
        const ox = L.fj ? G.Px : Z.Ox; // lớp núi có gốc ở tâm của nó
        const oy = L.fj ? G.Py : Z.Oy;
        // camera của lớp: x' = Z.O + s(x - Z.O) + t ; phóng: x'' = A + r(x' - P1)
        const S = Z.r * s;
        const cx = Z.Ax + Z.r * (Z.Ox + s * (ox - Z.Ox) + tx - Z.P1x) - ox;
        const cy = Z.Ay + Z.r * (Z.Oy + s * (oy - Z.Oy) + ty - Z.P1y) - oy;
        L.el.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${S})`;
        if (L.fj && fjTint) {
          fjTint.style.transform = L.el.style.transform;
          const t = op * (1 - zk);
          fjTint.style.opacity = String(t);
          fjTint.style.visibility = t < 0.01 ? "hidden" : "";
        }
      } else
      L.el.style.transform = `translate3d(calc(${x}% + ${-mx * L.m}px), ${-my * L.m * 0.5}px, 0) scale(${s})`;
      const o = op * (L.word ? 1 - i : 1);
      L.el.style.opacity = String(o);
      L.el.style.visibility = o < 0.01 ? "hidden" : "";
    }
    const b = 1 - (G.narrow ? seg(p, 0.13, 0.22) : seg(p, 0, 0.06));
    body.style.opacity = String(b * clamp((1 - i) * 1.4));
    body.style.transform = `translateY(${(1 - b) * -50 + i * 24}px)`;
    hint.style.opacity = String(b);
    // Điện thoại: cảnh thấp hơn màn hình, nên khi cụm chữ mờ đi thì phóng cảnh xuống cho kín, không để trống nền nâu
    if (G.narrow) {
      const fill = (G.vh - G.st) / G.sh; // tỉ lệ cần để phủ tới đáy
      const k = inOut(seg(p, 0.12, 0.26));
      stageScale = 1 + (Math.max(fill, 1) * 1.04 - 1) * k;
      stage.style.transform = `scale(${stageScale})`;
    } else if (stageScale !== 1) { stageScale = 1; stage.style.transform = ""; }
    // Cảnh kết: chuyển sang Phú Sĩ cận cảnh, câu hỏi, rồi logo
    const smooth = (t) => t * t * (3 - 2 * t);
    // Núi đã khớp nên chỉ có trời và đồi chuyển dần
    const fj = smooth(seg(p, 0.38, 0.5));
    stage.style.opacity = String(1 - smooth(seg(p, 0.42, 0.52)));
    const fjDrop = inOut(seg(p, 0.52, 0.72)); // hạ nhẹ núi xuống để chừa khoảng trời rộng phía trên đỉnh cho logo
    const fjTf = `translateY(${(1 - fjDrop) * 4 + fjDrop * 14}%)`;
    set(fuji, fj, fjTf);
    fuji.style.visibility = fj < 0.01 ? "hidden" : "";
    if (fujiFg) { set(fujiFg, fj, fjTf); fujiFg.style.visibility = fj < 0.01 ? "hidden" : ""; }
    const qIn = seg(p, 0.37, 0.45), qOut = seg(p, 0.65, 0.69); // câu hỏi hiện ngay khi nhìn thấy Phú Sĩ qua khung cổng
    set(slogan, qIn * (1 - qOut), `translateY(${(1 - qIn) * 30 - qOut * 20}px) scale(${0.96 + qIn * 0.04})`);

    const rise = ease(seg(p, 0.68, 0.85));      // ngôi sao trồi lên từ sau đỉnh núi
    const build = ease(seg(p, 0.72, 0.86));     // sao trắng + vòng trăng mở dần khi trồi lên
    const gone = seg(p, 0.93, 0.99);            // mờ đi khi cuộn tiếp
    lg.style.visibility = rise > 0 && gone < 1 ? "" : "hidden";
    set(lg, 1 - gone);
    set(lgGlow, rise * (0.95 - gone * 0.5), `translateY(${(1 - rise) * 45}%) scale(${0.65 + rise * 0.45})`);
    set(lgIcon, clamp(rise * 3), `translateY(${(1 - rise) * 165}%) scale(${0.78 + rise * 0.22})`);
    set(lgShard, 1);
    set(lgStar, build, `scale(${0.75 + build * 0.25}) rotate(${(1 - build) * -18}deg)`);
    lgPen.style.strokeDashoffset = String(1 - build);
  }
  // Lá ngân hạnh rơi (vẽ trong cùng vòng frame(), không chạy requestAnimationFrame riêng)
  const cv = $(".ly--leaves");
  const ctx = cv.getContext("2d");
  let W = 0, H = 0, dpr = 1;
  const leaves = [];
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
  }
  function spawn(init) {
    const z = 0.4 + Math.random() * 0.9; // gần thì to và rơi nhanh
    return {
      x: Math.random() * W * 1.1 - W * 0.05,
      y: init ? Math.random() * H : -20,
      z, r: (5 + Math.random() * 5) * z * (W / 1600),
      vy: (14 + Math.random() * 20) * z,
      vx: -6 - Math.random() * 10,
      a: Math.random() * 6.28, va: (Math.random() - 0.5) * 2.4,
      ph: Math.random() * 6.28,
      c: Math.random() < 0.7 ? "#F7C531" : "#E0A21C",
    };
  }
  function leaf(l) {
    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.rotate(l.a);
    ctx.globalAlpha = 0.55 + l.z * 0.4;
    ctx.fillStyle = l.c;
    ctx.beginPath(); // lá hình quạt
    ctx.moveTo(0, l.r * 0.9);
    ctx.quadraticCurveTo(-l.r * 1.25, -l.r * 0.2, -l.r * 0.9, -l.r * 0.85);
    ctx.quadraticCurveTo(0, -l.r * 1.15, l.r * 0.9, -l.r * 0.85);
    ctx.quadraticCurveTo(l.r * 1.25, -l.r * 0.2, 0, l.r * 0.9);
    ctx.fill();
    ctx.restore();
  }
  resize();
  addEventListener("resize", resize);
  const COUNT = innerWidth < 640 ? 14 : 26;
  for (let k = 0; k < COUNT; k++) leaves.push(spawn(true));
  function drawLeaves(dt) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (let k = 0; k < leaves.length; k++) {
      const l = leaves[k];
      l.ph += dt * 1.6;
      l.x += (l.vx + Math.sin(l.ph) * 18 * l.z) * dt;
      l.y += l.vy * dt;
      l.a += l.va * dt;
      if (l.y > H + 20 || l.x < -30) leaves[k] = spawn(false);
      leaf(l);
    }
  }
  requestAnimationFrame(frame);
})();
