/* Portfolio behaviour: side trail, speech bubble, copy buttons, contact form. */
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  /* ---------- Image fallbacks (used until you add your own files) ---------- */
  $$("img[data-fallback]").forEach((img) => {
    const useFallback = () => { img.onerror = null; img.src = img.dataset.fallback; };
    img.onerror = useFallback;
    if (img.complete && !img.naturalWidth) useFallback();
  });

  /* ---------- Trail ---------- */
  const sections = $$(".section");
  const navLinks = $$(".nav nav a");
  const svg = $("#trail-svg");
  const base = $("#trail-base");
  const done = $("#trail-done");
  const nodeGroup = $("#trail-nodes");
  const character = $("#character");
  const bubble = $("#bubble");
  const SVG_NS = "http://www.w3.org/2000/svg";
  const LABELS = ["HOME", "ABOUT", "QUESTS", "CONTACT"];

  let total = 0;          // path length
  let nodeLengths = [];   // distance along the path for each node
  let nodes = [];
  let target = 0;         // where the character should be
  let current = 0;        // where it is now (eases toward target)
  let active = -1;
  let frame = 0;
  let bubbleTimer;

  // Draw a winding path that fits the current rail size
  function buildTrail() {
    const { width, height } = svg.getBoundingClientRect();
    const mobile = width < 100;
    const x = mobile ? width / 2 : 64;
    const sway = mobile ? 9 : 28;
    const top = mobile ? 50 : 100;   // room for the character
    const bottom = height - 30;
    const step = (bottom - top) / (sections.length - 1);

    let d = `M ${x} ${top}`;
    for (let i = 1; i < sections.length; i++) {
      const y0 = top + step * (i - 1);
      const bend = i % 2 ? sway : -sway;
      d += ` C ${x + bend} ${y0 + step / 3}, ${x + bend} ${y0 + (step * 2) / 3}, ${x} ${y0 + step}`;
    }
    base.setAttribute("d", d);
    done.setAttribute("d", d);
    total = base.getTotalLength();
    done.style.strokeDasharray = total;

    nodeGroup.textContent = "";
    nodeLengths = sections.map((_, i) => (total * i) / (sections.length - 1));
    nodes = sections.map((section, i) => {
      const y = top + step * i;
      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", "node");
      g.innerHTML = `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" rx="2" transform="rotate(45 ${x} ${y})"/>
        <text x="${x + 40}" y="${y + 4}">${LABELS[i]}</text>`;
      g.addEventListener("click", () => section.scrollIntoView());
      nodeGroup.appendChild(g);
      return g;
    });
    update();
    current = target;
    draw();
  }

  // Convert scroll position into a distance along the path.
  // The character lands on node N exactly when section N reaches the top.
  function update() {
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    const offset = $(".nav").offsetHeight;
    const stops = sections.map((s) => Math.min(s.offsetTop - offset, maxScroll));
    stops[0] = 0;

    let i = 0;
    while (i < stops.length - 2 && scrollY >= stops[i + 1]) i++;
    const span = stops[i + 1] - stops[i] || 1;
    const t = Math.min(Math.max((scrollY - stops[i]) / span, 0), 1);
    target = nodeLengths[i] + t * (nodeLengths[i + 1] - nodeLengths[i]);

    // Section in view = the last one whose top passed 45% of the screen
    let index = 0;
    sections.forEach((s, n) => { if (s.getBoundingClientRect().top <= innerHeight * 0.45) index = n; });
    if (scrollY >= maxScroll - 2) index = sections.length - 1;
    setActive(index);

    if (!frame) frame = requestAnimationFrame(animate);
  }

  function setActive(index) {
    if (index === active) return;
    active = index;
    navLinks.forEach((a, n) => a.classList.toggle("active", n === index));
    bubble.textContent = sections[index].dataset.say;
    bubble.classList.remove("pop");
    void bubble.offsetWidth; // restart the pop animation
    bubble.classList.add("pop", "show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 2500); // mobile only fades
  }

  function draw() {
    const p = base.getPointAtLength(current);
    character.style.transform = `translate(${p.x}px, ${p.y}px)`;
    character.classList.toggle("near-top", p.y < 165); // no room above: bubble goes below
    done.style.strokeDashoffset = total - current;
    nodes.forEach((n, i) => n.classList.toggle("reached", current >= nodeLengths[i] - 2));
  }

  function animate() {
    current += (target - current) * (reduceMotion ? 1 : 0.14);
    if (Math.abs(target - current) < 0.5) current = target;
    draw();
    frame = current === target ? 0 : requestAnimationFrame(animate);
  }

  addEventListener("scroll", update, { passive: true });
  // Rebuild when the window or content height changes (also covers late-loading images and fonts)
  addEventListener("resize", buildTrail);
  new ResizeObserver(() => update()).observe(document.body);
  buildTrail();

  /* ---------- Fill stat bars when the card scrolls into view ---------- */
  new IntersectionObserver(([entry], observer) => {
    if (entry.isIntersecting) { entry.target.classList.add("shown"); observer.disconnect(); }
  }, { threshold: 0.3 }).observe($(".stats"));

  /* ---------- Placeholder project links: remove data-todo once you add real URLs ---------- */
  $$("[data-todo]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    a.textContent = "Coming soon";
  }));

  /* ---------- Quick copy ---------- */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback for browsers that block the Clipboard API (e.g. some file:// pages)
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    }
  }
  $$("[data-copy]").forEach((button) => button.addEventListener("click", async () => {
    button.textContent = (await copyText(button.dataset.copy)) ? "Copied!" : "Copy failed";
    setTimeout(() => { button.textContent = "Copy"; }, 1600);
  }));

  /* ---------- Contact form ---------- */
  const form = $("#contact-form");
  const status = $("#form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const { email, endpoint } = form.dataset;

    if (!endpoint) { // no form service configured: open the visitor's email app
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
      location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      status.textContent = "Opening your email app. Press send there to deliver it.";
      return;
    }
    status.textContent = "Sending...";
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = "Message sent. Thank you!";
    } catch {
      status.textContent = `Could not send. Please email ${email} instead.`;
    }
  });

  $("#year").textContent = new Date().getFullYear();
})();
