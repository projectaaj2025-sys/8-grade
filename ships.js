/* ===================================================================
   КОРАБЛИ «ФИЗИКА-КВЕСТ»
   Дизайны, силуэты и отрисовка перенесены из оригинала (physics-quest-8.html):
   ROCKET_STYLES, rocketSVG8/9, drawPlayer8/9 — без изменений формы и цветов.
   Ученик выбирает корабль сам; выбор хранится на его устройстве.
   =================================================================== */
(function(){
// ============ ДИЗАЙНЫ РАКЕТЫ (РПГ) ============
const ROCKET_STYLES = [
{ id: "classic", name: { ru: "Классик",      en: "Classic",      kk: "Классика" },      shape: "classic",  body: "#0099cc", accent: "#00d9ff", cockpit: "#00ffff", flame: "rgba(0,217,255,0.6)" },
    { id: "fire",    name: { ru: "Огонь",        en: "Flame",        kk: "От" },            shape: "classic",  body: "#e53935", accent: "#ff6d00", cockpit: "#ffe082", flame: "rgba(255,109,0,0.65)" },
    { id: "emerald", name: { ru: "Изумруд",      en: "Emerald",      kk: "Зүбәржат" },      shape: "classic",  body: "#2e7d32", accent: "#69f0ae", cockpit: "#b9f6ca", flame: "rgba(105,240,174,0.6)" },
    { id: "violet",  name: { ru: "Неон-фиолет",  en: "Neon Violet",  kk: "Неон күлгін" },   shape: "classic",  body: "#7b1fa2", accent: "#e040fb", cockpit: "#ea80fc", flame: "rgba(224,64,251,0.6)" },
    { id: "gold",    name: { ru: "Золото",       en: "Gold",         kk: "Алтын" },         shape: "classic",  body: "#f9a825", accent: "#ffd54f", cockpit: "#fff8e1", flame: "rgba(255,213,79,0.65)" },
    { id: "ice",     name: { ru: "Лёд",          en: "Ice",          kk: "Мұз" },           shape: "classic",  body: "#64b5f6", accent: "#e1f5fe", cockpit: "#ffffff", flame: "rgba(225,245,254,0.7)" },
    { id: "pink",    name: { ru: "Розовая комета", en: "Pink Comet", kk: "Қызғылт комета" }, shape: "comet", body: "#d81b60", accent: "#ff80ab", cockpit: "#ffccde", flame: "rgba(255,128,171,0.65)" },
    { id: "steel",   name: { ru: "Сталь",        en: "Steel",        kk: "Болат" },         shape: "explorer", body: "#78909c", accent: "#cfd8dc", cockpit: "#eceff1", flame: "rgba(207,216,220,0.6)" },
    { id: "delta",   name: { ru: "Дельта",       en: "Delta",         kk: "Дельта" },        shape: "delta",   body: "#1565c0", accent: "#40c4ff", cockpit: "#b3e5fc", flame: "rgba(64,196,255,0.7)" },
    { id: "lunar",   name: { ru: "Лунный модуль", en: "Lunar Module", kk: "Ай модулі" },     shape: "lunar",   body: "#6d4c41", accent: "#ffcc80", cockpit: "#fff3e0", flame: "rgba(255,183,77,0.7)" },
    { id: "nebula",  name: { ru: "Туманность",   en: "Nebula",        kk: "Тұмандық" },      shape: "nebula",  body: "#4527a0", accent: "#b388ff", cockpit: "#e1bee7", flame: "rgba(179,136,255,0.7)" },
    { id: "dragon",  name: { ru: "Дракон",       en: "Dragon",        kk: "Айдаһар" },       shape: "dragon",  body: "#00695c", accent: "#64ffda", cockpit: "#b2dfdb", flame: "rgba(100,255,218,0.7)" },
    { id: "comet",   name: { ru: "Солнечная комета", en: "Solar Comet", kk: "Күн кометасы" }, shape: "comet", body: "#ad1457", accent: "#ffca28", cockpit: "#fff59d", flame: "rgba(255,202,40,0.75)" },
    { id: "scout",   name: { ru: "Разведчик",    en: "Scout",         kk: "Барлаушы" },      shape: "scout",   body: "#37474f", accent: "#80cbc4", cockpit: "#e0f2f1", flame: "rgba(128,203,196,0.7)" },
// — Корабли миссии «Орбита-9» —
    { id: "berkut",     name: { ru: "Беркут",      en: "Golden Eagle",  kk: "Бүркіт" },      shape: "berkut",     body: "#b0742e", accent: "#ffd54f", cockpit: "#fff3c4", flame: "rgba(255,213,79,0.7)" },
    { id: "tulpar",     name: { ru: "Тулпар",      en: "Tulpar",        kk: "Тұлпар" },      shape: "tulpar",     body: "#5e35b1", accent: "#b388ff", cockpit: "#e1bee7", flame: "rgba(179,136,255,0.7)" },
    { id: "sunkar",     name: { ru: "Сокол",       en: "Falcon",        kk: "Сұңқар" },      shape: "sunkar",     body: "#37474f", accent: "#ff5252", cockpit: "#ff8a80", flame: "rgba(255,82,82,0.7)" },
    { id: "baiterek",   name: { ru: "Байтерек",    en: "Baiterek",      kk: "Бәйтерек" },    shape: "baiterek",   body: "#90a4ae", accent: "#ffd700", cockpit: "#ffe082", flame: "rgba(255,215,0,0.65)" },
    { id: "aral",       name: { ru: "Арал",        en: "Aral",          kk: "Арал" },        shape: "aral",       body: "#0277bd", accent: "#4fc3f7", cockpit: "#e1f5fe", flame: "rgba(79,195,247,0.7)" },
    { id: "kvant",      name: { ru: "КВАНТ-1",     en: "KVANT-1",       kk: "КВАНТ-1" },     shape: "kvant",      body: "#1a237e", accent: "#00e5ff", cockpit: "#84ffff", flame: "rgba(0,229,255,0.75)" },
    // — Корабли-созвездия (астрономия, §8–§12) —
    { id: "temirkazyk", name: { ru: "Полярная звезда", en: "Polaris",   kk: "Темірқазық" },  shape: "temirkazyk", body: "#fbc02d", accent: "#fff59d", cockpit: "#fffde7", flame: "rgba(255,245,157,0.7)" },
    { id: "sumbile",    name: { ru: "Сириус",      en: "Sirius",        kk: "Сүмбіле" },     shape: "sumbile",    body: "#1e88e5", accent: "#90caf9", cockpit: "#e3f2fd", flame: "rgba(144,202,249,0.75)" },
    { id: "zheti",      name: { ru: "Большая Медведица", en: "Big Dipper", kk: "Жеті қарақшы" }, shape: "zheti",     body: "#311b92", accent: "#ffd54f", cockpit: "#ffe082", flame: "rgba(255,213,79,0.7)" },
    { id: "orion",      name: { ru: "Орион",       en: "Orion",         kk: "Орион" },       shape: "orion",      body: "#ef6c00", accent: "#ffcc80", cockpit: "#ffe0b2", flame: "rgba(255,171,64,0.7)" },
    // — НЛО: объект, зафиксированный датчиками «Орбиты-9» —
    { id: "ufo",        name: { ru: "НЛО",         en: "UFO",           kk: "Ұшатын нысан" },         shape: "ufo",        body: "#9e9e9e", accent: "#76ff03", cockpit: "#c5e1a5", flame: "rgba(118,255,3,0.7)" }
];

const ROCKET_SHAPES_9 = new Set(["berkut","tulpar","sunkar","baiterek","aral","kvant","temirkazyk","sumbile","zheti","orion","ufo"]);

function getRocketStyle(id) {
    return ROCKET_STYLES.find(s => s.id === id) || ROCKET_STYLES[0];
}

function rocketSVG8(st) {
    const shape = st.shape || "classic";
    const gradId = `rocket-grad-${st.id}`;
    const defs = `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${st.accent}"/><stop offset="0.42" stop-color="${st.body}"/><stop offset="1" stop-color="#101c3d"/></linearGradient></defs>`;
    const classic = `<path d="M32 2 C38 14 40 22 40 30 L24 30 C24 22 26 14 32 2 Z" fill="url(#${gradId})"/>
        <rect x="22" y="30" width="20" height="34" rx="4" fill="url(#${gradId})"/>
        <path d="M22 44 L8 64 L22 58 Z" fill="${st.accent}"/><path d="M42 44 L56 64 L42 58 Z" fill="${st.accent}"/>
        <path d="M26 64 L32 80 L38 64 Z" fill="${st.flame}"/><circle cx="32" cy="36" r="6" fill="${st.cockpit}"/>`;
    const comet = `<path d="M8 61 C17 52 22 42 28 26 C31 17 38 8 47 5 C48 17 44 28 38 35 C31 44 24 51 14 66 Z" fill="url(#${gradId})"/>
        <path d="M13 67 C7 74 4 80 2 87 C13 82 20 77 25 69 Z" fill="${st.flame}" opacity=".8"/><circle cx="36" cy="25" r="5" fill="${st.cockpit}"/>`;
    const delta = `<path d="M32 4 L54 67 L32 58 L10 67 Z" fill="url(#${gradId})"/>
        <path d="M21 48 L7 69 L23 62 Z" fill="${st.accent}"/><path d="M43 48 L57 69 L41 62 Z" fill="${st.accent}"/>
        <path d="M26 65 L32 83 L38 65 Z" fill="${st.flame}"/><circle cx="32" cy="35" r="5" fill="${st.cockpit}"/>`;
    const explorer = `<rect x="20" y="14" width="24" height="54" rx="12" fill="url(#${gradId})"/>
        <path d="M20 39 L6 56 L20 55 Z M44 39 L58 56 L44 55 Z" fill="${st.accent}"/>
        <path d="M26 68 L32 83 L38 68 Z" fill="${st.flame}"/><circle cx="32" cy="29" r="6" fill="${st.cockpit}"/>
        <path d="M32 13 V5 M28 7 H36" stroke="${st.accent}" stroke-width="2"/>`;
    const lunar = `<rect x="19" y="25" width="26" height="30" rx="4" fill="url(#${gradId})"/>
        <path d="M19 33 L9 24 L15 43 Z M45 33 L55 24 L49 43 Z" fill="${st.accent}"/>
        <path d="M20 55 L13 72 M44 55 L51 72 M25 55 L22 74 M39 55 L42 74" stroke="${st.accent}" stroke-width="3"/>
        <path d="M27 73 L32 84 L37 73 Z" fill="${st.flame}"/><rect x="25" y="15" width="14" height="11" rx="3" fill="${st.cockpit}"/>`;
    const nebula = `<ellipse cx="32" cy="38" rx="22" ry="18" fill="url(#${gradId})"/><ellipse cx="32" cy="38" rx="29" ry="8" fill="none" stroke="${st.accent}" stroke-width="3"/>
        <path d="M24 55 L32 81 L40 55 Z" fill="${st.flame}"/><circle cx="32" cy="34" r="7" fill="${st.cockpit}"/>`;
    const dragon = `<path d="M32 3 L39 18 L51 13 L44 31 L54 54 L39 51 L32 68 L25 51 L10 54 L20 31 L13 13 L25 18 Z" fill="url(#${gradId})"/>
        <path d="M25 18 L18 7 L29 14 M39 18 L46 7 L35 14" fill="${st.accent}"/><path d="M27 63 L32 83 L37 63 Z" fill="${st.flame}"/><circle cx="32" cy="33" r="5" fill="${st.cockpit}"/>`;
    const scout = `<path d="M32 5 L43 25 L43 59 L21 59 L21 25 Z" fill="url(#${gradId})"/><path d="M21 40 L6 51 L21 54 Z M43 40 L58 51 L43 54 Z" fill="${st.accent}"/>
        <path d="M26 59 L32 82 L38 59 Z" fill="${st.flame}"/><rect x="26" y="28" width="12" height="9" rx="2" fill="${st.cockpit}"/>`;
    const body = { classic, comet, delta, explorer, lunar, nebula, dragon, scout }[shape] || classic;
    return `<svg class="rocket-preview" width="64" height="90" viewBox="0 0 64 90" xmlns="http://www.w3.org/2000/svg">${defs}${body}</svg>`;
}

function rocketSVG9(st) {
    const shape = st.shape || "classic";
    const gradId = `rocket-grad-${st.id}`;
    const defs = `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${st.accent}"/><stop offset="0.42" stop-color="${st.body}"/><stop offset="1" stop-color="#101c3d"/></linearGradient></defs>`;
    const classic = `<path d="M32 2 C38 14 40 22 40 30 L24 30 C24 22 26 14 32 2 Z" fill="url(#${gradId})"/>
        <rect x="22" y="30" width="20" height="34" rx="4" fill="url(#${gradId})"/>
        <path d="M22 44 L8 64 L22 58 Z" fill="${st.accent}"/><path d="M42 44 L56 64 L42 58 Z" fill="${st.accent}"/>
        <path d="M26 64 L32 80 L38 64 Z" fill="${st.flame}"/><circle cx="32" cy="36" r="6" fill="${st.cockpit}"/>`;
    const comet = `<path d="M8 61 C17 52 22 42 28 26 C31 17 38 8 47 5 C48 17 44 28 38 35 C31 44 24 51 14 66 Z" fill="url(#${gradId})"/>
        <path d="M13 67 C7 74 4 80 2 87 C13 82 20 77 25 69 Z" fill="${st.flame}" opacity=".8"/><circle cx="36" cy="25" r="5" fill="${st.cockpit}"/>`;
    const delta = `<path d="M32 4 L54 67 L32 58 L10 67 Z" fill="url(#${gradId})"/>
        <path d="M21 48 L7 69 L23 62 Z" fill="${st.accent}"/><path d="M43 48 L57 69 L41 62 Z" fill="${st.accent}"/>
        <path d="M26 65 L32 83 L38 65 Z" fill="${st.flame}"/><circle cx="32" cy="35" r="5" fill="${st.cockpit}"/>`;
    const explorer = `<rect x="20" y="14" width="24" height="54" rx="12" fill="url(#${gradId})"/>
        <path d="M20 39 L6 56 L20 55 Z M44 39 L58 56 L44 55 Z" fill="${st.accent}"/>
        <path d="M26 68 L32 83 L38 68 Z" fill="${st.flame}"/><circle cx="32" cy="29" r="6" fill="${st.cockpit}"/>
        <path d="M32 13 V5 M28 7 H36" stroke="${st.accent}" stroke-width="2"/>`;
    const lunar = `<rect x="19" y="25" width="26" height="30" rx="4" fill="url(#${gradId})"/>
        <path d="M19 33 L9 24 L15 43 Z M45 33 L55 24 L49 43 Z" fill="${st.accent}"/>
        <path d="M20 55 L13 72 M44 55 L51 72 M25 55 L22 74 M39 55 L42 74" stroke="${st.accent}" stroke-width="3"/>
        <path d="M27 73 L32 84 L37 73 Z" fill="${st.flame}"/><rect x="25" y="15" width="14" height="11" rx="3" fill="${st.cockpit}"/>`;
    const nebula = `<ellipse cx="32" cy="38" rx="22" ry="18" fill="url(#${gradId})"/><ellipse cx="32" cy="38" rx="29" ry="8" fill="none" stroke="${st.accent}" stroke-width="3"/>
        <path d="M24 55 L32 81 L40 55 Z" fill="${st.flame}"/><circle cx="32" cy="34" r="7" fill="${st.cockpit}"/>`;
    const dragon = `<path d="M32 3 L39 18 L51 13 L44 31 L54 54 L39 51 L32 68 L25 51 L10 54 L20 31 L13 13 L25 18 Z" fill="url(#${gradId})"/>
        <path d="M25 18 L18 7 L29 14 M39 18 L46 7 L35 14" fill="${st.accent}"/><path d="M27 63 L32 83 L37 63 Z" fill="${st.flame}"/><circle cx="32" cy="33" r="5" fill="${st.cockpit}"/>`;
    const scout = `<path d="M32 5 L43 25 L43 59 L21 59 L21 25 Z" fill="url(#${gradId})"/><path d="M21 40 L6 51 L21 54 Z M43 40 L58 51 L43 54 Z" fill="${st.accent}"/>
        <path d="M26 59 L32 82 L38 59 Z" fill="${st.flame}"/><rect x="26" y="28" width="12" height="9" rx="2" fill="${st.cockpit}"/>`;
    const berkut = `<path d="M32 3 L38 24 L62 58 L40 54 L36 70 L28 70 L24 54 L2 58 L26 24 Z" fill="url(#${gradId})"/>
        <path d="M8 55 L18 40 M56 55 L46 40" stroke="${st.accent}" stroke-width="2"/>
        <path d="M26 70 L32 86 L38 70 Z" fill="${st.flame}"/><circle cx="32" cy="30" r="5" fill="${st.cockpit}"/>`;
    const tulpar = `<path d="M32 2 L38 26 L58 38 L40 46 L37 66 L32 56 L27 66 L24 46 L6 38 L26 26 Z" fill="url(#${gradId})"/>
        <path d="M26 66 L32 86 L38 66 Z" fill="${st.flame}"/><circle cx="32" cy="30" r="5" fill="${st.cockpit}"/>`;
    const sunkar = `<path d="M32 1 L38 44 L50 70 L32 58 L14 70 L26 44 Z" fill="url(#${gradId})"/>
        <path d="M27 60 L32 84 L37 60 Z" fill="${st.flame}"/><circle cx="32" cy="34" r="4" fill="${st.cockpit}"/>`;
    const baiterek = `<rect x="24" y="26" width="16" height="48" rx="8" fill="url(#${gradId})"/>
        <path d="M22 26 L14 8 M32 24 L32 3 M42 26 L50 8" stroke="${st.accent}" stroke-width="3"/>
        <circle cx="32" cy="9" r="6" fill="${st.cockpit}"/>
        <path d="M27 74 L32 87 L37 74 Z" fill="${st.flame}"/>`;
    const aral = `<rect x="22" y="12" width="20" height="56" rx="10" fill="url(#${gradId})"/>
        <rect x="2" y="30" width="18" height="16" rx="2" fill="none" stroke="${st.accent}" stroke-width="2"/>
        <rect x="44" y="30" width="18" height="16" rx="2" fill="none" stroke="${st.accent}" stroke-width="2"/>
        <path d="M11 30 V46 M53 30 V46" stroke="${st.accent}" stroke-width="1.5"/>
        <path d="M27 68 L32 85 L37 68 Z" fill="${st.flame}"/><circle cx="32" cy="24" r="5" fill="${st.cockpit}"/>`;
    const kvant = `<path d="M32 4 L43 22 L60 62 L36 50 L32 66 L28 50 L4 62 L21 22 Z" fill="url(#${gradId})"/>
        <path d="M32 14 V58" stroke="${st.accent}" stroke-width="2"/>
        <path d="M26 64 L32 86 L38 64 Z" fill="${st.flame}"/><circle cx="32" cy="28" r="5" fill="${st.cockpit}"/>`;
    const temirkazyk = `<path d="M32 4 L38 28 L60 38 L38 46 L32 76 L26 46 L4 38 L26 28 Z" fill="url(#${gradId})"/>
        <path d="M32 20 V56" stroke="${st.accent}" stroke-width="2"/>
        <path d="M27 76 L32 88 L37 76 Z" fill="${st.flame}"/><circle cx="32" cy="38" r="6" fill="${st.cockpit}"/>`;
    const sumbile = `<path d="M32 2 L37 30 L58 40 L37 48 L32 80 L27 48 L6 40 L27 30 Z" fill="url(#${gradId})"/>
        <path d="M26 82 L32 88 L38 82 Z" fill="${st.flame}"/><circle cx="32" cy="40" r="6" fill="${st.cockpit}"/>`;
    const zheti = `<path d="M32 14 L60 34 L49 64 L15 64 L4 34 Z" fill="url(#${gradId})"/>
        <circle cx="10" cy="36" r="2.5" fill="${st.accent}"/><circle cx="17" cy="29" r="2.5" fill="${st.accent}"/><circle cx="25" cy="25" r="2.5" fill="${st.accent}"/><circle cx="33" cy="24" r="2.5" fill="${st.accent}"/><circle cx="41" cy="25" r="2.5" fill="${st.accent}"/><circle cx="49" cy="29" r="2.5" fill="${st.accent}"/><circle cx="56" cy="36" r="2.5" fill="${st.accent}"/>
        <path d="M27 64 L32 86 L37 64 Z" fill="${st.flame}"/><rect x="25" y="38" width="14" height="12" rx="3" fill="${st.cockpit}"/>`;
    const orion = `<path d="M32 4 L54 15 L40 42 L54 70 L10 70 L24 42 L10 15 Z" fill="url(#${gradId})"/>
        <circle cx="22" cy="44" r="2.6" fill="${st.accent}"/><circle cx="32" cy="44" r="2.6" fill="${st.accent}"/><circle cx="42" cy="44" r="2.6" fill="${st.accent}"/>
        <path d="M27 70 L32 88 L37 70 Z" fill="${st.flame}"/><circle cx="32" cy="20" r="5" fill="${st.cockpit}"/>`;
    const ufo = `<ellipse cx="32" cy="50" rx="29" ry="11" fill="url(#${gradId})"/>
        <path d="M15 46 Q32 14 49 46 Z" fill="${st.cockpit}"/>
        <circle cx="12" cy="50" r="2.6" fill="${st.accent}"/><circle cx="32" cy="55" r="2.6" fill="${st.accent}"/><circle cx="52" cy="50" r="2.6" fill="${st.accent}"/>
        <path d="M24 61 L32 86 L40 61 Z" fill="${st.flame}"/>`;
    const body = { berkut, tulpar, sunkar, baiterek, aral, kvant, temirkazyk, sumbile, zheti, orion, ufo }[shape] || berkut;
    return `<svg class="rocket-preview" width="64" height="90" viewBox="0 0 64 90" xmlns="http://www.w3.org/2000/svg">${defs}${body}</svg>`;
}


/* ===== SECTION THEMES — разные фоны и астероиды для разделов ===== */

function rocketSVG(st) {
    return ROCKET_SHAPES_9.has(st && st.shape) ? rocketSVG9(st) : rocketSVG8(st);
}

/* Подпись дизайна на текущем языке сайта (в уроке — русский) */
function localName(name){
  if(!name) return "";
  if(typeof name === "string") return name;
  return name.ru || name.en || name.kk || "";
}

/* Отрисовка корабля: тела из оригинала подключаются с подменой this
   (player — позиция и размер, rocketStyle — дизайн, keys — пламя двигателя). */
var ShipDraw = {
drawPlayer8(ctx) {
const p = this.player;
        const st = this.rocketStyle || ROCKET_STYLES[0];
        // Щит
        if (p.shieldActive && p.shieldRadius > 5) {
            ctx.strokeStyle = st.accent;
            ctx.globalAlpha = 0.6 + Math.sin(Date.now() / 200) * 0.2;
            ctx.lineWidth = 2;
            ctx.shadowColor = st.accent;
            ctx.shadowBlur = 20;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.shieldRadius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
            // Шестиугольный узор
            ctx.globalAlpha = 0.2;
            ctx.strokeStyle = st.accent;
            for (let i = 0; i < 6; i++) {
                const angle = (i / 6) * Math.PI * 2;
                const x1 = p.x + Math.cos(angle) * p.shieldRadius;
                const y1 = p.y + Math.sin(angle) * p.shieldRadius;
                const x2 = p.x + Math.cos(angle + Math.PI / 3) * p.shieldRadius;
                const y2 = p.y + Math.sin(angle + Math.PI / 3) * p.shieldRadius;
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
            }
            ctx.globalAlpha = 1;
        }

        // Корабль игрока
        ctx.save();
        ctx.translate(p.x, p.y);
        // Двигатель
        if (this.keys["w"] || this.keys["arrowup"] || this.keys["s"] || this.keys["arrowdown"] ||
            this.keys["a"] || this.keys["arrowleft"] || this.keys["d"] || this.keys["arrowright"]) {
            ctx.fillStyle = st.flame;
            ctx.shadowColor = st.accent;
            ctx.shadowBlur = 15;
            ctx.beginPath();
            ctx.moveTo(-8, p.size * 0.5);
            ctx.lineTo(0, p.size * 0.5 + 15 + Math.random() * 8);
            ctx.lineTo(8, p.size * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        // Тело: у каждой новой ракеты своя силуэтная форма
        const shape = st.shape || "classic";
        const roundedRect = (x, y, w, h, r) => {
            if (typeof ctx.roundRect === "function") ctx.roundRect(x, y, w, h, r);
            else ctx.rect(x, y, w, h);
        };
        ctx.fillStyle = st.body;
        ctx.shadowColor = st.accent;
        ctx.shadowBlur = 15;
        ctx.beginPath();
        if (shape === "delta") {
            ctx.moveTo(0, -p.size * 1.2);
            ctx.lineTo(p.size * 1.05, p.size * 0.7);
            ctx.lineTo(0, p.size * 0.35);
            ctx.lineTo(-p.size * 1.05, p.size * 0.7);
            ctx.closePath();
        } else if (shape === "explorer") {
            roundedRect(-p.size * 0.55, -p.size * 0.95, p.size * 1.1, p.size * 1.7, p.size * 0.45);
        } else if (shape === "comet") {
            ctx.ellipse(0, 0, p.size * 1.05, p.size * 0.6, -0.55, 0, Math.PI * 2);
        } else if (shape === "lunar") {
            roundedRect(-p.size * 0.72, -p.size * 0.55, p.size * 1.44, p.size * 1.2, 4);
        } else if (shape === "nebula") {
            ctx.ellipse(0, 0, p.size * 1.05, p.size * 0.7, 0, 0, Math.PI * 2);
        } else if (shape === "dragon") {
            ctx.moveTo(0, -p.size * 1.15);
            ctx.lineTo(p.size * 0.35, -p.size * 0.45);
            ctx.lineTo(p.size * 0.9, -p.size * 0.75);
            ctx.lineTo(p.size * 0.65, 0);
            ctx.lineTo(p.size * 0.95, p.size * 0.65);
            ctx.lineTo(0, p.size * 0.35);
            ctx.lineTo(-p.size * 0.95, p.size * 0.65);
            ctx.lineTo(-p.size * 0.65, 0);
            ctx.lineTo(-p.size * 0.9, -p.size * 0.75);
            ctx.lineTo(-p.size * 0.35, -p.size * 0.45);
            ctx.closePath();
        } else if (shape === "scout") {
            ctx.moveTo(0, -p.size * 1.15);
            ctx.lineTo(p.size * 0.65, -p.size * 0.1);
            ctx.lineTo(p.size * 0.65, p.size * 0.75);
            ctx.lineTo(-p.size * 0.65, p.size * 0.75);
            ctx.lineTo(-p.size * 0.65, -p.size * 0.1);
            ctx.closePath();
        } else {
            ctx.moveTo(0, -p.size);
            ctx.lineTo(p.size * 0.8, p.size * 0.6);
            ctx.lineTo(0, p.size * 0.4);
            ctx.lineTo(-p.size * 0.8, p.size * 0.6);
            ctx.closePath();
        }
        ctx.fill();
        ctx.shadowBlur = 0;

        // Декоративные детали силуэта
        ctx.strokeStyle = st.accent;
        ctx.lineWidth = 1.5;
        if (shape === "nebula") {
            ctx.beginPath(); ctx.ellipse(0, 0, p.size * 1.35, p.size * 0.35, 0, 0, Math.PI * 2); ctx.stroke();
        } else if (shape === "lunar") {
            ctx.beginPath();
            ctx.moveTo(-p.size * .55, p.size * .55); ctx.lineTo(-p.size * .85, p.size * 1.05);
            ctx.moveTo(p.size * .55, p.size * .55); ctx.lineTo(p.size * .85, p.size * 1.05);
            ctx.stroke();
        } else if (shape === "explorer" || shape === "scout") {
            ctx.beginPath(); ctx.moveTo(-p.size * .9, p.size * .15); ctx.lineTo(-p.size * 1.25, p.size * .55);
            ctx.moveTo(p.size * .9, p.size * .15); ctx.lineTo(p.size * 1.25, p.size * .55); ctx.stroke();
        }

        // Кокпит
        ctx.fillStyle = st.cockpit;
        ctx.beginPath();
        if (shape === "lunar") {
            roundedRect(-p.size * .35, -p.size * .58, p.size * .7, p.size * .42, 3);
        } else if (shape === "comet") {
            ctx.arc(p.size * .22, -p.size * .15, 4, 0, Math.PI * 2);
        } else {
            ctx.arc(0, shape === "scout" ? -p.size * .18 : 0, 5, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
    
    },

drawPlayer9(ctx) {
const p = this.player;
        const st = this.rocketStyle || ROCKET_STYLES[0];
        // Щит
        if (p.shieldActive && p.shieldRadius > 5) {
            ctx.strokeStyle = st.accent;
            ctx.globalAlpha = 0.6 + Math.sin(Date.now() / 200) * 0.2;
            ctx.lineWidth = 2;
            ctx.shadowColor = st.accent;
            ctx.shadowBlur = 20;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.shieldRadius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
            // Шестиугольный узор
            ctx.globalAlpha = 0.2;
            ctx.strokeStyle = st.accent;
            for (let i = 0; i < 6; i++) {
                const angle = (i / 6) * Math.PI * 2;
                const x1 = p.x + Math.cos(angle) * p.shieldRadius;
                const y1 = p.y + Math.sin(angle) * p.shieldRadius;
                const x2 = p.x + Math.cos(angle + Math.PI / 3) * p.shieldRadius;
                const y2 = p.y + Math.sin(angle + Math.PI / 3) * p.shieldRadius;
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
            }
            ctx.globalAlpha = 1;
        }

        // Корабль игрока
        ctx.save();
        ctx.translate(p.x, p.y);
        // Двигатель
        if (this.keys["w"] || this.keys["arrowup"] || this.keys["s"] || this.keys["arrowdown"] ||
            this.keys["a"] || this.keys["arrowleft"] || this.keys["d"] || this.keys["arrowright"]) {
            ctx.fillStyle = st.flame;
            ctx.shadowColor = st.accent;
            ctx.shadowBlur = 15;
            ctx.beginPath();
            ctx.moveTo(-8, p.size * 0.5);
            ctx.lineTo(0, p.size * 0.5 + 15 + Math.random() * 8);
            ctx.lineTo(8, p.size * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        // Тело: у каждой новой ракеты своя силуэтная форма
        const shape = st.shape || "classic";
        const roundedRect = (x, y, w, h, r) => {
            if (typeof ctx.roundRect === "function") ctx.roundRect(x, y, w, h, r);
            else ctx.rect(x, y, w, h);
        };
        ctx.fillStyle = st.body;
        ctx.shadowColor = st.accent;
        ctx.shadowBlur = 15;
        ctx.beginPath();
        if (shape === "delta") {
            ctx.moveTo(0, -p.size * 1.2);
            ctx.lineTo(p.size * 1.05, p.size * 0.7);
            ctx.lineTo(0, p.size * 0.35);
            ctx.lineTo(-p.size * 1.05, p.size * 0.7);
            ctx.closePath();
        } else if (shape === "explorer") {
            roundedRect(-p.size * 0.55, -p.size * 0.95, p.size * 1.1, p.size * 1.7, p.size * 0.45);
        } else if (shape === "comet") {
            ctx.ellipse(0, 0, p.size * 1.05, p.size * 0.6, -0.55, 0, Math.PI * 2);
        } else if (shape === "lunar") {
            roundedRect(-p.size * 0.72, -p.size * 0.55, p.size * 1.44, p.size * 1.2, 4);
        } else if (shape === "nebula") {
            ctx.ellipse(0, 0, p.size * 1.05, p.size * 0.7, 0, 0, Math.PI * 2);
        } else if (shape === "dragon") {
            ctx.moveTo(0, -p.size * 1.15);
            ctx.lineTo(p.size * 0.35, -p.size * 0.45);
            ctx.lineTo(p.size * 0.9, -p.size * 0.75);
            ctx.lineTo(p.size * 0.65, 0);
            ctx.lineTo(p.size * 0.95, p.size * 0.65);
            ctx.lineTo(0, p.size * 0.35);
            ctx.lineTo(-p.size * 0.95, p.size * 0.65);
            ctx.lineTo(-p.size * 0.65, 0);
            ctx.lineTo(-p.size * 0.9, -p.size * 0.75);
            ctx.lineTo(-p.size * 0.35, -p.size * 0.45);
            ctx.closePath();
        } else if (shape === "scout") {
            ctx.moveTo(0, -p.size * 1.15);
            ctx.lineTo(p.size * 0.65, -p.size * 0.1);
            ctx.lineTo(p.size * 0.65, p.size * 0.75);
            ctx.lineTo(-p.size * 0.65, p.size * 0.75);
            ctx.lineTo(-p.size * 0.65, -p.size * 0.1);
            ctx.closePath();
        } else if (shape === "temirkazyk") {
            // Темірқазық: четырёхлучевая звезда Полярной звезды
            ctx.moveTo(0, -p.size * 1.3);
            ctx.lineTo(p.size * 0.26, -p.size * 0.26);
            ctx.lineTo(p.size * 1.05, 0);
            ctx.lineTo(p.size * 0.26, p.size * 0.26);
            ctx.lineTo(0, p.size * 0.85);
            ctx.lineTo(-p.size * 0.26, p.size * 0.26);
            ctx.lineTo(-p.size * 1.05, 0);
            ctx.lineTo(-p.size * 0.26, -p.size * 0.26);
            ctx.closePath();
        } else if (shape === "sumbile") {
            // Сүмбіле: вытянутая звезда Сириуса
            ctx.moveTo(0, -p.size * 1.35);
            ctx.lineTo(p.size * 0.2, -p.size * 0.2);
            ctx.lineTo(p.size * 0.85, 0);
            ctx.lineTo(p.size * 0.2, p.size * 0.2);
            ctx.lineTo(0, p.size * 0.75);
            ctx.lineTo(-p.size * 0.2, p.size * 0.2);
            ctx.lineTo(-p.size * 0.85, 0);
            ctx.lineTo(-p.size * 0.2, -p.size * 0.2);
            ctx.closePath();
        } else if (shape === "zheti") {
            // Жеті қарақшы: широкий ковш Большой Медведицы
            ctx.moveTo(0, -p.size * 0.75);
            ctx.lineTo(p.size * 1.15, -p.size * 0.15);
            ctx.lineTo(p.size * 0.75, p.size * 0.7);
            ctx.lineTo(-p.size * 0.75, p.size * 0.7);
            ctx.lineTo(-p.size * 1.15, -p.size * 0.15);
            ctx.closePath();
        } else if (shape === "orion") {
            // Орион: песочные часы созвездия
            ctx.moveTo(0, -p.size * 1.2);
            ctx.lineTo(p.size * 0.75, -p.size * 0.85);
            ctx.lineTo(p.size * 0.3, 0);
            ctx.lineTo(p.size * 0.75, p.size * 0.85);
            ctx.lineTo(-p.size * 0.75, p.size * 0.85);
            ctx.lineTo(-p.size * 0.3, 0);
            ctx.lineTo(-p.size * 0.75, -p.size * 0.85);
            ctx.closePath();
        } else if (shape === "ufo") {
            // НЛО: летающая тарелка
            ctx.ellipse(0, 0, p.size * 1.3, p.size * 0.42, 0, 0, Math.PI * 2);
        } else if (shape === "berkut") {
            // Бүркіт: широкий дельтаплан с «крыльями» беркута
            ctx.moveTo(0, -p.size * 1.1);
            ctx.lineTo(p.size * 0.35, -p.size * 0.3);
            ctx.lineTo(p.size * 1.35, p.size * 0.55);
            ctx.lineTo(p.size * 0.45, p.size * 0.5);
            ctx.lineTo(p.size * 0.25, p.size * 0.85);
            ctx.lineTo(-p.size * 0.25, p.size * 0.85);
            ctx.lineTo(-p.size * 0.45, p.size * 0.5);
            ctx.lineTo(-p.size * 1.35, p.size * 0.55);
            ctx.lineTo(-p.size * 0.35, -p.size * 0.3);
            ctx.closePath();
        } else if (shape === "tulpar") {
            // Тұлпар: стремительный корпус с откинутыми назад крыльями
            ctx.moveTo(0, -p.size * 1.2);
            ctx.lineTo(p.size * 0.3, -p.size * 0.2);
            ctx.lineTo(p.size * 1.1, p.size * 0.15);
            ctx.lineTo(p.size * 0.4, p.size * 0.4);
            ctx.lineTo(p.size * 0.3, p.size * 0.8);
            ctx.lineTo(0, p.size * 0.55);
            ctx.lineTo(-p.size * 0.3, p.size * 0.8);
            ctx.lineTo(-p.size * 0.4, p.size * 0.4);
            ctx.lineTo(-p.size * 1.1, p.size * 0.15);
            ctx.lineTo(-p.size * 0.3, -p.size * 0.2);
            ctx.closePath();
        } else if (shape === "sunkar") {
            // Сұңқар: игольчатый истребитель
            ctx.moveTo(0, -p.size * 1.35);
            ctx.lineTo(p.size * 0.28, p.size * 0.2);
            ctx.lineTo(p.size * 0.75, p.size * 0.8);
            ctx.lineTo(0, p.size * 0.5);
            ctx.lineTo(-p.size * 0.75, p.size * 0.8);
            ctx.lineTo(-p.size * 0.28, p.size * 0.2);
            ctx.closePath();
        } else if (shape === "baiterek") {
            // Байтерек: стройная «башня»
            roundedRect(-p.size * 0.32, -p.size * 0.55, p.size * 0.64, p.size * 1.5, p.size * 0.3);
        } else if (shape === "aral") {
            // Арал: научное судно с солнечными панелями
            roundedRect(-p.size * 0.4, -p.size * 0.9, p.size * 0.8, p.size * 1.7, p.size * 0.35);
        } else if (shape === "kvant") {
            // КВАНТ-1: угловатый стелс-прототип
            ctx.moveTo(0, -p.size * 1.15);
            ctx.lineTo(p.size * 0.55, -p.size * 0.5);
            ctx.lineTo(p.size * 1.15, p.size * 0.7);
            ctx.lineTo(p.size * 0.2, p.size * 0.45);
            ctx.lineTo(0, p.size * 0.75);
            ctx.lineTo(-p.size * 0.2, p.size * 0.45);
            ctx.lineTo(-p.size * 1.15, p.size * 0.7);
            ctx.lineTo(-p.size * 0.55, -p.size * 0.5);
            ctx.closePath();
        } else {
            ctx.moveTo(0, -p.size);
            ctx.lineTo(p.size * 0.8, p.size * 0.6);
            ctx.lineTo(0, p.size * 0.4);
            ctx.lineTo(-p.size * 0.8, p.size * 0.6);
            ctx.closePath();
        }
        ctx.fill();
        ctx.shadowBlur = 0;

        // Декоративные детали силуэта
        ctx.strokeStyle = st.accent;
        ctx.lineWidth = 1.5;
        if (shape === "nebula") {
            ctx.beginPath(); ctx.ellipse(0, 0, p.size * 1.35, p.size * 0.35, 0, 0, Math.PI * 2); ctx.stroke();
        } else if (shape === "lunar") {
            ctx.beginPath();
            ctx.moveTo(-p.size * .55, p.size * .55); ctx.lineTo(-p.size * .85, p.size * 1.05);
            ctx.moveTo(p.size * .55, p.size * .55); ctx.lineTo(p.size * .85, p.size * 1.05);
            ctx.stroke();
        } else if (shape === "explorer" || shape === "scout") {
            ctx.beginPath(); ctx.moveTo(-p.size * .9, p.size * .15); ctx.lineTo(-p.size * 1.25, p.size * .55);
            ctx.moveTo(p.size * .9, p.size * .15); ctx.lineTo(p.size * 1.25, p.size * .55); ctx.stroke();
        } else if (shape === "baiterek") {
            // крона Байтерека + золотой шар
            ctx.beginPath();
            ctx.moveTo(-p.size * .3, -p.size * .5); ctx.lineTo(-p.size * .6, -p.size * 1.05);
            ctx.moveTo(0, -p.size * .55); ctx.lineTo(0, -p.size * 1.2);
            ctx.moveTo(p.size * .3, -p.size * .5); ctx.lineTo(p.size * .6, -p.size * 1.05);
            ctx.stroke();
            ctx.fillStyle = st.accent;
            ctx.beginPath(); ctx.arc(0, -p.size * 1.25, p.size * .16, 0, Math.PI * 2); ctx.fill();
        } else if (shape === "aral") {
            // солнечные панели
            ctx.beginPath();
            ctx.rect(-p.size * 1.45, -p.size * .28, p.size * 1.0, p.size * .56);
            ctx.rect(p.size * .45, -p.size * .28, p.size * 1.0, p.size * .56);
            ctx.moveTo(-p.size * .95, -p.size * .28); ctx.lineTo(-p.size * .95, p.size * .28);
            ctx.moveTo(p.size * .95, -p.size * .28); ctx.lineTo(p.size * .95, p.size * .28);
            ctx.stroke();
        } else if (shape === "berkut") {
            // «перья» на крыльях
            ctx.beginPath();
            ctx.moveTo(-p.size * 1.0, p.size * .42); ctx.lineTo(-p.size * .75, p.size * .12);
            ctx.moveTo(p.size * 1.0, p.size * .42); ctx.lineTo(p.size * .75, p.size * .12);
            ctx.stroke();
        } else if (shape === "zheti") {
            // семь звёзд ковша
            ctx.fillStyle = st.accent;
            [[-.85,-.1],[-.6,-.35],[-.3,-.5],[0,-.52],[.3,-.5],[.6,-.35],[.85,-.1]].forEach(([dx, dy]) => {
                ctx.beginPath(); ctx.arc(p.size * dx, p.size * dy, 2.2, 0, Math.PI * 2); ctx.fill();
            });
        } else if (shape === "orion") {
            // пояс Ориона: три звезды
            ctx.fillStyle = st.accent;
            [-.32, 0, .32].forEach(dx => {
                ctx.beginPath(); ctx.arc(p.size * dx, 0, 2.4, 0, Math.PI * 2); ctx.fill();
            });
        } else if (shape === "temirkazyk" || shape === "sumbile") {
            // луч сияния
            ctx.beginPath();
            ctx.moveTo(0, -p.size * 1.0); ctx.lineTo(0, -p.size * 0.5);
            ctx.stroke();
        } else if (shape === "ufo") {
            // зелёные огни по ободу тарелки
            ctx.fillStyle = st.accent;
            [-.85, 0, .85].forEach(dx => {
                ctx.beginPath(); ctx.arc(p.size * dx, p.size * 0.12, 2.4, 0, Math.PI * 2); ctx.fill();
            });
        } else if (shape === "kvant") {
            // неоновые линии корпуса
            ctx.beginPath();
            ctx.moveTo(0, -p.size * .9); ctx.lineTo(0, p.size * .5);
            ctx.moveTo(-p.size * .5, -p.size * .35); ctx.lineTo(-p.size * .85, p.size * .45);
            ctx.moveTo(p.size * .5, -p.size * .35); ctx.lineTo(p.size * .85, p.size * .45);
            ctx.stroke();
        }

        // Кокпит
        ctx.fillStyle = st.cockpit;
        ctx.beginPath();
        if (shape === "lunar") {
            roundedRect(-p.size * .35, -p.size * .58, p.size * .7, p.size * .42, 3);
        } else if (shape === "comet") {
            ctx.arc(p.size * .22, -p.size * .15, 4, 0, Math.PI * 2);
        } else if (shape === "ufo") {
            ctx.arc(0, -p.size * 0.22, p.size * 0.45, Math.PI, Math.PI * 2); // ufo-dome-marker
            ctx.closePath();
        } else if (shape === "zheti") {
            roundedRect(-p.size * .22, -p.size * .38, p.size * .44, p.size * .4, 3);
        } else {
            ctx.arc(0, shape === "scout" ? -p.size * .18 : 0, 5, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
    
    },
};

var LS_SHIP = "p26_ship_style";
var DEFAULT_SHIP = "classic";

function chosenId(){
  try {
    var v = localStorage.getItem(LS_SHIP);
    if(v && ROCKET_STYLES.some(function(s){ return s.id === v; })) return v;
  } catch(e) {}
  return DEFAULT_SHIP;
}

function escText(s){
  return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; });
}

function renderHero(){
  var h = document.getElementById("heroShip");
  if(h) h.innerHTML = rocketSVG(getRocketStyle(chosenId()));
}

function renderPicker(){
  var grid = document.getElementById("shipGrid");
  if(!grid) return;
  var cur = chosenId();
  grid.innerHTML = ROCKET_STYLES.map(function(st){
    var on = st.id === cur;
    return '<button type="button" class="rocket-option' + (on ? ' selected' : '') + '" role="radio" aria-checked="' + (on ? 'true' : 'false') + '" data-id="' + st.id + '">' +
      rocketSVG(st) + '<div class="rocket-name">' + escText(localName(st.name)) + '</div></button>';
  }).join("");
  grid.querySelectorAll(".rocket-option").forEach(function(btn){
    btn.addEventListener("click", function(){ choose(btn.dataset.id); });
  });
}

function choose(id){
  if(!ROCKET_STYLES.some(function(s){ return s.id === id; })) return;
  try { localStorage.setItem(LS_SHIP, id); } catch(e) {}
  renderPicker();
  renderHero();
}

/* p: { x, y, size, shieldActive, shieldRadius }, moving — идёт ли корабль (пламя) */
function drawShip(ctx, p, moving, styleId){
  var st = getRocketStyle(styleId || chosenId());
  var self = { player: p, rocketStyle: st, keys: moving ? { w: true } : {} };
  var draw = ROCKET_SHAPES_9.has(st.shape) ? ShipDraw.drawPlayer9 : ShipDraw.drawPlayer8;
  draw.call(self, ctx);
}

window.PQShips = {
  STYLES: ROCKET_STYLES,
  chosenId: chosenId,
  choose: choose,
  getRocketStyle: getRocketStyle,
  rocketSVG: rocketSVG,
  drawShip: drawShip
};

function initShips(){ renderPicker(); renderHero(); }
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", initShips);
else initShips();

})();
