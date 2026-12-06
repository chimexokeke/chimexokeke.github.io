/* Chimex Game Design Workbook: app logic. Wording lives in content.js. */
(() => {
  "use strict";
  const WB = window.WB;
  const KEY = "cgdw.projects.v1";
  const APP = "chimex-game-design-workbook";
  const NAME = "Chimex Game Design Workbook";
  const CRIT = [["fun", "Fun"], ["fresh", "Fresh"], ["meaning", "Meaning"], ["feasible", "Feasible"], ["scope", "Scope fit"], ["portfolio", "Portfolio"]];

  const app = document.getElementById("app");
  const lib = document.getElementById("library");
  const libBody = document.getElementById("lib-body");
  const libSearch = document.getElementById("lib-search");
  const scrim = document.getElementById("scrim");
  const printRoot = document.getElementById("print-root");
  const importFile = document.getElementById("import-file");

  const Q = {};
  WB.stages.forEach(s => s.qs.forEach(q => { Q[q.id] = { q, s }; }));

  let projects = load();
  let cur = null, stage = null, gddMode = "full", roll = null, drawn = [], pendingFocus = null;

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const clone = o => JSON.parse(JSON.stringify(o));
  const slug = s => (s || "game").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "game";
  const fmtDate = t => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

  function load() {
    try { const p = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(p) ? p : []; } catch (e) { return []; }
  }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(projects)); return true; } catch (e) { return false; }
  }
  let saveT = null;
  function save() {
    if (cur) cur.updated = Date.now();
    setStatus("Saving…");
    clearTimeout(saveT);
    saveT = setTimeout(() => { saveT = null; setStatus(persist() ? "Saved" : "Not saved: browser storage is full or blocked"); }, 300);
  }
  function setStatus(t) { const el = document.getElementById("status"); if (el) el.textContent = t; }
  window.addEventListener("beforeunload", () => { if (saveT) { clearTimeout(saveT); persist(); } });

  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = Object.assign(document.createElement("a"), { href: url, download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function newProject(name, answers) {
    const p = { id: uid(), name: name || "Untitled game", created: Date.now(), updated: Date.now(), answers: answers ? clone(answers) : {} };
    projects.unshift(p); persist(); return p;
  }

  /* ---------- answers ---------- */
  function answered(v) {
    if (v == null) return false;
    if (typeof v === "number") return true;
    if (typeof v === "string") return v.trim() !== "";
    if (Array.isArray(v)) return v.some(x => String(x).trim());
    if (typeof v === "object") return !!((v.picks && v.picks.length) || (v.note && v.note.trim()));
    return false;
  }
  const listOf = v => Array.isArray(v) ? v.map(x => String(x).trim()).filter(Boolean) : [];
  function stageCount(s, a) { return [s.qs.filter(q => answered(a[q.id])).length, s.qs.length]; }
  function stageDone(s, a) { const [n, t] = stageCount(s, a); return t > 0 && n / t >= 0.5 && s.qs.every(q => !q.must || answered(a[q.id])); }
  function progress(p) {
    let n = 0, t = 0;
    WB.stages.forEach(s => { const [a, b] = stageCount(s, p.answers); n += a; t += b; });
    return t ? Math.round(100 * n / t) : 0;
  }

  /* ---------- routing ---------- */
  function route() {
    const m = location.hash.match(/^#\/p\/([^/]+)(?:\/([^/?]+))?/);
    if (m) {
      const p = projects.find(x => x.id === m[1]);
      if (p) { cur = p; stage = WB.stages.find(s => s.id === m[2]) || WB.stages[0]; renderWork(); return; }
    }
    cur = null; stage = null; renderHome();
  }
  window.addEventListener("hashchange", route);
  const go = (pid, sid) => { location.hash = "#/p/" + pid + "/" + (sid || "setup"); };

  /* ---------- home ---------- */
  function renderHome() {
    document.title = NAME + " · Samuel Chimezie Okeke";
    const flow = WB.phases.map((ph, i) =>
      `<li class="ph">${esc(ph)}</li>` + WB.stages.filter(s => s.phase === i).map(s => `<li>${esc(s.title)}</li>`).join('<li class="arrow">→</li>')
    ).join("");
    const list = projects.length
      ? `<div class="plist">${projects.map(p => {
          const pr = progress(p);
          return `<div class="pcard2"><h3>${esc(p.name)}</h3><p class="muted">${pr}% answered · edited ${fmtDate(p.updated)}</p>
            <div class="bar"><i style="width:${pr}%"></i></div>
            <div class="acts"><a class="btn solid sm" href="#/p/${p.id}/${p.last || "setup"}">Open</a>
            <button class="btn ghost sm" data-act="dup" data-id="${p.id}">Duplicate</button>
            <button class="btn ghost sm" data-act="backup" data-id="${p.id}">Backup</button>
            <button class="btn ghost sm danger" data-act="del" data-id="${p.id}">Delete</button></div></div>`;
        }).join("")}</div>`
      : `<div class="empty">No games yet. Start a new one, or open the example to see a filled-in workbook.</div>`;

    app.innerHTML = `
    <header class="wb-hero"><div class="wrap">
      <div class="eyebrow">Game design tool · free to use</div>
      <h1>${NAME}</h1>
      <p class="lead">From a spark of an idea to a finished game design document. Design thinking helps you find an idea worth making, then the workbook walks you through concept, core loop, player experience, world, scope and playtesting, one question at a time. Your GDD builds itself as you go.</p>
      <div class="row" style="margin-top:22px">
        <button class="btn solid" data-act="new">Start a new game</button>
        <button class="btn" data-act="example">Open the example</button>
        <button class="btn ghost" data-act="import">Import a backup</button>
      </div>
      <ul class="flow">${flow}</ul>
      <p class="flow-note">Then loop: playtest, learn, and go back to any stage.</p>
    </div></header>
    <main>
      <section class="home-sec"><div class="wrap">
        <h2>Your games</h2>
        <p class="muted">Saved in this browser on this device. Use <b>Backup</b> to keep a copy or move a game to another device.</p>
        ${list}
      </div></section>
      <section class="home-sec"><div class="wrap">
        <h2>How to use it</h2>
        <div class="how">
          <div><b>1 · Find the idea</b><p>Write about your own life and culture, generate lots of ideas, score them, and pick one.</p></div>
          <div><b>2 · Shape the game</b><p>Concept, verbs and core loop, rules, MDA, pillars, challenge, feedback, world, art and audio.</p></div>
          <div><b>3 · Make it real</b><p>Cut to an MVP with MoSCoW, plan a cheap prototype, and playtest with real people.</p></div>
          <div><b>4 · Export and loop</b><p>Download your GDD as PDF or Markdown. Reminders show gaps but never stop you.</p></div>
        </div>
        <p class="muted" style="margin-top:18px">Stuck on a term? Open the <a href="#" data-act="library">reference library</a> any time.</p>
      </div></section>
    </main>
    <footer class="footer"><div class="wrap row" style="justify-content:space-between"><span>${NAME} · by Samuel Chimezie Okeke</span><a href="../">Portfolio →</a></div></footer>`;
  }

  /* ---------- workspace ---------- */
  function renderWork() {
    if (cur.last !== stage.id) { cur.last = stage.id; persist(); }
    document.title = cur.name + " · " + NAME;
    app.innerHTML = `<div class="ws">
      <div class="topbar">
        <input class="pname" id="pname" value="${esc(cur.name)}" aria-label="Game title">
        <span class="status" id="status">Saved</span>
        <button class="btn ghost sm" data-act="library">Library</button>
        <a class="btn ghost sm" href="#/">All games</a>
      </div>
      <nav class="stepper" id="stepper" aria-label="Stages">${stepperHTML()}</nav>
      <main id="stage">${stageHTML()}</main>
    </div>`;
    window.scrollTo(0, 0);
    const st = document.getElementById("stepper"), on = st.querySelector("a.on");
    if (on && getComputedStyle(st).overflowX === "auto" && st.scrollWidth > st.clientWidth) st.scrollLeft = on.offsetLeft - 24;
    if (pendingFocus) {
      const el = document.getElementById("q-" + pendingFocus);
      pendingFocus = null;
      if (el) {
        el.scrollIntoView({ block: "center" });
        el.classList.add("flash");
        setTimeout(() => el.classList.remove("flash"), 1800);
        const inp = el.querySelector("input, textarea, select");
        if (inp) inp.focus({ preventScroll: true });
      }
    }
  }

  function stepperHTML() {
    const a = cur.answers;
    return WB.phases.map((ph, i) => `<div class="ph">${esc(ph)}</div>` + WB.stages.filter(s => s.phase === i).map(s => {
      const [n, t] = stageCount(s, a);
      return `<a href="#/p/${cur.id}/${s.id}" data-s="${s.id}" class="${s === stage ? "on" : ""} ${stageDone(s, a) ? "done" : ""}"${s === stage ? ' aria-current="step"' : ""}>
        <span class="n">${s.num}</span><span class="t">${esc(s.title)}</span>${t ? `<span class="c">${n}/${t}</span>` : ""}</a>`;
    }).join("")).join("");
  }
  function refreshStepper() {
    const a = cur.answers;
    document.querySelectorAll("#stepper a[data-s]").forEach(el => {
      const s = WB.stages.find(x => x.id === el.dataset.s);
      el.classList.toggle("done", stageDone(s, a));
      const c = el.querySelector(".c");
      if (c) { const [n, t] = stageCount(s, a); c.textContent = n + "/" + t; }
    });
  }

  function stageHTML() {
    const i = WB.stages.indexOf(stage), prev = WB.stages[i - 1], next = WB.stages[i + 1];
    return `<div class="stage-head">
        <div class="eyebrow">${esc(WB.phases[stage.phase])} · Stage ${stage.num}</div>
        <h2>${esc(stage.title)}${stage.sub ? ` <span class="sub">· ${esc(stage.sub)}</span>` : ""}</h2>
        <p>${esc(stage.intro)}</p>
      </div>
      ${stage.tool ? `<div id="tool">${toolHTML()}</div>` : ""}
      ${stage.qs.map(cardHTML).join("")}
      <div class="stage-nav">
        ${prev ? `<a class="btn ghost" href="#/p/${cur.id}/${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}
        ${next ? `<a class="btn solid" href="#/p/${cur.id}/${next.id}">${esc(next.title)} →</a>` : ""}
      </div>`;
  }

  function cardHTML(q) {
    const labelled = q.type === "text" || q.type === "long" || q.type === "pickidea";
    const tag = labelled ? `label for="in-${q.id}"` : "div";
    const r = q.type === "chips" ? WB.refs[q.ref] : null;
    return `<div class="qcard" id="q-${q.id}">
      <${tag} class="ql">${esc(q.q)}${q.must ? '<span class="must" title="Key question: shows as a reminder in your GDD while empty">key</span>' : ""}</${labelled ? "label" : "div"}>
      ${q.why ? `<p class="why">${esc(q.why)}</p>` : ""}
      ${q.ex ? `<p class="ex">${esc(q.ex)}</p>` : ""}
      ${r ? `<p class="why"><button class="q-lib" data-act="lib-ref" data-ref="${q.ref}">What do these mean? Open “${esc(r.title)}”</button></p>` : ""}
      <div class="f" id="f-${q.id}">${fieldHTML(q)}</div>
    </div>`;
  }

  function fieldHTML(q) {
    const v = cur.answers[q.id];
    const ph = esc(q.placeholder || "");
    switch (q.type) {
      case "text":
        return `<input type="text" id="in-${q.id}" data-q="${q.id}" value="${esc(v || "")}" placeholder="${ph}">`;
      case "long":
        return `<textarea id="in-${q.id}" data-q="${q.id}" rows="3" placeholder="${ph}">${esc(v || "")}</textarea>`;
      case "list": {
        const items = Array.isArray(v) && v.length ? v : [""];
        return items.map((x, i) => `<div class="li"><span class="dot">${i + 1}</span>
          <input type="text" data-q="${q.id}" data-i="${i}" value="${esc(x)}" aria-label="${esc(q.label)} ${i + 1}">
          <button class="icon-btn" data-act="rm" data-q="${q.id}" data-i="${i}" aria-label="Remove item ${i + 1}">✕</button></div>`).join("")
          + `<button class="add" data-act="add" data-q="${q.id}">+ Add</button>`;
      }
      case "chips": {
        const r = WB.refs[q.ref];
        const picks = (v && v.picks) || [];
        return `<div class="chipset">${r.items.map(([n]) => `<button class="chip" data-act="chip" data-q="${q.id}" data-v="${esc(n)}" aria-pressed="${picks.includes(n)}">${esc(n)}</button>`).join("")}</div>`
          + (picks.length ? `<ul class="picked">${picks.map(n => { const it = r.items.find(x => x[0] === n); return `<li><b>${esc(n)}</b>${it && it[1] ? " – " + esc(it[1]) : ""}</li>`; }).join("")}</ul>` : "")
          + `<textarea class="note" data-q="${q.id}" data-k="note" rows="2" placeholder="Notes: how does this apply to your game?" aria-label="${esc(q.label)} notes">${esc((v && v.note) || "")}</textarea>`;
      }
      case "scale":
        return `<div class="scale" role="group" aria-label="${esc(q.label)}">${[0, 1, 2, 3, 4, 5].map(n => `<button class="chip" data-act="scale" data-q="${q.id}" data-v="${n}" aria-pressed="${v === n}">${n}</button>`).join("")}</div>`;
      case "select":
        return `<div class="chipset">${q.options.map(o => `<button class="chip" data-act="sel" data-q="${q.id}" data-v="${esc(o)}" aria-pressed="${v === o}">${esc(o)}</button>`).join("")}</div>`;
      case "pickidea": {
        const ideas = listOf(cur.answers.ideas);
        if (!ideas.length) return `<p class="why">Add ideas in <a href="#/p/${cur.id}/ideate">Ideate</a> first, or type your idea here:</p><input type="text" id="in-${q.id}" data-q="${q.id}" value="${esc(v || "")}">`;
        return `<select id="in-${q.id}" data-q="${q.id}"><option value="">Choose an idea…</option>${ideas.map(x => `<option${x === v ? " selected" : ""}>${esc(x)}</option>`).join("")}${v && !ideas.includes(v) ? `<option selected>${esc(v)}</option>` : ""}</select>`;
      }
    }
    return "";
  }
  function rerender(id, focusIdx) {
    const el = document.getElementById("f-" + id);
    if (!el) return;
    el.innerHTML = fieldHTML(Q[id].q);
    if (focusIdx != null) { const inp = el.querySelector(`input[data-i="${focusIdx}"]`); if (inp) inp.focus(); }
  }

  /* ---------- tools ---------- */
  function toolHTML() {
    if (stage.tool === "combiner") return combinerHTML();
    if (stage.tool === "scoring") return scoringHTML();
    if (stage.tool === "gdd") return gddHTML();
    return "";
  }
  function rerenderTool() { const t = document.getElementById("tool"); if (t) t.innerHTML = toolHTML(); }

  const SLOTS = [["verbs", "Verb"], ["themes", "Theme"], ["settings", "Setting"], ["twists", "Twist"]];
  function rollAll() { roll = {}; SLOTS.forEach(([k]) => { roll[k] = pick(WB.combiner[k]); }); }
  function combinerHTML() {
    if (!roll) rollAll();
    return `<div class="tool">
      <h3>Idea generator</h3>
      <p>Tap any box to re-roll it. When a combination sparks something, add it to your list, then rewrite it as a real idea.</p>
      <div class="slots">${SLOTS.map(([k, l]) => `<button class="slot" data-act="reroll" data-k="${k}"><small>${l}</small><span>${esc(roll[k])}</span></button>`).join("")}</div>
      <div class="row"><button class="btn solid sm" data-act="roll">Roll all</button><button class="btn sm" data-act="addidea">+ Add to my ideas</button></div>
      <div class="card-draw">
        <h3>Constraint cards</h3>
        <p class="muted" style="font-size:15px">Draw a card and force one of your ideas to fit it. Limits make ideas more original.</p>
        <button class="btn sm" data-act="draw">Draw a card</button>
        <div>${drawn.map(c => `<span class="constraint">${esc(c)}</span>`).join("")}</div>
      </div>
    </div>`;
  }

  function scoreOf(sc, x) { return CRIT.reduce((s, [k]) => s + ((sc[x] || {})[k] || 0), 0); }
  function scoringHTML() {
    const ideas = listOf(cur.answers.ideas);
    if (!ideas.length) return `<div class="tool"><h3>Score your ideas</h3><p>Your idea list is empty. Go back to <a href="#/p/${cur.id}/ideate">Ideate</a> and write some ideas first.</p></div>`;
    const sc = cur.answers.scores || {};
    const ranked = ideas.filter(x => scoreOf(sc, x) > 0).sort((a, b) => scoreOf(sc, b) - scoreOf(sc, a));
    return `<div class="tool">
      <h3>Score your ideas</h3>
      <p>Rate each idea from 1 to 5. Be honest about <b>feasible</b> and <b>scope fit</b>: a small idea you can finish beats a big one you can't. <b>Meaning</b> = how much you personally care.</p>
      <div class="scroll-x"><table class="score">
        <thead><tr><th>Idea</th>${CRIT.map(([, l]) => `<th>${l}</th>`).join("")}<th>Total</th></tr></thead>
        <tbody>${ideas.map(x => `<tr class="${ranked[0] === x ? "top" : ""}"><td class="idea">${esc(x)}</td>${CRIT.map(([k, l]) => {
          const val = (sc[x] || {})[k] || "";
          return `<td><select data-idea="${esc(x)}" data-c="${k}" aria-label="${esc(l)}">${["", 1, 2, 3, 4, 5].map(n => `<option value="${n}"${String(val) === String(n) ? " selected" : ""}>${n || "–"}</option>`).join("")}</select></td>`;
        }).join("")}<td class="tot">${scoreOf(sc, x) || ""}</td></tr>`).join("")}</tbody>
      </table></div>
      ${ranked.length ? `<p style="margin:14px 0 0"><b>Ranking:</b> ${ranked.slice(0, 3).map((x, i) => `${i + 1}. ${esc(x)} (${scoreOf(sc, x)})`).join(" · ")}</p>` : ""}
    </div>`;
  }

  /* ---------- GDD ---------- */
  function valueOf(id) {
    const q = Q[id].q, v = cur.answers[id];
    if (!answered(v)) return null;
    switch (q.type) {
      case "list": return listOf(v);
      case "chips": {
        const out = [];
        if (v.picks && v.picks.length) out.push(v.picks.join(", "));
        if (v.note && v.note.trim()) out.push(v.note.trim());
        return out.join("\n");
      }
      case "scale": return v + " / 5";
      default: return String(v).trim();
    }
  }
  const rowsFor = ids => ids.map(id => [Q[id].q.label, valueOf(id)]).filter(([, v]) => v && (!Array.isArray(v) || v.length));
  const idsOf = sid => WB.stages.find(s => s.id === sid).qs.map(q => q.id);

  function sections(mode) {
    const S = [], a = cur.answers;
    if (mode === "one") {
      S.push({ t: "At a glance", rows: rowsFor(["highconcept", "genre", "platform", "playtime", "player", "controls"]) });
      S.push({ t: "Vision", rows: rowsFor(["pov", "experience", "tone", "pillars"]) });
      S.push({ t: "Gameplay", rows: rowsFor(["verbs", "loop30", "goal", "failstate"]) });
      S.push({ t: "World & presentation", rows: rowsFor(["setting", "art", "audio"]) });
      S.push({ t: "Scope", rows: rowsFor(["mvp"]) });
    } else {
      S.push({ t: "Overview", rows: rowsFor(["highconcept", "genre", "platform", "playtime", "player", "motivation", "controls", "team", "deadline", "engine", "maker_why"]) });
      S.push({ t: "Vision", rows: rowsFor(["chosen", "pov", "why_this", "experience", "tone", "message", "refs", "risky"]) });
      S.push({ t: "Core design", rows: rowsFor(idsOf("core")) });
      const exp = rowsFor(idsOf("experience").filter(id => !id.startsWith("ssc_")));
      const ssc = ["ssc_skill", "ssc_strategy", "ssc_chance"];
      if (ssc.some(id => answered(a[id]))) exp.splice(1, 0, ["Skill · strategy · chance", ssc.map(id => answered(a[id]) ? a[id] : "–").join(" · ") + "  (each out of 5)"]);
      S.push({ t: "Player experience", rows: exp });
      S.push({ t: "World & presentation", rows: rowsFor(idsOf("world")) });
      S.push({ t: "Scope", rows: rowsFor(idsOf("scope")) });
      S.push({ t: "Prototype & playtest", rows: rowsFor(idsOf("test")) });
      const app = rowsFor(idsOf("spark"));
      const sc = a.scores || {};
      const ideas = listOf(a.ideas);
      if (ideas.length) app.push(["All ideas", ideas.map(x => scoreOf(sc, x) ? `${x} (score ${scoreOf(sc, x)})` : x)]);
      app.push(...rowsFor(["push"]));
      S.push({ t: "Appendix: where the idea came from", rows: app });
    }
    return S.filter(s => s.rows.length);
  }

  function valHTML(v) {
    if (Array.isArray(v)) return `<ul>${v.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    return String(v).split(/\n+/).map(p => `<p>${esc(p)}</p>`).join("");
  }
  function docHTML(mode) {
    const S = sections(mode), log = cur.answers.logline;
    return `<article class="doc">
      <div class="d-eyebrow">${mode === "one" ? "One-page design" : "Game design document"}</div>
      <h1>${esc(cur.name)}</h1>
      ${answered(log) ? `<p class="d-log">${esc(log)}</p>` : ""}
      <p class="d-meta">${fmtDate(Date.now())} · Made with the ${NAME}</p>
      ${S.length ? S.map((s, i) => `<h2>${mode === "one" ? "" : (i + 1) + ". "}${esc(s.t)}</h2>${mode === "one" ? '<div class="grid2">' : ""}${s.rows.map(([l, v]) => `<div><h3>${esc(l)}</h3>${valHTML(v)}</div>`).join("")}${mode === "one" ? "</div>" : ""}`).join("")
        : `<p class="muted">Nothing here yet. Answer some questions and your document will appear.</p>`}
    </article>`;
  }
  function docMD(mode) {
    const S = sections(mode), log = cur.answers.logline;
    let md = `# ${cur.name}\n\n`;
    if (answered(log)) md += `> ${String(log).trim()}\n\n`;
    md += `_${mode === "one" ? "One-page design" : "Game design document"} · ${fmtDate(Date.now())} · Made with the ${NAME}_\n\n`;
    S.forEach((s, i) => {
      md += `## ${mode === "one" ? "" : (i + 1) + ". "}${s.t}\n\n`;
      s.rows.forEach(([l, v]) => { md += `**${l}**\n\n` + (Array.isArray(v) ? v.map(x => "- " + x).join("\n") : v) + "\n\n"; });
    });
    return md;
  }

  function gaps() {
    const a = cur.answers, out = [];
    WB.stages.forEach(s => s.qs.forEach(q => { if (q.must && !answered(a[q.id])) out.push({ s: s.id, q: q.id, m: `${s.title}: ${q.label}` }); }));
    const mech = listOf(a.mechanics), pil = listOf(a.pillars), ideas = listOf(a.ideas), must = listOf(a.must);
    if (mech.length && !listOf(a.mech_pillar).length) out.push({ s: "core", q: "mech_pillar", m: "Core design: tie each mechanic to a pillar (anything that serves no pillar goes on the cut list)" });
    if (pil.length > 3) out.push({ s: "core", q: "pillars", m: `Core design: you have ${pil.length} pillars; three or fewer keeps the game focused` });
    if (ideas.length && ideas.length < 5) out.push({ s: "ideate", q: "ideas", m: `Ideate: only ${ideas.length} idea${ideas.length > 1 ? "s" : ""}; try the generator for a few more before committing` });
    if (must.length > 8) out.push({ s: "scope", q: "must", m: `Scope: your MUST list has ${must.length} items; is that really the minimum?` });
    if (a.greybox === "No") out.push({ s: "scope", q: "greybox", m: "Scope: you said the MVP isn't fun as grey boxes; rework the core loop before making art" });
    if (!listOf(a.findings).length) out.push({ s: "test", q: "findings", m: "Prototype & playtest: no findings yet; test with real players, then loop back" });
    return out;
  }

  function gddHTML() {
    const g = gaps();
    return `<div class="gdd-bar">
        <div class="seg" role="group" aria-label="Document length">
          <button data-act="gddmode" data-v="full" class="${gddMode === "full" ? "on" : ""}">Full GDD</button>
          <button data-act="gddmode" data-v="one" class="${gddMode === "one" ? "on" : ""}">One page</button>
        </div>
        <button class="btn solid sm" data-act="print">Print / save as PDF</button>
        <button class="btn sm" data-act="md">Download Markdown</button>
        <button class="btn ghost sm" data-act="backup" data-id="${cur.id}">Backup (.json)</button>
      </div>
      ${g.length
        ? `<div class="reminders"><h3>${g.length} reminder${g.length > 1 ? "s" : ""}</h3><p>Only reminders: you can keep going and export any time. Tap one to jump to it.</p><ul>${g.map(x => `<li><a href="#" data-act="goto" data-s="${x.s}" data-q="${x.q}">${esc(x.m)}</a></li>`).join("")}</ul></div>`
        : `<div class="allgood">All key questions answered. Great work. Now go playtest it!</div>`}
      ${docHTML(gddMode)}`;
  }

  function fillPrint() {
    printRoot.innerHTML = `<div class="wm">${NAME}</div><div class="pfoot">${esc(cur.name)} · ${NAME} · chimexokeke.github.io/workbook</div>${docHTML(gddMode)}`;
    document.body.classList.add("pgdd");
  }
  window.addEventListener("beforeprint", () => { if (cur) fillPrint(); });
  window.addEventListener("afterprint", () => document.body.classList.remove("pgdd"));

  function backup(p) {
    download(`${slug(p.name)}-workbook-backup.json`, JSON.stringify({ app: APP, version: 1, exported: new Date().toISOString(), projects: [p] }, null, 2), "application/json");
  }
  importFile.addEventListener("change", () => {
    const f = importFile.files[0];
    if (!f) return;
    f.text().then(txt => {
      let data;
      try { data = JSON.parse(txt); } catch (e) { alert("That file isn't a workbook backup (it isn't valid JSON)."); return; }
      const list = Array.isArray(data.projects) ? data.projects : (data && data.answers ? [data] : null);
      if (!list) { alert("That file isn't a workbook backup."); return; }
      let n = 0;
      list.forEach(p => {
        if (!p || typeof p.answers !== "object") return;
        const copy = { id: p.id || uid(), name: p.name || "Imported game", created: p.created || Date.now(), updated: Date.now(), answers: p.answers, last: p.last };
        if (projects.some(x => x.id === copy.id)) { copy.id = uid(); copy.name += " (imported)"; }
        projects.unshift(copy); n++;
      });
      persist(); importFile.value = "";
      alert(n ? `Imported ${n} game${n > 1 ? "s" : ""}.` : "No games found in that file.");
      route();
    });
  });

  /* ---------- library ---------- */
  function libHTML(filter) {
    const f = (filter || "").toLowerCase().trim();
    const groups = {};
    Object.entries(WB.refs).forEach(([k, r]) => {
      const text = (r.title + " " + (r.desc || "") + " " + r.items.map(i => i.join(" ")).join(" ")).toLowerCase();
      if (!f || text.includes(f)) (groups[r.group] = groups[r.group] || []).push([k, r]);
    });
    const html = Object.entries(groups).map(([g, list]) => `<div class="lg">${esc(g)}</div>` + list.map(([k, r]) =>
      `<details id="ref-${k}"${f ? " open" : ""}><summary>${esc(r.title)}</summary><div class="lb">${r.desc ? `<p>${esc(r.desc)}</p>` : ""}<dl>${r.items.map(([n, d]) => `<dt>${esc(n)}</dt>${d ? `<dd>${esc(d)}</dd>` : ""}`).join("")}</dl></div></details>`
    ).join("")).join("");
    return html || `<p class="muted">Nothing matches “${esc(filter)}”.</p>`;
  }
  function openLib(ref) {
    lib.classList.add("open"); lib.setAttribute("aria-hidden", "false"); scrim.classList.add("on");
    libSearch.value = ""; libBody.innerHTML = libHTML();
    if (ref) { const d = document.getElementById("ref-" + ref); if (d) { d.open = true; d.scrollIntoView({ block: "start" }); } }
  }
  function closeLib() { lib.classList.remove("open"); lib.setAttribute("aria-hidden", "true"); scrim.classList.remove("on"); }
  libSearch.addEventListener("input", () => { libBody.innerHTML = libHTML(libSearch.value); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && lib.classList.contains("open")) closeLib(); });

  /* ---------- events ---------- */
  app.addEventListener("input", e => {
    const t = e.target;
    if (t.id === "pname") { cur.name = t.value.trim() || "Untitled game"; document.title = cur.name + " · " + NAME; save(); return; }
    const id = t.dataset.q;
    if (!id || !cur) return;
    const a = cur.answers;
    if (t.dataset.i != null) { const arr = Array.isArray(a[id]) && a[id].length ? a[id] : [""]; arr[+t.dataset.i] = t.value; a[id] = arr; }
    else if (t.dataset.k === "note") { const v = a[id] && typeof a[id] === "object" && !Array.isArray(a[id]) ? a[id] : { picks: [] }; v.note = t.value; a[id] = v; }
    else a[id] = t.value;
    save(); refreshStepper();
  });

  app.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.c && cur) {
      const sc = cur.answers.scores = cur.answers.scores || {};
      const x = t.dataset.idea;
      sc[x] = sc[x] || {};
      sc[x][t.dataset.c] = t.value ? +t.value : 0;
      save(); rerenderTool();
    }
  });

  app.addEventListener("keydown", e => {
    const t = e.target;
    if (e.key === "Enter" && t.tagName === "INPUT" && t.dataset.i != null && t.dataset.q) {
      e.preventDefault();
      const id = t.dataset.q, i = +t.dataset.i;
      const arr = Array.isArray(cur.answers[id]) && cur.answers[id].length ? cur.answers[id] : [""];
      arr.splice(i + 1, 0, "");
      cur.answers[id] = arr;
      rerender(id, i + 1); save();
    }
  });

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const act = b.dataset.act, id = b.dataset.q, a = cur && cur.answers;
    const byId = () => projects.find(x => x.id === b.dataset.id);
    switch (act) {
      case "library": e.preventDefault(); openLib(); break;
      case "library-close": closeLib(); break;
      case "lib-ref": openLib(b.dataset.ref); break;

      case "new": {
        const name = prompt("Working title for your game? (you can change it later)", "Untitled game");
        if (name === null) break;
        go(newProject(name.trim() || "Untitled game").id);
        break;
      }
      case "example": go(newProject(WB.example.name, WB.example.answers).id); break;
      case "import": importFile.click(); break;
      case "dup": { const p = byId(); if (p) { newProject(p.name + " (copy)", p.answers); renderHome(); } break; }
      case "backup": { const p = byId(); if (p) backup(p); break; }
      case "del": {
        const p = byId();
        if (p && confirm(`Delete “${p.name}” from this browser?\n\nThis can't be undone. Use Backup first if you might want it later.`)) {
          projects = projects.filter(x => x !== p); persist(); renderHome();
        }
        break;
      }

      case "add": {
        const arr = Array.isArray(a[id]) && a[id].length ? a[id] : [""];
        arr.push(""); a[id] = arr; rerender(id, arr.length - 1); save(); break;
      }
      case "rm": {
        const arr = Array.isArray(a[id]) ? a[id] : [];
        arr.splice(+b.dataset.i, 1); a[id] = arr; rerender(id); save(); refreshStepper(); break;
      }
      case "chip": {
        const v = a[id] && typeof a[id] === "object" && !Array.isArray(a[id]) ? a[id] : { picks: [], note: "" };
        v.picks = v.picks || [];
        const k = v.picks.indexOf(b.dataset.v);
        if (k < 0) v.picks.push(b.dataset.v); else v.picks.splice(k, 1);
        a[id] = v; rerender(id); save(); refreshStepper(); break;
      }
      case "scale": { const n = +b.dataset.v; a[id] = a[id] === n ? null : n; rerender(id); save(); refreshStepper(); break; }
      case "sel": { a[id] = a[id] === b.dataset.v ? "" : b.dataset.v; rerender(id); save(); refreshStepper(); break; }

      case "roll": rollAll(); rerenderTool(); break;
      case "reroll": roll[b.dataset.k] = pick(WB.combiner[b.dataset.k]); rerenderTool(); break;
      case "addidea": {
        const idea = `A game where you ${roll.verbs} in ${roll.settings}, about ${roll.themes.toLowerCase()}, ${roll.twists}`;
        const arr = listOf(a.ideas); arr.push(idea); a.ideas = arr;
        rerender("ideas"); save(); refreshStepper(); break;
      }
      case "draw": {
        let c; do { c = pick(WB.constraints); } while (drawn[0] === c && WB.constraints.length > 1);
        drawn.unshift(c); drawn = drawn.slice(0, 3); rerenderTool(); break;
      }

      case "gddmode": gddMode = b.dataset.v; rerenderTool(); break;
      case "print": fillPrint(); window.print(); break;
      case "md": download(`${slug(cur.name)}-${gddMode === "one" ? "one-page" : "gdd"}.md`, docMD(gddMode), "text/markdown"); break;
      case "goto": e.preventDefault(); pendingFocus = id; go(cur.id, b.dataset.s); break;
    }
  });

  route();
})();
