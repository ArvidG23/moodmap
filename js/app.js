/* MoodMap 2.0 — SPA sin backend (GitHub Pages friendly)
   - Navegación hash (#/ruta)
   - Persistencia local (localStorage)
   - UI: modales, toasts
*/
(() => {
  "use strict";

  // ---------- Storage ----------
  const LS = {
    get(key, fallback = null) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      localStorage.setItem(key, JSON.stringify(value));
    },
    del(key) {
      localStorage.removeItem(key);
    },
    resetAll() {
      const keep = []; // (por si luego quieres conservar algo)
      Object.keys(localStorage).forEach(k => { if (!keep.includes(k)) localStorage.removeItem(k); });
    }
  };

  const KEY = {
    seeded: "mm_seeded_v1",
    user: "mm_user_v1",
    entries: "mm_entries_v1",
    connectOptIn: "mm_connect_optin_v1",
    requests: "mm_requests_v1",
    chats: "mm_chats_v1",
    coupons: "mm_coupons_v1",
    onboarding: "mm_onboarding_seen_v1",
  };

  // ---------- Data seed ----------
  const EMOTIONS = [
    { id: "happy", label: "Feliz", emoji: "😊", color: "m3" },
    { id: "calm", label: "Tranquil@", emoji: "😌", color: "m2" },
    { id: "motivated", label: "Motivad@", emoji: "🔥", color: "m1" },
    { id: "anxious", label: "Ansios@", emoji: "😬", color: "m5" },
    { id: "stressed", label: "Estresad@", emoji: "😣", color: "m6" },
    { id: "sad", label: "Triste", emoji: "😔", color: "m4" },
  ];

  const ALLIES = [
    { id: "cafe", name: "Sweet & Coffe", perk: "10% de descuento en cafés", hint: "Presenta tu correo UPS", code: "MOOD-CAFE-10" },
    { id: "gym", name: "Smart Fit", perk: "1 pase gratis", hint: "Solo estudiantes UPS", code: "MOOD-GYM-1" },
    { id: "papel", name: "Papeleria Dilipa", perk: "2x1 en resaltadores", hint: "Válido hasta fin de mes", code: "MOOD-PAPER-2X1" },
    { id: "pizza", name: "Pizzeria Los Tios", perk: "Combo estudiantil", hint: "Lunes a jueves", code: "MOOD-PIZZA" },
    { id: "bus", name: "One Sanduche", perk: "Promo UPS", hint: "Consulta disponibilidad", code: "MOOD-ONE" },
    { id: "book", name: "Librería El Español", perk: "5% en libros", hint: "Con tu correo institucional", code: "MOOD-BOOK-5" },
  ];

  

const CAMPUS = {
  groups: [
    { title: "Grupo ASU Fútbol", area: "Deportivo", tag: "Deporte", desc: "Entrena y forma parte del equipo con prácticas semaneles y participa en los torneos contra otras universidades." },
    { title: "Grupo ASU Baloncesto", area: "Deportivo", tag: "Deporte", desc: "Mejora tu juego con entrenamientos semanales y preparate para los campeonataos." },
    { title: "Grupo ASU Ajedrez", area: "Académico", tag: "Estrategia", desc: "Club para principiantes y avanzados. Desarrolla tu estrategia, concetración y pensamiento lógico." },
    { title: "Grupo ASU Teatro", area: "Cultural", tag: "Arte", desc: "Talleres de actuación y presentaciones. Expresa emociones con creatividad y fortalece tu confianza." },
    { title: "Grupo ASU Música", area: "Cultural", tag: "Arte", desc: "Comparte tu talento y se parte del coro de la universidad." }
  ],
  events: [
    { title: "Charla: organización y manejo del estrés", place: "Auditorio", when: "Jue • 12:00–13:00", type: "Académico", mode: "Presencial", desc: "Ideas prácticas para estudiar sin saturarte." },
    { title: "Feria de Odontología", place: "Bloque B", when: "Vie • 10:00–14:00", type: "Salud", mode: "Presencial", desc: "Stands informativos, hábitos y prevención." },
    { title: "Expo Arquitectura: maquetas y diseño", place: "Hall principal", when: "Mar • 09:00–12:00", type: "Académico", mode: "Presencial", desc: "Proyectos estudiantiles y recorrido guiado." },
    { title: "Día de la Familia UPS", place: "Coliseo", when: "Sáb • 09:30–12:30", type: "Comunidad", mode: "Presencial", desc: "Actividades recreativas y encuentro familiar." },
    { title: "Encuentro deportivo ASU", place: "Canchas", when: "Mié • 15:00–17:00", type: "Deportivo", mode: "Presencial", desc: "Partidos cortos y retos amistosos." },
    { title: "Casa abierta: investigación y clubes", place: "Plaza central", when: "Lun • 10:00–13:00", type: "Institucional", mode: "Presencial", desc: "Conoce proyectos, grupos ASU y espacios del campus." }
  ],
  news: [
    { title: "Nuevo espacio de estudio silencioso", badge: "Actualidad", desc: "Se habilitaron zonas para estudio individual y concentración." },
    { title: "Convenio para prácticas preprofesionales", badge: "Institucional", desc: "Alianzas para impulsar experiencia laboral y proyectos." },
    { title: "Semana cultural del campus", badge: "Cultura", desc: "Actividades artísticas y talleres abiertos para estudiantes." },
    { title: "Actualización de la biblioteca digital", badge: "Servicios", desc: "Nuevos recursos y guías para investigación académica." },
    { title: "Becas y apoyo académico", badge: "Comunidad", desc: "Información general sobre orientación y acompañamiento estudiantil." }
  ]
};
;

const PEOPLE = [
    { id: "p1", alias: "Luna", career: "Diseño", vibe: "Hoy: 😌", mutual: "Tranquil@" },
    { id: "p2", alias: "Kai", career: "Sistemas", vibe: "Hoy: 😬", mutual: "Ansios@" },
    { id: "p3", alias: "Noa", career: "Negocios", vibe: "Hoy: 😊", mutual: "Feliz" },
    { id: "p4", alias: "Miel", career: "Psicología", vibe: "Hoy: 😔", mutual: "Triste" },
    { id: "p5", alias: "Río", career: "Comunicación", vibe: "Hoy: 🔥", mutual: "Motivad@" },
  ];

  const ACTIVITIES = {
    happy: [
      { t: "Comparte 1 cosa buena", d: "Escríbela y guárdala para luego." },
      { t: "Mini-reto", d: "Haz 10 minutos de algo que te guste." },
    ],
    calm: [
      { t: "Respira 2 minutos", d: "Inhala 4, exhala 6. Repite." },
      { t: "Ordena tu espacio", d: "Solo 5 minutos. Pequeño reset." },
    ],
    motivated: [
      { t: "Plan en 3 pasos", d: "Define: 1 meta, 1 tarea, 1 mini pausa." },
      { t: "Modo enfoque", d: "Pomodoro 25/5. Una ronda." },
    ],
    anxious: [
      { t: "Ancla 5-4-3-2-1", d: "5 cosas que ves... hasta 1 que sientes." },
      { t: "Lista rápida", d: "Escribe lo que te preocupa y 1 acción." },
    ],
    stressed: [
      { t: "Pausa activa", d: "Estira cuello y hombros 2 minutos." },
      { t: "Divide y vencerás", d: "Parte la tarea en 3 bloques pequeños." },
    ],
    sad: [
      { t: "Journaling suave", d: "¿Qué necesitas hoy? Escribe 3 líneas." },
      { t: "Conecta con alguien", d: "Envía un mensaje corto a alguien de confianza." },
    ],
  };

  function ensureSeed() {
    if (LS.get(KEY.seeded, false)) return;

    // Seed entries for last 12 days
    const entries = [];
    const now = new Date();
    for (let i = 0; i < 12; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const em = EMOTIONS[(i * 3 + 2) % EMOTIONS.length];
      entries.push({
        id: cryptoId(),
        dateISO: new Date(d.setHours(9 + (i % 7), 20, 0, 0)).toISOString(),
        mood: em.id,
        intensity: 2 + (i % 4),
        tags: sampleTags(i),
        note: i % 3 === 0 ? "Día con clases y tareas. Voy paso a paso." : ""
      });
    }
    LS.set(KEY.entries, entries);

    // connect opt-in false
    LS.set(KEY.connectOptIn, false);

    // requests
    LS.set(KEY.requests, [
      { id: cryptoId(), to: "p1", status: "pendiente", createdAt: new Date(now.getTime() - 86400000).toISOString() },
      { id: cryptoId(), to: "p3", status: "aceptada", createdAt: new Date(now.getTime() - 3*86400000).toISOString() },
    ]);

    // chats
    LS.set(KEY.chats, {
      p3: [
        { from: "them", text: "Hey! Vi tu solicitud. ¿Cómo vas hoy?", at: new Date(now.getTime() - 2*3600000).toISOString() },
        { from: "me", text: "Mejor, gracias. Estoy tratando de organizar mi semana.", at: new Date(now.getTime() - 110*60000).toISOString() },
        { from: "them", text: "Qué bien. Un paso a la vez. ¿Ya comiste algo?", at: new Date(now.getTime() - 85*60000).toISOString() },
      ]
    });

    // coupons saved none
    LS.set(KEY.coupons, []);

    // onboarding not seen
    LS.set(KEY.onboarding, false);

    LS.set(KEY.seeded, true);
  }

  function sampleTags(i) {
    const pool = ["clases", "exámenes", "amistades", "familia", "sueño", "salud", "dinero", "pareja", "trabajo", "tiempo"];
    const a = pool[(i*2) % pool.length];
    const b = pool[(i*2+3) % pool.length];
    return i % 2 === 0 ? [a, b] : [a];
  }

  // ---------- UI helpers ----------
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  const appEl = () => $("#app");
  const navEl = () => $("#nav");
  const toastsEl = () => $("#toasts");

  function toast(title, msg = "", kind = "info") {
    const wrap = toastsEl();
    const el = document.createElement("div");
    el.className = "toast";
    const icon = kind === "ok" ? "✅" : kind === "warn" ? "⚠️" : "✨";
    el.innerHTML = `
      <div>
        <strong>${icon} ${escapeHtml(title)}</strong>
        ${msg ? `<div class="muted" style="margin-top:4px">${escapeHtml(msg)}</div>` : ""}
      </div>
      <button aria-label="Cerrar">✕</button>
    `;
    wrap.appendChild(el);
    const close = () => { el.remove(); };
    $("button", el).addEventListener("click", close);
    setTimeout(close, 3600);
  }

  const modal = {
    open(title, html) {
      const bd = $("#modalBackdrop");
      $("#modalTitle").textContent = title;
      $("#modalBody").innerHTML = html;
      bd.classList.add("open");
      bd.setAttribute("aria-hidden", "false");
      $("body").style.overflow = "hidden";
    },
    close() {
      const bd = $("#modalBackdrop");
      bd.classList.remove("open");
      bd.setAttribute("aria-hidden", "true");
      $("body").style.overflow = "";
    }
  };

  function wireModal() {
    $("#modalClose").addEventListener("click", modal.close);
    $("#modalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "modalBackdrop") modal.close();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") modal.close();
    });
  }

  // ---------- Auth / guards ----------
  function getUser() { return LS.get(KEY.user, null); }
  function isAuthed() { return !!getUser(); }

  function requireAuth(route) {
    const publicRoutes = ["/onboarding", "/login"];
    if (publicRoutes.includes(route)) return true;
    if (!isAuthed()) {
      go("/login");
      return false;
    }
    return true;
  }

  // ---------- Router ----------
  function currentRoute() {
    const h = location.hash || "";
    const r = h.replace(/^#/, "");
    return r.startsWith("/") ? r : "/home";
  }

  function go(route) {
    location.hash = "#" + route;
  }

  const ROUTES = {
    "/onboarding": renderOnboarding,
    "/login": renderLogin,
    "/home": renderHome,
    "/checkin": renderCheckin,
    "/progress": renderProgress,
    "/connect": renderConnect,
    "/benefits": renderBenefits,
    "/profile": renderProfile,
    "/wellbeing": renderWellbeing,
    "/campus": renderCampus,
    "/sounds": renderSounds,
  };

  function mount() {
    ensureSeed();
    wireModal();
    mountNav();

    // First entry decision:
    const seen = LS.get(KEY.onboarding, false);
    if (!seen) {
      go("/onboarding");
    } else {
      const u = getUser();
      if (!u) go("/login");
      else go("/home");
    }

    window.addEventListener("hashchange", () => {
      render();
    });

    render();
  }

  function render() {
    const route = currentRoute();
    if (route !== "/sounds") { try { stopAllSound(); } catch {} }
    if (!requireAuth(route)) return;

    const fn = ROUTES[route] || renderNotFound;
    fn();
    setActiveNav(route);
    updateTopPill();
  }

  function updateTopPill() {
    const u = getUser();
    const el = $("#topPill");
    if (!u) {
      el.innerHTML = `<span class="muted">MoodMap</span>`;
      return;
    }
    el.innerHTML = `<span class="muted">UPS</span> <strong>${escapeHtml(u.alias || "Estudiante")}</strong>`;
  }

  function mountNav() {
    const nav = navEl();
    nav.innerHTML = "";
    const items = [
      { r: "/home", t: "Inicio", i: "🏠" },
      { r: "/checkin", t: "Ánimo", i: "⭐" },
      { r: "/progress", t: "Progreso", i: "🗓️" },
      { r: "/connect", t: "Conectar", i: "🤝" },
      { r: "/profile", t: "Perfil", i: "👤" },
    ];
    for (const it of items) {
      const a = document.createElement("a");
      a.className = "navItem";
      a.href = "#" + it.r;
      a.innerHTML = `<div class="icon" aria-hidden="true">${it.i}</div><div>${it.t}</div>`;
      nav.appendChild(a);
    }
  }

  function setActiveNav(route) {
    const items = $$(".navItem", navEl());
    const map = ["/home", "/checkin", "/progress", "/connect", "/profile"];
    items.forEach((el, idx) => {
      const r = map[idx];
      el.classList.toggle("active", route === r);
    });
  }

  // ---------- Render helpers ----------
  function pageShell(title, subtitle = "", rightHtml = "") {
    return `
      <div class="hero">
        <div class="heroHeader">
          <div>
            <div class="heroTitle">${escapeHtml(title)}</div>
            ${subtitle ? `<div class="sub">${escapeHtml(subtitle)}</div>` : ""}
          </div>
          ${rightHtml || ""}
        </div>
      </div>
    `;
  }

  function emotionById(id) {
    return EMOTIONS.find(e => e.id === id) || EMOTIONS[0];
  }

  function formatDateShort(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString("es-EC", { weekday: "short", day: "2-digit", month: "short" });
  }

  function formatTime(iso) {
    const d = new Date(iso);
    return d.toLocaleTimeString("es-EC", { hour: "2-digit", minute: "2-digit" });
  }

  // ---------- Pages ----------
  function renderOnboarding() {
    const slides = [
      {
        title: "Un espacio para ti",
        desc: "Registra cómo te sientes y entiende tus días con claridad.",
        bullets: ["Check‑in rápido", "Intensidad + tags", "Privacidad primero"],
        visual: `<div class="ring"><div class="ringInner">😊</div></div>`
      },
      {
        title: "Actividades que sí ayudan",
        desc: "Acciones pequeñas según tu emoción: hoy, aquí, contigo.",
        bullets: ["2–5 minutos", "Enfoque y calma", "Beneficios cerca del campus"],
        visual: cardsVisual(["Respira", "Organiza", "Muévete"])
      },
      {
        title: "Progreso sin juicio",
        desc: "Observa patrones y crea hábitos que te cuiden.",
        bullets: ["Calendario emocional", "Tendencias semanales", "Racha motivadora"],
        visual: miniChartVisual()
      },
      {
        title: "Conecta solo si tú quieres",
        desc: "Encuentra apoyo entre estudiantes con reglas y respeto.",
        bullets: ["Opt‑in", "Bloquear y reportar", "Cero presión"],
        visual: cardsVisual(["Radar", "Solicitudes", "Chat"])
      },
    ];

    const idx = clampInt(parseInt(new URLSearchParams(location.hash.split("?")[1] || "").get("s") || "0", 10), 0, slides.length - 1);
    const s = slides[idx];

    appEl().innerHTML = `
      <div class="onboard">
        <div class="card onboardCard">
          <div class="row spread" style="margin-bottom:10px">
            <div class="brand">
              ${logoHtml(38)}
              <div class="brandTitle"><span class="mood">Mood</span><span class="map">Map</span></div>
            </div>
            <a class="btn ghost small" href="#/login" id="skipBtn">Saltar</a>
          </div>

          <div class="slideWrap">
            <div class="slideVisual">${s.visual}</div>

            <div>
              <h1 style="margin-bottom:6px">${escapeHtml(s.title)}</h1>
              <p class="muted">${escapeHtml(s.desc)}</p>
              <div class="chips" style="margin-top:10px">
                ${s.bullets.map(b => `<div class="chip" style="cursor:default">${escapeHtml(b)}</div>`).join("")}
              </div>
            </div>

            <div class="row spread" style="margin-top:6px">
              <button class="btn ghost" id="prevBtn" ${idx === 0 ? "disabled" : ""}>Atrás</button>
              <div class="dots" aria-label="Progreso">
                ${slides.map((_, i) => `<div class="dot ${i === idx ? "active" : ""}"></div>`).join("")}
              </div>
              <button class="btn" id="nextBtn">${idx === slides.length - 1 ? "Empezar" : "Siguiente"}</button>
            </div>

            <div class="help">Acceso exclusivo para estudiantes UPS (<strong>@est.ups.edu.ec</strong>).</div>
          </div>
        </div>
      </div>
    `;

    $("#prevBtn")?.addEventListener("click", () => go(`/onboarding?s=${idx - 1}`));
    $("#nextBtn")?.addEventListener("click", () => {
      if (idx === slides.length - 1) {
        LS.set(KEY.onboarding, true);
        go("/login");
      } else {
        go(`/onboarding?s=${idx + 1}`);
      }
    });
    $("#skipBtn")?.addEventListener("click", () => {
      LS.set(KEY.onboarding, true);
    });
  }

  function renderLogin() {
    appEl().innerHTML = `
      ${pageShell("Acceso estudiantil", "Ingresa con tu correo institucional UPS.")}
      <div class="grid split" style="margin-top:14px">
        <div class="card">
          <h2>Iniciar sesión</h2>
          <p class="muted">Tu información se mantiene privada. Tú decides qué compartir.</p>

          <label class="help" for="email">Correo institucional</label>
          <input class="input" id="email" type="email" placeholder="tuusuario@est.ups.edu.ec" autocomplete="email" />

          <div style="height:10px"></div>

          <label class="help" for="alias">Alias (Usa un nombre diferente al tuyo)</label>
          <input class="input" id="alias" type="text" placeholder="Ej: CodAst, ArvidG23, Shelmi" maxlength="18" />

          <div style="height:12px"></div>
          <div id="msg" class="help"></div>
          <div style="height:10px"></div>

          <button class="btn block" id="loginBtn">Continuar</button>
          <div class="help" style="margin-top:10px">
            Solo estudiantes: <strong>@est.ups.edu.ec</strong>
          </div>
        </div>

        <div class="card soft">
          <h2>¿Qué encontrarás?</h2>
          <div class="list">
            <div class="item">
              <div class="itemTop"><strong>Check‑in emocional</strong><span class="smallMeta">10s</span></div>
              <div class="muted">Registra emoción, intensidad y un detalle opcional.</div>
            </div>
            <div class="item">
              <div class="itemTop"><strong>Actividades útiles</strong><span class="smallMeta">2–5 min</span></div>
              <div class="muted">Sugerencias para hoy y beneficios cerca del campus.</div>
            </div>
            <div class="item">
              <div class="itemTop"><strong>Conectar</strong><span class="smallMeta">opt‑in</span></div>
              <div class="muted">Solicitudes y chat con reglas de respeto.</div>
            </div>
          </div>
        </div>
      </div>
    `;

    const email = $("#email");
    const alias = $("#alias");
    const msg = $("#msg");

    function validate() {
      const v = (email.value || "").trim().toLowerCase();
      if (!v) return { ok: false, message: "Escribe tu correo institucional." };
      if (!v.endsWith("@est.ups.edu.ec")) return { ok: false, message: "Usa tu correo UPS de estudiantes (@est.ups.edu.ec)." };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return { ok: false, message: "Correo inválido. Revisa el formato." };
      return { ok: true, message: "Listo. Puedes continuar." };
    }

    email.addEventListener("input", () => {
      const r = validate();
      msg.className = r.ok ? "success" : "error";
      msg.textContent = r.message;
    });

    $("#loginBtn").addEventListener("click", () => {
      const r = validate();
      if (!r.ok) {
        msg.className = "error";
        msg.textContent = r.message;
        toast("Revisa tu correo", r.message, "warn");
        return;
      }
      const user = {
        email: (email.value || "").trim().toLowerCase(),
        alias: (alias.value || "").trim() || "Estudiante",
        createdAt: new Date().toISOString()
      };
      LS.set(KEY.user, user);
      toast("Bienvenid@", "Ya puedes empezar tu check‑in.", "ok");
      go("/home");
    });
  }

  function renderHome() {
    const u = getUser();
    const entries = LS.get(KEY.entries, []);
    const last = entries.slice().sort((a,b)=> new Date(b.dateISO)-new Date(a.dateISO))[0];
    const em = last ? emotionById(last.mood) : EMOTIONS[0];
    const intensity = last ? last.intensity : 3;

    const streak = calcStreak(entries);

    appEl().innerHTML = `
      ${pageShell(`Hola, ${escapeHtml(u.alias || "Estudiante")}`, "¿Cómo te sientes hoy?")}
      <div class="grid split" style="margin-top:14px">
        <div class="card">
          <div class="cardTitleRow">
            <h2>Tu último check‑in</h2>
            <span class="badge">${last ? `${formatDateShort(last.dateISO)} · ${formatTime(last.dateISO)}` : "Sin registros"}</span>
          </div>

          <div class="row" style="margin-top:10px; align-items:flex-end">
            <div class="ring" style="width:120px;height:120px">
              <div class="ringInner">${em.emoji}</div>
            </div>
            <div style="flex:1; min-width:220px">
              <div class="kpi">
                <div class="kpiDot">${intensity}</div>
                <div class="kpiText">
                  <div class="big">${escapeHtml(em.label)}</div>
                  <div class="small">Intensidad</div>
                </div>
              </div>
              <div class="hr"></div>
              <div class="row">
                <a class="btn" href="#/checkin">Registrar ánimo</a>
                <a class="btn ghost" href="#/progress">Ver progreso</a>
              </div>
            </div>
          </div>

          <div style="margin-top:12px">
            <h3 class="sectionTitle">Sugerencias para hoy</h3>
            ${renderActivityCards(em.id)}
          </div>
        </div>

        <div class="grid" style="gap:14px">
          <div class="card soft">
            <div class="cardTitleRow">
              <h2>Tu ritmo</h2>
              <span class="badge">${streak} día(s) de racha</span>
            </div>
            <p class="muted">Pequeños check‑ins constantes ayudan a entender tus patrones.</p>
            <div class="row">
              <button class="btn ghost small" id="quickTip">Tip rápido</button>
              <a class="btn small" href="#/checkin">Hacer check‑in</a>
            </div>
          </div>

          <div class="card soft">
            <div class="cardTitleRow">
              <h2>Beneficios cerca del campus</h2>
              <a class="btn ghost small" href="#/benefits">Ver</a>
            </div>
            <p class="muted">Aliados con descuentos para estudiantes UPS.</p>
            <div class="list">
              ${ALLIES.slice(0,3).map(a => `
                <div class="item">
                  <div class="itemTop"><strong>${escapeHtml(a.name)}</strong><span class="smallMeta">${escapeHtml(a.perk)}</span></div>
                  <div class="muted">${escapeHtml(a.hint)}</div>
                </div>
              `).join("")}
            </div>
          </div>

          

<div class="card soft">
  <div class="cardTitleRow">
    <h2>Campus UPS</h2>
    <a class="btn ghost small" href="#/campus">Explorar</a>
  </div>
  <p class="muted">Grupos, eventos y noticias para conectarte con la vida universitaria.</p>
</div>

<div class="card soft">
  <div class="cardTitleRow">
    <h2>Sonidos & enfoque</h2>
    <a class="btn ghost small" href="#/sounds">Abrir</a>
  </div>
  <p class="muted">Respiración guiada, temporizador y ambiente suave para resetear.</p>
</div>

<div class="card soft">
            <div class="cardTitleRow">
              <h2>¿Necesitas apoyo?</h2>
              <a class="btn ghost small" href="#/wellbeing">Abrir</a>
            </div>
            <p class="muted">Puedes solicitar contacto con Bienestar Estudiantil con tu consentimiento.</p>
          </div>
        </div>
      </div>
    `;

    $("#quickTip").addEventListener("click", () => {
      const tips = [
        "Respira 4‑6 por 60 segundos: inhala 4, exhala 6.",
        "Elige 1 tarea pequeña y hazla primero.",
        "Toma agua y estira 30 segundos: tu cuerpo también habla.",
        "Escribe 1 línea: “Hoy necesito…” y completa con honestidad.",
      ];
      modal.open("Tip rápido", `<p>${escapeHtml(tips[Math.floor(Math.random()*tips.length)])}</p>`);
    });
  }

  function renderCheckin() {
    const entries = LS.get(KEY.entries, []);
    const u = getUser();

    appEl().innerHTML = `
      ${pageShell("Registrar ánimo", "Elige una emoción y una intensidad (1–5).")}
      <div class="grid split" style="margin-top:14px">
        <div class="card">
          <h2>¿Qué emoción describe tu momento?</h2>
          <div class="moodGrid" id="moodGrid" style="margin-top:10px"></div>

          <div style="height:14px"></div>

          <h3>Intensidad</h3>
          <div class="rangeRow">
            <input class="range" id="intensity" type="range" min="1" max="5" value="3" />
            <div class="rangeValue" id="ival">3</div>
          </div>

          <div style="height:14px"></div>

          <h3>Tags (opcional)</h3>
          <div class="chips" id="tagChips"></div>

          <div style="height:14px"></div>

          <h3>Nota (opcional)</h3>
          <textarea class="textarea" id="note" placeholder="¿Qué pasó hoy? (máx 200)" maxlength="200"></textarea>

          <div style="height:12px"></div>
          <button class="btn block" id="saveBtn">Guardar check‑in</button>
          <div class="help" style="margin-top:10px">Tu registro se mantiene privado.</div>
        </div>

        <div class="card soft">
          <h2>Tu momento, a tu manera</h2>
          <p class="muted">MoodMap te sugiere acciones pequeñas según tu emoción actual.</p>

          <div class="item" style="margin-top:10px">
            <div class="itemTop"><strong>Tip</strong><span class="smallMeta">2–5 min</span></div>
            <div class="muted">Después de guardar, verás sugerencias y beneficios disponibles.</div>
          </div>

          <div class="item" style="margin-top:10px">
            <div class="itemTop"><strong>Bienestar UPS</strong><span class="smallMeta">opcional</span></div>
            <div class="muted">Si lo deseas, puedes solicitar apoyo con tu consentimiento.</div>
          </div>
        </div>
      </div>
    `;

    // render emotions
    const grid = $("#moodGrid");
    let selected = "calm";
    EMOTIONS.forEach(e => {
      const b = document.createElement("button");
      b.className = "moodBtn";
      b.type = "button";
      b.dataset.id = e.id;
      b.innerHTML = `<div class="moodEmoji">${e.emoji}</div><div><strong>${e.label}</strong><div class="smallMeta">Toca para elegir</div></div>`;
      if (e.id === selected) b.classList.add("active");
      b.addEventListener("click", () => {
        selected = e.id;
        $$(".moodBtn").forEach(x => x.classList.toggle("active", x.dataset.id === selected));
      });
      grid.appendChild(b);
    });

    // intensity
    const range = $("#intensity");
    const ival = $("#ival");
    range.addEventListener("input", () => { ival.textContent = range.value; });

    // tags
    const tags = ["clases","exámenes","amistades","familia","sueño","salud","dinero","pareja","trabajo","tiempo"];
    const tagWrap = $("#tagChips");
    const selectedTags = new Set();
    tags.forEach(t => {
      const c = document.createElement("div");
      c.className = "chip";
      c.textContent = t;
      c.addEventListener("click", () => {
        if (selectedTags.has(t)) selectedTags.delete(t);
        else {
          if (selectedTags.size >= 4) { toast("Máximo 4 tags", "Elige los más importantes.", "warn"); return; }
          selectedTags.add(t);
        }
        c.classList.toggle("active", selectedTags.has(t));
      });
      tagWrap.appendChild(c);
    });

    $("#saveBtn").addEventListener("click", () => {
      const intensity = parseInt(range.value, 10);
      const note = ($("#note").value || "").trim();
      const entry = {
        id: cryptoId(),
        dateISO: new Date().toISOString(),
        mood: selected,
        intensity,
        tags: Array.from(selectedTags),
        note
      };
      entries.push(entry);
      LS.set(KEY.entries, entries);

      toast("Guardado", "Registro añadido a tu calendario.", "ok");

      // after-save modal: activities + benefits + wellbeing suggestion
      const em = emotionById(selected);
      const acts = (ACTIVITIES[selected] || []).slice(0, 2);
      const ally = ALLIES[Math.floor(Math.random() * ALLIES.length)];

      const sadnessFlag = shouldSuggestWellbeing(entries);

      modal.open("Sugerencias para hoy", `
        <div class="row" style="align-items:center; gap:12px">
          <div class="ring" style="width:96px;height:96px"><div class="ringInner">${em.emoji}</div></div>
          <div>
            <div style="font-weight:900; font-size:18px">${escapeHtml(em.label)} · Intensidad ${intensity}</div>
            <div class="muted">Acciones pequeñas pueden ayudarte a regular tu ritmo.</div>
          </div>
        </div>

        <div class="hr"></div>

        <h3>Actividades</h3>
        <div class="list">
          ${acts.map(a => `
            <div class="item">
              <div class="itemTop"><strong>${escapeHtml(a.t)}</strong><span class="smallMeta">hoy</span></div>
              <div class="muted">${escapeHtml(a.d)}</div>
            </div>
          `).join("")}
        </div>

        <div class="hr"></div>

        <h3>Beneficio cerca del campus</h3>
        <div class="item">
          <div class="itemTop"><strong>${escapeHtml(ally.name)}</strong><span class="smallMeta">${escapeHtml(ally.perk)}</span></div>
          <div class="muted">${escapeHtml(ally.hint)}</div>
          <div style="margin-top:10px" class="row">
            <a class="btn small" href="#/benefits" onclick="document.getElementById('modalClose').click()">Ver beneficios</a>
            <button class="btn ghost small" id="copyCodeBtn">Copiar código</button>
          </div>
        </div>

        ${sadnessFlag ? `
          <div class="hr"></div>
          <div class="item" style="border-color: rgba(160,30,44,.22)">
            <div class="itemTop"><strong>¿Te gustaría apoyo?</strong><span class="smallMeta">opcional</span></div>
            <div class="muted">Si lo deseas, puedes solicitar contacto con Bienestar Estudiantil.</div>
            <div style="margin-top:10px" class="row">
              <a class="btn dark small" href="#/wellbeing" onclick="document.getElementById('modalClose').click()">Solicitar apoyo</a>
              <button class="btn ghost small" onclick="document.getElementById('modalClose').click()">Ahora no</button>
            </div>
          </div>
        ` : ""}

        <div class="hr"></div>
        <div class="row spread">
          <a class="btn ghost" href="#/home" onclick="document.getElementById('modalClose').click()">Volver a Inicio</a>
          <a class="btn" href="#/progress" onclick="document.getElementById('modalClose').click()">Ver progreso</a>
        </div>
      `);

      // wire copy button after modal is in DOM
      setTimeout(() => {
        const btn = $("#copyCodeBtn");
        if (!btn) return;
        btn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(ally.code);
            toast("Copiado", "Código del beneficio copiado.", "ok");
          } catch {
            toast("No se pudo copiar", "Copia manualmente el código.", "warn");
          }
        });
      }, 0);
    });
  }

  function renderProgress() {
    const entries = LS.get(KEY.entries, []).slice().sort((a,b)=> new Date(a.dateISO)-new Date(b.dateISO));
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();

    const { cells, label } = buildCalendar(year, month, entries);

    appEl().innerHTML = `
      ${pageShell("Progreso", "Tu calendario emocional y tendencias.")}
      <div class="grid split" style="margin-top:14px">
        <div class="card">
          <div class="calHead">
            <h2>${escapeHtml(label)}</h2>
            <span class="badge">${entries.length} registro(s)</span>
          </div>

          <div class="calGrid" style="margin-top:10px">
            ${["L","M","M","J","V","S","D"].map(d=>`<div class="help" style="text-align:center;font-weight:800">${d}</div>`).join("")}
            ${cells.map(c => renderCalCell(c)).join("")}
          </div>

          <div class="help" style="margin-top:10px">Toca un día para ver detalles (si hay registro).</div>
        </div>

        <div class="grid" style="gap:14px">
          <div class="card soft">
            <h2>Tendencias</h2>
            ${renderStats(entries)}
          </div>

          <div class="card soft">
            <h2>Racha</h2>
            <p class="muted">Registros constantes = mejor claridad sobre tus patrones.</p>
            <div class="kpi" style="margin-top:10px">
              <div class="kpiDot">${calcStreak(entries)}</div>
              <div class="kpiText">
                <div class="big">días seguidos</div>
                <div class="small">con al menos 1 registro</div>
              </div>
            </div>
          </div>

          <div class="card soft">
            <h2>Acción rápida</h2>
            <p class="muted">¿Quieres registrar cómo vas ahora?</p>
            <a class="btn block" href="#/checkin">Registrar ánimo</a>
          </div>
        </div>
      </div>
    `;

    // wire day detail click
    $$(".calCell").forEach(el => {
      if (el.classList.contains("muted")) return;
      const id = el.dataset.entryId;
      if (!id) return;
      el.addEventListener("click", () => {
        const entry = entries.find(e => e.id === id);
        if (!entry) return;
        const em = emotionById(entry.mood);
        modal.open("Detalle del día", `
          <div class="row" style="align-items:center; gap:12px">
            <div class="ring" style="width:86px;height:86px"><div class="ringInner">${em.emoji}</div></div>
            <div>
              <div style="font-weight:900; font-size:18px">${escapeHtml(em.label)} · Intensidad ${entry.intensity}</div>
              <div class="muted">${escapeHtml(formatDateShort(entry.dateISO))} · ${escapeHtml(formatTime(entry.dateISO))}</div>
            </div>
          </div>

          <div class="hr"></div>

          <div class="row spread">
            <div><strong>Tags</strong></div>
            <div class="muted">${entry.tags?.length ? entry.tags.map(escapeHtml).join(", ") : "—"}</div>
          </div>

          <div style="height:10px"></div>
          <div><strong>Nota</strong></div>
          <div class="muted">${entry.note ? escapeHtml(entry.note) : "—"}</div>

          <div class="hr"></div>

          <div class="row spread">
            <a class="btn ghost" href="#/checkin" onclick="document.getElementById('modalClose').click()">Nuevo check‑in</a>
            <button class="btn" id="closeDetail">Listo</button>
          </div>
        `);

        setTimeout(() => {
          $("#closeDetail")?.addEventListener("click", modal.close);
        }, 0);
      });
    });
  }

  function renderConnect() {
    const opt = LS.get(KEY.connectOptIn, false);
    const requests = LS.get(KEY.requests, []);
    const chats = LS.get(KEY.chats, {});
    const accepted = requests.find(r => r.status === "aceptada");

    appEl().innerHTML = `
      ${pageShell("Conectar", "Un espacio anónimo, con respeto y reglas claras.")}
      <div class="grid split" style="margin-top:14px">
        <div class="card">
          ${!opt ? `
            <h2>Conectar está desactivado</h2>
            <p class="muted">Para cuidar tu privacidad, esta función es opcional. Si la activas, podrás enviar solicitudes a otros estudiantes.</p>
            <div class="item" style="margin-top:10px">
              <div class="itemTop"><strong>Reglas rápidas</strong><span class="smallMeta">importante</span></div>
              <div class="muted">No compartas datos personales. Usa bloquear/reportar si algo te incomoda.</div>
            </div>
            <div style="height:12px"></div>
            <button class="btn block" id="enableConnect">Activar Conectar</button>
          ` : `
            <div class="cardTitleRow">
              <h2>Personas con vibes similares</h2>
              <span class="badge">opt‑in activo</span>
            </div>
            <div class="list" style="margin-top:10px" id="peopleList"></div>
          `}
        </div>

        <div class="grid" style="gap:14px">
          <div class="card soft">
            <h2>Mis solicitudes</h2>
            <div class="list" id="reqList" style="margin-top:10px"></div>
            <div class="row" style="margin-top:10px">
              <button class="btn ghost small" id="simulateAccept">Simular aceptación</button>
              <button class="btn ghost small" id="clearReq">Limpiar pendientes</button>
            </div>
            <div class="help" style="margin-top:10px">Control total: puedes bloquear/reportar y apagar Conectar en Perfil.</div>
          </div>

          <div class="card soft">
            <div class="cardTitleRow">
              <h2>Chat</h2>
              <span class="badge">${accepted ? "1 activo" : "—"}</span>
            </div>
            ${accepted ? renderChat(accepted.to, chats) : `<p class="muted" style="margin-top:10px">Cuando una solicitud se acepta, aparece aquí el chat.</p>`}
          </div>
        </div>
      </div>
    `;

    if (!opt) {
      $("#enableConnect").addEventListener("click", () => {
        LS.set(KEY.connectOptIn, true);
        toast("Conectar activado", "Puedes enviar solicitudes.", "ok");
        render();
      });
    } else {
      const list = $("#peopleList");
      PEOPLE.forEach(p => {
        const el = document.createElement("div");
        el.className = "item";
        el.innerHTML = `
          <div class="itemTop">
            <strong>${escapeHtml(p.alias)}</strong>
            <span class="smallMeta">${escapeHtml(p.career)} · ${escapeHtml(p.vibe)}</span>
          </div>
          <div class="muted">Coincidencia: ${escapeHtml(p.mutual)} · Anónimo</div>
          <div class="row" style="margin-top:10px">
            <button class="btn small" data-send="${p.id}">Enviar solicitud</button>
            <button class="btn ghost small" data-block="${p.id}">Bloquear</button>
            <button class="btn ghost small" data-report="${p.id}">Reportar</button>
          </div>
        `;
        list.appendChild(el);
      });

      $$("[data-send]").forEach(btn => {
        btn.addEventListener("click", () => {
          const to = btn.getAttribute("data-send");
          const reqs = LS.get(KEY.requests, []);
          if (reqs.some(r => r.to === to && r.status === "pendiente")) {
            toast("Ya enviada", "Esa solicitud está pendiente.", "warn");
            return;
          }
          reqs.push({ id: cryptoId(), to, status: "pendiente", createdAt: new Date().toISOString() });
          LS.set(KEY.requests, reqs);
          toast("Solicitud enviada", "Esperando respuesta.", "ok");
          render();
        });
      });

      $$("[data-block]").forEach(btn => {
        btn.addEventListener("click", () => {
          modal.open("Bloquear", `
            <p>¿Quieres bloquear a esta persona? No podrás ver su perfil ni solicitudes.</p>
            <div class="row spread" style="margin-top:12px">
              <button class="btn ghost" id="cancelB">Cancelar</button>
              <button class="btn dark" id="okB">Bloquear</button>
            </div>
          `);
          setTimeout(() => {
            $("#cancelB")?.addEventListener("click", modal.close);
            $("#okB")?.addEventListener("click", () => {
              modal.close();
              toast("Listo", "Usuario bloqueado (simulado).", "ok");
            });
          }, 0);
        });
      });

      $$("[data-report]").forEach(btn => {
        btn.addEventListener("click", () => {
          modal.open("Reportar", `
            <p>Gracias por cuidar el espacio. ¿Quieres reportar este perfil?</p>
            <div class="row spread" style="margin-top:12px">
              <button class="btn ghost" id="cancelR">Cancelar</button>
              <button class="btn dark" id="okR">Enviar reporte</button>
            </div>
          `);
          setTimeout(() => {
            $("#cancelR")?.addEventListener("click", modal.close);
            $("#okR")?.addEventListener("click", () => {
              modal.close();
              toast("Reporte enviado", "Lo revisaremos (simulado).", "ok");
            });
          }, 0);
        });
      });
    }

    // requests render
    const reqList = $("#reqList");
    const reqs = LS.get(KEY.requests, []);
    if (!reqs.length) {
      reqList.innerHTML = `<div class="muted">Aún no hay solicitudes.</div>`;
    } else {
      reqList.innerHTML = reqs.slice().sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).map(r => {
        const p = PEOPLE.find(x => x.id === r.to);
        const name = p ? p.alias : "Estudiante";
        const st = r.status;
        const badge = st === "aceptada" ? "✅ aceptada" : st === "rechazada" ? "⛔ rechazada" : "⏳ pendiente";
        return `
          <div class="item">
            <div class="itemTop"><strong>${escapeHtml(name)}</strong><span class="smallMeta">${escapeHtml(badge)}</span></div>
            <div class="muted">${escapeHtml(new Date(r.createdAt).toLocaleString("es-EC"))}</div>
          </div>
        `;
      }).join("");
    }

    $("#simulateAccept").addEventListener("click", () => {
      const reqs2 = LS.get(KEY.requests, []);
      const pending = reqs2.find(r => r.status === "pendiente");
      if (!pending) {
        toast("No hay pendientes", "Envía una solicitud primero.", "warn");
        return;
      }
      pending.status = "aceptada";
      LS.set(KEY.requests, reqs2);

      // create chat if not exists
      const chats2 = LS.get(KEY.chats, {});
      chats2[pending.to] = chats2[pending.to] || [
        { from: "them", text: "Hola :) Gracias por escribir. ¿Cómo te sientes hoy?", at: new Date().toISOString() },
      ];
      LS.set(KEY.chats, chats2);
      toast("Aceptada", "Ahora puedes chatear.", "ok");
      render();
    });

    $("#clearReq").addEventListener("click", () => {
      const reqs2 = LS.get(KEY.requests, []).filter(r => r.status !== "pendiente");
      LS.set(KEY.requests, reqs2);
      toast("Listo", "Pendientes eliminadas.", "ok");
      render();
    });

    // chat wire if present
    if (accepted) wireChat(accepted.to);
  }

  
function renderCampus() {
  appEl().innerHTML = `
    ${pageShell("Campus UPS", "Explora grupos, eventos y noticias.")}
    <div class="card" style="margin-top:14px">
      <div class="seg" id="campusSeg">
        <button class="segBtn active" data-tab="groups">Grupos</button>
        <button class="segBtn" data-tab="events">Eventos</button>
        <button class="segBtn" data-tab="news">Noticias</button>
      </div>
      <div id="campusContent" style="margin-top:14px"></div>
      <div class="help" style="margin-top:12px">
        MoodMap solo muestra información referencial. Para unirte o recibir más información, acude a tu universidad.
      </div>
    </div>
  `;

  const content = $("#campusContent");
  const renderTab = (tab) => {
    const safeCTA = `<div class="card soft" style="margin-top:12px">
      <strong>¿Quieres unirte o saber más?</strong>
      <div class="muted" style="margin-top:6px">Acude a tu universidad para información oficial.</div>
    </div>`;

    if (tab === "groups") {
      content.innerHTML = `
        <div class="list">
          ${CAMPUS.groups.map(g => `
            <div class="item">
              <div class="itemTop"><strong>${escapeHtml(g.title)}</strong><span class="smallMeta">${escapeHtml(g.tag)}</span></div>
              <div class="muted">${escapeHtml(g.desc)}</div>
              <div class="row" style="margin-top:10px">
                <button class="btn small" data-join="group" data-id="${g.id}">Quiero unirme</button>
              </div>
            </div>
          `).join("")}
        </div>
        ${safeCTA}
      `;
    } else if (tab === "events") {
      content.innerHTML = `
        <div class="list">
          ${CAMPUS.events.map(e => `
            <div class="item">
              <div class="itemTop"><strong>${escapeHtml(e.title)}</strong><span class="smallMeta">${escapeHtml(e.when)}</span></div>
              <div class="muted">${escapeHtml(e.where)} · ${escapeHtml(e.desc)}</div>
              <div class="row" style="margin-top:10px">
                <button class="btn small" data-join="event" data-id="${e.id}">Más información</button>
              </div>
            </div>
          `).join("")}
        </div>
        ${safeCTA}
      `;
    } else {
      content.innerHTML = `
        <div class="list">
          ${CAMPUS.news.map(n => `
            <div class="item">
              <div class="itemTop"><strong>${escapeHtml(n.title)}</strong><span class="smallMeta">Actualidad</span></div>
              <div class="muted">${escapeHtml(n.desc)}</div>
            </div>
          `).join("")}
        </div>
        ${safeCTA}
      `;
    }

    $$("[data-more]", content).forEach(btn => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-more");
        const id = btn.getAttribute("data-id");
        const item = (type === "group" ? CAMPUS.groups : type === "event" ? CAMPUS.events : CAMPUS.news).find(x => x.id === id);
        modal.open("Leer más", `
          <p><strong>${escapeHtml(type === "event" ? item.title : type === "news" ? item.title : item.name)}</strong></p>
          <p class="muted">${escapeHtml(item.details || "")}</p>
          ${type === "event" ? `<p class="muted"><strong>Cuándo:</strong> ${escapeHtml(item.when)}<br/><strong>Dónde:</strong> ${escapeHtml(item.where)}</p>` : ""}
          <div class="hr"></div>
          <p class="help">Para unirte o recibir más información, acude a tu universidad.</p>
          <div class="row" style="margin-top:10px">
            <button class="btn" id="okCampus">Entendido</button>
          </div>
        `);
        $("#okCampus").addEventListener("click", modal.close);
      });
    });

    $$("[data-join]", content).forEach(btn => {
      btn.addEventListener("click", () => {
        toast("Listo", "Para unirte o recibir más información, acude a tu universidad.", "ok");
      });
    });
  };

  renderTab("groups");

  $$("#campusSeg .segBtn").forEach(b => {
    b.addEventListener("click", () => {
      $$("#campusSeg .segBtn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      renderTab(b.getAttribute("data-tab"));
    });
  });
}

// ---------- Sounds ----------
let _audioCtx = null;
let _noiseNode = null;
let _gainNode = null;
let _timerInterval = null;

function stopAllSound() {
  try {
    if (_timerInterval) { clearInterval(_timerInterval); _timerInterval = null; }
    if (_noiseNode) { _noiseNode.disconnect(); _noiseNode = null; }
    if (_gainNode) { _gainNode.disconnect(); _gainNode = null; }
    if (_audioCtx) { _audioCtx.close(); _audioCtx = null; }
  } catch {}
}

function renderSounds() {
  stopAllSound();

  appEl().innerHTML = `
    ${pageShell("Sonidos & enfoque", "Respira, concéntrate y baja el ruido mental.")}
    <div class="grid split" style="margin-top:14px">
      <div class="card">
        <div class="cardTitleRow">
          <h2>Respiración guiada</h2>
          <span class="badge">4 · 2 · 6</span>
        </div>
        <p class="muted">Inhala 4s · sostén 2s · exhala 6s. Puedes iniciar y seguir el ritmo.</p>

        <div class="breathWrap" style="margin-top:12px">
          <div class="breathRing" id="breathRing"><div class="breathLabel" id="breathLabel">List@</div></div>
        </div>

        <div class="row" style="margin-top:14px">
          <button class="btn" id="breathStart">Iniciar</button>
          <button class="btn ghost" id="breathStop">Detener</button>
        </div>
        <div class="help" style="margin-top:10px">Tip: baja los hombros y suelta la mandíbula.</div>
      </div>

      <div class="grid" style="gap:14px">
        <div class="card soft">
          <div class="cardTitleRow">
            <h2>Temporizador enfoque</h2>
            <span class="badge" id="focusMode">25</span>
          </div>
          <div class="timer" id="focusTimer">25:00</div>
          <div class="row">
            <button class="btn small" id="focusStart">Start</button>
            <button class="btn ghost small" id="focusPause">Pausa</button>
            <button class="btn ghost small" id="focusReset">Reset</button>
          </div>
          <div class="row" style="margin-top:10px">
            <button class="ghost small presetBtn" data-preset="25"><span class="presetNum">25</span><span class="presetLbl">Modo meditación</span></button>
            <button class="ghost small presetBtn" data-preset="15"><span class="presetNum">15</span><span class="presetLbl">Moderado</span></button>
            <button class="ghost small presetBtn" data-preset="5"><span class="presetNum">5</span><span class="presetLbl">Empieza suave</span></button>
          </div>
          <div class="help" style="margin-top:10px">Una ronda a la vez. Lo importante es empezar.</div>
        </div>

        <div class="card soft">
          <div class="cardTitleRow">
            <h2>Ambiente suave</h2>
            <span class="badge" id="noiseState">Off</span>
          </div>
          <p class="muted">Ruido blanco suave (generado en el navegador). Ajusta el volumen.</p>
          <div class="row" style="margin-top:10px">
            <button class="btn small" id="noiseToggle">Activar</button>
            <div style="flex:1; min-width:180px">
              <input class="range" id="noiseVol" type="range" min="0" max="100" value="30" />
            </div>
          </div>
          <div class="help" style="margin-top:10px">Si usas audífonos, empieza con volumen bajo.</div>
        </div>
      </div>
    </div>
  `;

  // breathing
  let breathTick = null;
  const ring = $("#breathRing");
  const label = $("#breathLabel");
  const phases = [
    { name: "Inhala", secs: 4, cls: "inhale" },
    { name: "Sostén", secs: 2, cls: "hold" },
    { name: "Exhala", secs: 6, cls: "exhale" },
  ];

  function startBreath() {
    if (breathTick) return;
    let p = 0;
    let left = phases[0].secs;

    const applyPhase = () => {
      ring.classList.remove("inhale","hold","exhale");
      ring.classList.add(phases[p].cls);
      label.textContent = `${phases[p].name} · ${left}s`;
    };

    applyPhase();
    breathTick = setInterval(() => {
      left -= 1;
      if (left <= 0) {
        p = (p + 1) % phases.length;
        left = phases[p].secs;
      }
      applyPhase();
    }, 1000);
  }

  function stopBreath() {
    if (breathTick) { clearInterval(breathTick); breathTick = null; }
    ring.classList.remove("inhale","hold","exhale");
    label.textContent = "List@";
  }

  $("#breathStart").addEventListener("click", startBreath);
  $("#breathStop").addEventListener("click", stopBreath);

  // focus timer
  let focusSecs = 25 * 60;
  let running = false;

  const timerEl = $("#focusTimer");
  const modeEl = $("#focusMode");

  const renderTime = () => {
    const m = Math.floor(focusSecs / 60);
    const s = focusSecs % 60;
    timerEl.textContent = `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  };
  renderTime();

  function startFocus() {
    if (running) return;
    running = true;
    _timerInterval = setInterval(() => {
      focusSecs -= 1;
      if (focusSecs <= 0) {
        focusSecs = 0;
        renderTime();
        toast("¡Tiempo!", "Buen trabajo. Toma una pausa breve.", "ok");
        pauseFocus();
        return;
      }
      renderTime();
    }, 1000);
  }
  function pauseFocus() {
    running = false;
    if (_timerInterval) { clearInterval(_timerInterval); _timerInterval = null; }
  }
  function resetFocus(mins=25) {
    pauseFocus();
    focusSecs = mins * 60;
    modeEl.textContent = String(mins);
    renderTime();
  }

  $("#focusStart").addEventListener("click", startFocus);
  $("#focusPause").addEventListener("click", pauseFocus);
  $("#focusReset").addEventListener("click", () => resetFocus(parseInt(modeEl.textContent || "25",10)));

  $$("[data-preset]").forEach(b => {
    b.addEventListener("click", () => resetFocus(parseInt(b.getAttribute("data-preset"),10)));
  });

  // noise generator
  const stateEl = $("#noiseState");
  const vol = $("#noiseVol");
  const toggleBtn = $("#noiseToggle");

  function ensureAudio() {
    if (_audioCtx) return;
    _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    _gainNode = _audioCtx.createGain();
    _gainNode.gain.value = 0.10;
    _gainNode.connect(_audioCtx.destination);

    const bufferSize = 2 * _audioCtx.sampleRate;
    const noiseBuffer = _audioCtx.createBuffer(1, bufferSize, _audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;

    const src = _audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;
    src.connect(_gainNode);
    src.start(0);
    _noiseNode = src;
  }

  function setVol(v) {
    if (_gainNode) _gainNode.gain.value = Math.max(0, Math.min(0.35, v/100 * 0.35));
  }

  function toggleNoise() {
    if (!toggleBtn.dataset.on) {
      ensureAudio();
      setVol(parseInt(vol.value,10));
      toggleBtn.dataset.on = "1";
      stateEl.textContent = "On";
      toggleBtn.textContent = "Desactivar";
    } else {
      stopAllSound();
      toggleBtn.dataset.on = "";
      stateEl.textContent = "Off";
      toggleBtn.textContent = "Activar";
    }
  }

  toggleBtn.addEventListener("click", toggleNoise);
  vol.addEventListener("input", () => setVol(parseInt(vol.value,10)));
}


function renderBenefits() {
    const saved = new Set(LS.get(KEY.coupons, []));
    appEl().innerHTML = `
      ${pageShell("Beneficios", "Aliados con descuentos para estudiantes UPS.")}
      <div class="grid grid-2" style="margin-top:14px">
        <div class="card">
          <h2>Aliados</h2>
          <p class="muted">Presenta tu correo institucional para canjear.</p>
          <div class="list" id="allyList" style="margin-top:10px"></div>
        </div>

        <div class="card soft">
          <h2>Mis cupones</h2>
          <div id="myCoupons" class="list" style="margin-top:10px"></div>
          <div class="help" style="margin-top:10px">Consejo: guarda solo los que usarás.</div>
        </div>
      </div>
    `;

    const list = $("#allyList");
    ALLIES.forEach(a => {
      const isSaved = saved.has(a.id);
      const el = document.createElement("div");
      el.className = "item";
      el.innerHTML = `
        <div class="itemTop"><strong>${escapeHtml(a.name)}</strong><span class="smallMeta">${escapeHtml(a.perk)}</span></div>
        <div class="muted">${escapeHtml(a.hint)}</div>
        <div class="row" style="margin-top:10px">
          <button class="btn small" data-view="${a.id}">Ver cupón</button>
          <button class="btn ghost small" data-save="${a.id}">${isSaved ? "Guardado" : "Guardar"}</button>
        </div>
      `;
      list.appendChild(el);
    });

    $$("[data-save]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-save");
        const cur = new Set(LS.get(KEY.coupons, []));
        if (cur.has(id)) {
          cur.delete(id);
          toast("Eliminado", "Cupón removido.", "ok");
        } else {
          cur.add(id);
          toast("Guardado", "Cupón añadido a Mis cupones.", "ok");
        }
        LS.set(KEY.coupons, Array.from(cur));
        renderBenefits();
      });
    });

    $$("[data-view]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-view");
        const a = ALLIES.find(x => x.id === id);
        if (!a) return;
        modal.open("Cupón", `
          <div class="row" style="align-items:center; gap:12px">
            <div class="logoMark" style="width:44px;height:44px;border-radius:16px"></div>
            <div>
              <div style="font-weight:900; font-size:18px">${escapeHtml(a.name)}</div>
              <div class="muted">${escapeHtml(a.perk)}</div>
            </div>
          </div>

          <div class="hr"></div>

          <div class="item">
            <div class="itemTop"><strong>Código</strong><span class="smallMeta">presenta tu correo UPS</span></div>
            <div style="font-size:18px; font-weight:900; letter-spacing:.06em">${escapeHtml(a.code)}</div>
            <div class="row" style="margin-top:10px">
              <button class="btn small" id="copyC">Copiar</button>
              <button class="btn ghost small" id="saveC">Guardar</button>
            </div>
          </div>

          <div class="item" style="margin-top:10px">
            <div class="itemTop"><strong>QR</strong><span class="smallMeta">visual</span></div>
            <div style="display:grid; place-items:center; height:120px; border-radius:16px; background: rgba(33,53,72,.06); border:1px dashed rgba(33,53,72,.18)">
              <div style="font-weight:900; opacity:.75">QR</div>
            </div>
            <div class="help" style="margin-top:8px">En un producto real, este QR se generaría dinámicamente.</div>
          </div>
        `);

        setTimeout(() => {
          $("#copyC")?.addEventListener("click", async () => {
            try {
              await navigator.clipboard.writeText(a.code);
              toast("Copiado", "Código copiado al portapapeles.", "ok");
            } catch {
              toast("No se pudo copiar", "Copia manualmente el código.", "warn");
            }
          });
          $("#saveC")?.addEventListener("click", () => {
            const cur = new Set(LS.get(KEY.coupons, []));
            cur.add(a.id);
            LS.set(KEY.coupons, Array.from(cur));
            toast("Guardado", "Cupón añadido.", "ok");
            modal.close();
            renderBenefits();
          });
        }, 0);
      });
    });

    renderMyCoupons();
  }

  function renderMyCoupons() {
    const wrap = $("#myCoupons");
    const cur = LS.get(KEY.coupons, []);
    if (!cur.length) {
      wrap.innerHTML = `<div class="muted">Aún no has guardado cupones.</div>`;
      return;
    }
    wrap.innerHTML = cur.map(id => {
      const a = ALLIES.find(x => x.id === id);
      if (!a) return "";
      return `
        <div class="item">
          <div class="itemTop"><strong>${escapeHtml(a.name)}</strong><span class="smallMeta">${escapeHtml(a.perk)}</span></div>
          <div class="muted">Código: <strong>${escapeHtml(a.code)}</strong></div>
        </div>
      `;
    }).join("");
  }

  function renderWellbeing() {
    const u = getUser();
    appEl().innerHTML = `
      ${pageShell("Bienestar UPS", "Solicita apoyo con tu consentimiento.")}
      <div class="grid split" style="margin-top:14px">
        <div class="card">
          <h2>¿Te gustaría recibir apoyo?</h2>
          <p class="muted">
            Si lo deseas, puedes enviar una solicitud para que el área de Bienestar Estudiantil te contacte a tu correo institucional.
            MoodMap no reemplaza atención profesional.
          </p>

          <div class="item" style="margin-top:10px">
            <div class="itemTop"><strong>Se enviará</strong><span class="smallMeta">mínimo</span></div>
            <div class="muted">Tu correo institucional y una solicitud de contacto.</div>
          </div>

          <div class="item" style="margin-top:10px">
            <div class="itemTop"><strong>No se enviará</strong><span class="smallMeta">privacidad</span></div>
            <div class="muted">Tu historial emocional, notas o tags.</div>
          </div>

          <div class="hr"></div>

          <label class="row" style="align-items:flex-start">
            <input type="checkbox" id="consent" style="margin-top:4px">
            <span>
              Confirmo que deseo ser contactad@ al correo <strong>${escapeHtml(u.email)}</strong>.
            </span>
          </label>

          <div style="height:12px"></div>
          <button class="btn block" id="sendHelp">Enviar solicitud</button>
          <div id="helpMsg" class="help" style="margin-top:10px"></div>
        </div>

        <div class="card soft">
          <h2>Recursos rápidos</h2>
          <div class="list" style="margin-top:10px">
            <div class="item">
              <div class="itemTop"><strong>Respira 60s</strong><span class="smallMeta">calma</span></div>
              <div class="muted">Inhala 4 · Exhala 6 · Repite.</div>
            </div>
            <div class="item">
              <div class="itemTop"><strong>Habla con alguien</strong><span class="smallMeta">apoyo</span></div>
              <div class="muted">Un mensaje corto puede aliviar la carga.</div>
            </div>
            <div class="item">
              <div class="itemTop"><strong>Haz lo mínimo</strong><span class="smallMeta">hoy</span></div>
              <div class="muted">Elige 1 acción pequeña. Eso ya cuenta.</div>
            </div>
          </div>
          <div class="footerNote" style="margin-top:12px">
            Si estás en una situación urgente o de riesgo, busca ayuda inmediata con un adulto de confianza o servicios locales.
          </div>
        </div>
      </div>
    `;

    $("#sendHelp").addEventListener("click", () => {
      const consent = $("#consent").checked;
      const msg = $("#helpMsg");
      if (!consent) {
        msg.className = "error";
        msg.textContent = "Necesitas confirmar tu consentimiento para enviar la solicitud.";
        toast("Falta consentimiento", "Marca la casilla para continuar.", "warn");
        return;
      }

      msg.className = "help";
      msg.textContent = "Enviando solicitud…";
      setTimeout(() => {
        msg.className = "success";
        msg.textContent = "Solicitud enviada ✅ En breve te contactarán a tu correo institucional.";
        toast("Solicitud enviada", "Te contactarán por correo institucional.", "ok");
      }, 1200);
    });
  }

  function renderProfile() {
    const u = getUser();
    const opt = LS.get(KEY.connectOptIn, false);
    appEl().innerHTML = `
      ${pageShell("Perfil", "Ajustes y privacidad.")}
      <div class="grid split" style="margin-top:14px">
        <div class="card">
          <h2>Tu cuenta</h2>
          <div class="item" style="margin-top:10px">
            <div class="itemTop"><strong>Correo institucional</strong><span class="smallMeta">solo lectura</span></div>
            <div class="muted"><strong>${escapeHtml(u.email)}</strong></div>
          </div>

          <div style="height:12px"></div>

          <label class="help" for="alias2">Alias</label>
          <input class="input" id="alias2" value="${escapeAttr(u.alias || "")}" maxlength="18">

          <div style="height:12px"></div>

          <div class="item">
            <div class="itemTop"><strong>Conectar</strong><span class="smallMeta">${opt ? "activado" : "desactivado"}</span></div>
            <div class="muted">Función opcional. Puedes activarla o apagarla cuando quieras.</div>
            <div class="row" style="margin-top:10px">
              <button class="btn small" id="toggleConnect">${opt ? "Apagar" : "Activar"}</button>
              <a class="btn ghost small" href="#/connect">Abrir Conectar</a>
            </div>
          </div>

          <div class="hr"></div>

          <div class="row">
            <button class="btn ghost" id="resetBtn">Reiniciar prototipo</button>
            <button class="btn dark" id="logoutBtn">Cerrar sesión</button>
          </div>

          <div class="help" style="margin-top:10px">Reiniciar borra tus registros locales en este navegador.</div>
        </div>

        <div class="grid" style="gap:14px">
          <div class="card soft">
            <h2>Privacidad</h2>
            <div class="list" style="margin-top:10px">
              <div class="item">
                <div class="itemTop"><strong>Control</strong><span class="smallMeta">tú decides</span></div>
                <div class="muted">Conectar es opt‑in. Puedes apagarlo cuando quieras.</div>
              </div>
              <div class="item">
                <div class="itemTop"><strong>Bienestar</strong><span class="smallMeta">consentimiento</span></div>
                <div class="muted">Solo se envía solicitud si lo confirmas explícitamente.</div>
              </div>
              <div class="item">
                <div class="itemTop"><strong>Reglas</strong><span class="smallMeta">respeto</span></div>
                <div class="muted">No compartas datos personales. Usa bloquear/reportar si lo necesitas.</div>
              </div>
            </div>
          </div>

          <div class="card soft">
            <h2>Acerca de</h2>
            <p class="muted">MoodMap es un prototipo académico que demuestra el potencial de una plataforma de bienestar para estudiantes UPS.</p>
            <div class="row" style="margin-top:10px">
              <a class="btn ghost small" href="#/benefits">Beneficios</a>
              <a class="btn ghost small" href="#/wellbeing">Bienestar</a>
            </div>
          </div>
        </div>
      </div>
    `;

    $("#alias2").addEventListener("input", (e) => {
      const u2 = getUser();
      u2.alias = e.target.value.trim() || "Estudiante";
      LS.set(KEY.user, u2);
      updateTopPill();
    });

    $("#toggleConnect").addEventListener("click", () => {
      LS.set(KEY.connectOptIn, !opt);
      toast("Actualizado", `Conectar ${!opt ? "activado" : "apagado"}.`, "ok");
      render();
    });

    $("#resetBtn").addEventListener("click", () => {
      modal.open("Reiniciar", `
        <p>Esto borrará tus datos guardados en este navegador (registros, solicitudes y chats).</p>
        <div class="row spread" style="margin-top:12px">
          <button class="btn ghost" id="cancelReset">Cancelar</button>
          <button class="btn dark" id="okReset">Reiniciar</button>
        </div>
      `);
      setTimeout(() => {
        $("#cancelReset")?.addEventListener("click", modal.close);
        $("#okReset")?.addEventListener("click", () => {
          modal.close();
          LS.resetAll();
          toast("Listo", "Prototipo reiniciado.", "ok");
          location.reload();
        });
      }, 0);
    });

    $("#logoutBtn").addEventListener("click", () => {
      LS.del(KEY.user);
      toast("Sesión cerrada", "Vuelve a ingresar con tu correo UPS.", "ok");
      go("/login");
    });
  }

  function renderNotFound() {
    appEl().innerHTML = `
      ${pageShell("Ups", "No encontramos esta sección.")}
      <div class="card" style="margin-top:14px">
        <p class="muted">Usa el menú para volver.</p>
        <a class="btn" href="#/home">Ir a Inicio</a>
      </div>
    `;
  }

  // ---------- Components render ----------
  function renderActivityCards(moodId) {
    const acts = (ACTIVITIES[moodId] || ACTIVITIES.calm).slice(0, 3);
    return `
      <div class="list">
        ${acts.map(a => `
          <div class="item">
            <div class="itemTop"><strong>${escapeHtml(a.t)}</strong><span class="smallMeta">hoy</span></div>
            <div class="muted">${escapeHtml(a.d)}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderStats(entries) {
    if (!entries.length) return `<p class="muted">Aún no hay registros.</p>`;
    const count = {};
    EMOTIONS.forEach(e => count[e.id] = 0);
    entries.forEach(e => { count[e.mood] = (count[e.mood] || 0) + 1; });
    const max = Math.max(...Object.values(count), 1);
    return `
      <div class="list" style="margin-top:10px">
        ${EMOTIONS.map(e => {
          const v = count[e.id] || 0;
          const pct = Math.round((v / max) * 100);
          return `
            <div class="item">
              <div class="itemTop"><strong>${e.emoji} ${escapeHtml(e.label)}</strong><span class="smallMeta">${v}</span></div>
              <div style="height:10px; border-radius:999px; background: rgba(33,53,72,.08); overflow:hidden; border:1px solid rgba(33,53,72,.10)">
                <div style="height:100%; width:${pct}%; background: linear-gradient(135deg, var(--pin1), var(--pin2))"></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderChat(personId, chats) {
    const p = PEOPLE.find(x => x.id === personId);
    const name = p ? p.alias : "Estudiante";
    const msgs = chats[personId] || [];
    const safe = `<div class="footerNote" style="margin-top:8px">Recuerda: no compartas datos personales. Usa bloquear/reportar si algo te incomoda.</div>`;
    return `
      <div class="muted" style="margin-top:10px">Chat con <strong>${escapeHtml(name)}</strong> (anónimo)</div>
      <div class="chatBox" id="chatBox">
        ${msgs.map(m => `<div class="bubble ${m.from === "me" ? "me" : ""}">${escapeHtml(m.text)}</div>`).join("")}
      </div>
      <div class="row" style="margin-top:10px">
        <input class="input" id="chatInput" placeholder="Escribe un mensaje…" />
        <button class="btn" id="chatSend">Enviar</button>
      </div>
      ${safe}
    `;
  }

  function wireChat(personId) {
    const send = $("#chatSend");
    const input = $("#chatInput");
    const box = $("#chatBox");
    if (!send || !input || !box) return;

    const scrollBottom = () => { box.scrollTop = box.scrollHeight; };
    scrollBottom();

    send.addEventListener("click", () => {
      const txt = (input.value || "").trim();
      if (!txt) return;
      const chats = LS.get(KEY.chats, {});
      chats[personId] = chats[personId] || [];
      chats[personId].push({ from: "me", text: txt, at: new Date().toISOString() });
      // simple auto-reply
      const replies = [
        "Te leo. Gracias por compartir.",
        "Suena fuerte. ¿Qué te ayudaría hoy, aunque sea un poquito?",
        "Un paso a la vez. ¿Quieres intentar una pausa de 2 minutos?",
        "Entiendo. Estoy aquí contigo en este momento.",
      ];
      setTimeout(() => {
        chats[personId].push({ from: "them", text: replies[Math.floor(Math.random()*replies.length)], at: new Date().toISOString() });
        LS.set(KEY.chats, chats);
        render(); // rerender connect page
        go("/connect");
      }, 550);

      LS.set(KEY.chats, chats);
      input.value = "";
      render();
      go("/connect");
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") send.click();
    });
  }

  // ---------- Calendar ----------
  function buildCalendar(year, month, entries) {
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    // Convert JS Sunday=0 to Monday-first
    const startDay = (first.getDay() + 6) % 7; // 0..6, 0 = Monday
    const daysInMonth = last.getDate();

    const monthLabel = first.toLocaleDateString("es-EC", { month: "long", year: "numeric" });
    const cells = [];
    // leading blanks
    for (let i = 0; i < startDay; i++) cells.push({ muted: true, day: "", entryId: null });
    // days
    for (let d = 1; d <= daysInMonth; d++) {
      const dayStart = new Date(year, month, d, 0,0,0,0);
      const dayEnd = new Date(year, month, d, 23,59,59,999);
      const e = entries.slice().reverse().find(x => {
        const t = new Date(x.dateISO).getTime();
        return t >= dayStart.getTime() && t <= dayEnd.getTime();
      });
      const mood = e ? emotionById(e.mood) : null;
      cells.push({ muted: false, day: String(d), entryId: e ? e.id : null, moodColor: mood ? mood.color : null });
    }
    // trailing to full weeks (optional)
    while (cells.length % 7 !== 0) cells.push({ muted: true, day: "", entryId: null });

    return { cells, label: capitalize(monthLabel) };
  }

  function renderCalCell(c) {
    if (c.muted) return `<div class="calCell muted"></div>`;
    const mini = c.entryId ? `<div class="mini ${c.moodColor || ""}"></div>` : "";
    const ds = c.entryId ? `data-entry-id="${c.entryId}"` : "";
    return `<div class="calCell" ${ds}>${escapeHtml(c.day)}${mini}</div>`;
  }

  // ---------- Logic ----------
  function calcStreak(entries) {
    if (!entries.length) return 0;
    const days = new Set(entries.map(e => (new Date(e.dateISO)).toISOString().slice(0,10)));
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0,10);
      if (days.has(key)) streak++;
      else break;
    }
    return streak;
  }

  function shouldSuggestWellbeing(entries) {
    // trigger if last entry sadness intensity 5 OR 3 recent entries are sad with intensity >=4
    const sorted = entries.slice().sort((a,b)=> new Date(b.dateISO)-new Date(a.dateISO));
    const last = sorted[0];
    if (!last) return false;
    if (last.mood === "sad" && last.intensity >= 5) return true;
    const recent = sorted.slice(0,3);
    const cond = recent.length === 3 && recent.every(e => e.mood === "sad" && e.intensity >= 4);
    return cond;
  }

  // ---------- Small utilities ----------
  function cryptoId() {
    // stable enough for demo
    return Math.random().toString(16).slice(2) + "-" + Date.now().toString(16);
  }

  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"
    }[c]));
  }
  function escapeAttr(s){ return escapeHtml(s).replace(/"/g, "&quot;"); }

  function clampInt(n, a, b) {
    return Math.max(a, Math.min(b, isFinite(n) ? n : a));
  }

  function capitalize(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  }

  function logoHtml(size=34){
    // prefer real logo if available; fallback to mark
    const hasLogo = true; // we include logo asset; if missing, browser will fallback alt text
    return `<img src="./assets/logo.jpeg" alt="MoodMap" width="${size}" height="${size}" style="border-radius:14px; object-fit:cover; box-shadow: var(--shadow2); border:1px solid rgba(33,53,72,.10)" onerror="this.style.display='none'">`;
  }

  function cardsVisual(words){
    return `
      <div style="display:grid; gap:10px; width:min(520px, 90%); padding:18px">
        ${words.map((w,i)=>`
          <div class="item" style="display:flex; align-items:center; justify-content:space-between">
            <div style="font-weight:900">${escapeHtml(w)}</div>
            <span class="badge">${i===0?"hoy":"rápido"}</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  function miniChartVisual(){
    return `
      <div style="width:min(520px, 90%); padding:18px; display:grid; gap:10px">
        <div class="item">
          <div class="itemTop"><strong>Semana</strong><span class="smallMeta">tendencia</span></div>
          <div style="display:flex; gap:8px; align-items:flex-end; height:80px">
            ${[45,62,30,74,58,80,52].map(h=>`
              <div style="flex:1; border-radius:12px; background: linear-gradient(180deg, rgba(109,207,255,.95), rgba(104,163,255,.65)); height:${h}px; border:1px solid rgba(33,53,72,.08)"></div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ---------- Start ----------
  document.addEventListener("DOMContentLoaded", mount);
})();
