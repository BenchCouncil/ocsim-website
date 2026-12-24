/* OCSim Website Interactive Causal Graph, Demo Video Auto-Detection & Copy Buttons */

(() => {
  /* 1. Auto-detect assets/demo.mp4 when added in the future */
  const videoEl = document.getElementById('demo-video');
  const placeholderEl = document.getElementById('video-placeholder');
  if (videoEl && placeholderEl) {
    fetch('assets/demo.mp4', { method: 'HEAD' })
      .then((res) => {
        if (res.ok) {
          placeholderEl.hidden = true;
          videoEl.hidden = false;
        }
      })
      .catch(() => {
        /* Keep clean coming-soon stage when demo.mp4 is not yet present or opened via file:// */
      });
  }

  /* 2. Copy-to-clipboard buttons */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      const el = document.getElementById(targetId);
      if (!el) return;
      const text = el.innerText.trim();
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  });

  /* 3. Interactive L0-L3 Hierarchical Object-Causal Graph (Separated Bidirectional Arrows) */
  const state = { cpu: false, cache: false, bpu: false, fetch: false, backend: false, l2: false };
  const CAPTIONS = {
    l1: 'L1 Overview: Coarse causal topology across Workload, O3CPU, Cache Hierarchy, DRAM, and System Metric (wCPI).',
    l2: 'L2 Microarchitecture: O3CPU expands into BPU (EO), Fetch/Decode, and O3 Backend; Cache Hierarchy expands into L1I, L1D, L2, and L3.',
    cpu: 'Full O3 Pipeline: Drill-down into Cond Pred / BTB / RAS, Fetch / Decode, and 5-stage Backend (Rename, Dispatch/Issue, Execute/WB, LSQ, ROB/Commit).',
    all: 'L3 Complete View: Full microarchitectural causal graph including L2 Array, L2 Prefetcher (bidirectional), and L2 Replacement.',
  };

  function anchorPts(a, b) {
    const sx = a.x + a.w / 2, sy = a.y + a.h / 2;
    const dx = b.x + b.w / 2, dy = b.y + b.h / 2;
    const vx = dx - sx, vy = dy - sy;
    const edgePt = (box, ux, uy) => {
      const cx = box.x + box.w / 2, cy = box.y + box.h / 2;
      const t = Math.min(ux ? (box.w / 2) / Math.abs(ux) : 1e9, uy ? (box.h / 2) / Math.abs(uy) : 1e9);
      return [cx + ux * t, cy + uy * t];
    };
    return [...edgePt(a, vx, vy), ...edgePt(b, -vx, -vy)];
  }

  function uniPath(x1, y1, x2, y2, bend, sep) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const sx1 = x1 + nx * sep, sy1 = y1 + ny * sep;
    const sx2 = x2 + nx * sep, sy2 = y2 + ny * sep;
    const cx = (sx1 + sx2) / 2 + nx * bend, cy = (sy1 + sy2) / 2 + ny * bend;
    return `M ${sx1.toFixed(1)} ${sy1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${sx2.toFixed(1)} ${sy2.toFixed(1)}`;
  }

  function renderGraph() {
    const stage = document.getElementById('causal-stage');
    if (!stage) return;

    const nodes = {
      workload: { x: 22, y: 196, w: 132, h: 64, t: 'Workload', s: 'L0 · Input', f: '#F8FAFC', st: '#475569' },
      system:   { x: 1096, y: 190, w: 196, h: 74, t: 'System wCPI', s: 'AO · Evaluation Metric', f: '#ECFDF5', st: '#059669', pill: true },
      mem:      { x: 1106, y: 520, w: 182, h: 64, t: 'DRAM / Mem', s: 'L1 · Main Memory', f: '#F8FAFC', st: '#475569' },
    };
    const groups = [];

    if (!state.cpu) {
      nodes.cpu = { x: 460, y: 170, w: 280, h: 112, t: 'O3CPU', s: 'L1 · Out-of-Order Core', f: '#EFF6FF', st: '#1D4ED8', toggle: 'cpu', lbl: '▸ L2' };
    } else {
      groups.push({ x: 184, y: 20, w: 882, h: 354, t: 'O3CPU  ·  L1', toggle: 'cpu', f: '#F8FAFC', st: '#94A3B8', bar: '#E2E8F0', tc: '#1E293B' });
      if (!state.bpu) {
        nodes.bpu = { x: 204, y: 68, w: 182, h: 68, t: 'BPU (EO)', s: 'L2 · Branch Predictor', f: '#FEF3C7', st: '#D97706', toggle: 'bpu', lbl: '▸ L3' };
      } else {
        groups.push({ x: 198, y: 46, w: 172, h: 184, t: 'BPU · L2', toggle: 'bpu', f: '#FFFBEB', st: '#D97706', bar: '#FEF3C7', tc: '#92400E' });
        nodes.bpu_cond = { x: 210, y: 74,  w: 148, h: 42, t: 'Cond Pred', s: 'L3 · EO', f: '#FEF3C7', st: '#D97706' };
        nodes.bpu_btb  = { x: 210, y: 124, w: 148, h: 42, t: 'BTB',       s: 'L3 · Target', f: '#FFFFFF', st: '#64748B' };
        nodes.bpu_ras  = { x: 210, y: 174, w: 148, h: 42, t: 'RAS',       s: 'L3 · Return', f: '#FFFFFF', st: '#64748B' };
      }

      if (!state.fetch) {
        nodes.fetch = { x: 204, y: 266, w: 182, h: 68, t: 'Fetch / Decode', s: 'L1.5 · Front-End', f: '#EFF6FF', st: '#2563EB', toggle: 'fetch', lbl: '▸ L2' };
      } else {
        groups.push({ x: 198, y: 244, w: 298, h: 112, t: 'Fetch / Decode · L1.5', toggle: 'fetch', f: '#FFFFFF', st: '#3B82F6', bar: '#DBEAFE', tc: '#1E40AF' });
        nodes.fetch_st  = { x: 210, y: 278, w: 118, h: 62, t: 'Fetch',  s: 'L2 · Stage', f: '#EFF6FF', st: '#2563EB' };
        nodes.decode_st = { x: 364, y: 278, w: 118, h: 62, t: 'Decode', s: 'L2 · Stage', f: '#EFF6FF', st: '#2563EB' };
      }

      if (!state.backend) {
        nodes.backend = { x: 706, y: 158, w: 236, h: 86, t: 'O3 Backend', s: 'Rename · IQ · EX/WB · LSQ · ROB', f: '#EFF6FF', st: '#2563EB', toggle: 'backend', lbl: '▸ L2' };
      } else {
        groups.push({ x: 526, y: 46, w: 526, h: 312, t: 'O3 Backend · L1.5', toggle: 'backend', f: '#FFFFFF', st: '#3B82F6', bar: '#DBEAFE', tc: '#1E40AF' });
        nodes.be_ren = { x: 542, y: 190, w: 130, h: 58, t: 'Rename / RF',   s: 'L2 · Stage', f: '#EFF6FF', st: '#2563EB' };
        nodes.be_iq  = { x: 710, y: 190, w: 130, h: 58, t: 'Dispatch / IQ', s: 'L2 · Stage', f: '#EFF6FF', st: '#2563EB' };
        nodes.be_ex  = { x: 882, y: 190, w: 152, h: 58, t: 'Execute / WB',  s: 'L2 · FU Pool', f: '#EFF6FF', st: '#2563EB' };
        nodes.be_rob = { x: 882, y: 74,  w: 152, h: 80, t: 'ROB / Commit',  s: 'L2 · Retire', f: '#EFF6FF', st: '#2563EB' };
        nodes.be_lsq = { x: 710, y: 282, w: 146, h: 58, t: 'LSQ (LQ/SQ)',   s: 'L2 · Memory', f: '#EFF6FF', st: '#2563EB' };
      }
    }

    if (!state.cache) {
      nodes.cache = { x: 460, y: 492, w: 280, h: 108, t: 'Cache Hierarchy', s: 'L1 · L1I / L1D / L2 / L3', f: '#F0FDFA', st: '#0F766E', toggle: 'cache', lbl: '▸ L2' };
    } else {
      groups.push({ x: 184, y: 396, w: 882, h: 284, t: 'Cache Hierarchy  ·  L1', toggle: 'cache', f: '#F0FDFA', st: '#0F766E', bar: '#CCFBF1', tc: '#115E59' });
      nodes.l1i = { x: 204, y: 438, w: 164, h: 62, t: 'L1I Cache', s: 'L2 · 32 KiB', f: '#FFFFFF', st: '#0F766E' };
      nodes.l1d = { x: 462, y: 438, w: 164, h: 62, t: 'L1D Cache', s: 'L2 · 32 KiB / MSHR', f: '#FFFFFF', st: '#0F766E' };
      nodes.l3  = { x: 878, y: 598, w: 168, h: 60, t: 'L3 Cache',  s: 'L2 · 22 MiB', f: '#FFFFFF', st: '#0F766E' };
      if (!state.l2) {
        nodes.l2 = { x: 878, y: 438, w: 168, h: 62, t: 'L2 Cache', s: 'L2 · 1 MiB', f: '#FFFFFF', st: '#0F766E', toggle: 'l2', lbl: '▸ L3' };
      } else {
        groups.push({ x: 706, y: 416, w: 344, h: 166, t: 'L2 Cache · L2', toggle: 'l2', f: '#FFFFFF', st: '#0F766E', bar: '#CCFBF1', tc: '#115E59' });
        nodes.l2_arr = { x: 720, y: 448, w: 122, h: 46, t: 'L2 Array',       s: 'L3', f: '#F0FDFA', st: '#0F766E' };
        nodes.l2_pf  = { x: 904, y: 448, w: 132, h: 46, t: 'L2 Prefetcher',  s: 'L3', f: '#F0FDFA', st: '#0F766E' };
        nodes.l2_rep = { x: 720, y: 526, w: 148, h: 40, t: 'L2 Replacement', s: 'L3', f: '#F0FDFA', st: '#0F766E' };
      }
    }

    const fIn  = !state.cpu ? 'cpu' : (state.fetch ? 'fetch_st' : 'fetch');
    const fOut = !state.cpu ? 'cpu' : (state.fetch ? 'decode_st' : 'fetch');
    const bpus = !state.cpu ? [] : (state.bpu ? ['bpu_cond', 'bpu_btb', 'bpu_ras'] : ['bpu']);
    const beC  = !state.cpu ? 'cpu' : (state.backend ? 'be_rob' : 'backend');
    const beM  = !state.cpu ? 'cpu' : (state.backend ? 'be_lsq' : 'backend');
    const l1iN = state.cache ? 'l1i' : 'cache';
    const l1dN = state.cache ? 'l1d' : 'cache';
    const l2N  = state.cache ? (state.l2 ? 'l2_arr' : 'l2') : 'cache';

    const edges = [['workload', fIn, 'forward', 0]];
    if (!state.cpu) {
      edges.push(['cpu', 'system', 'forward', 0]);
      if (!state.cache) edges.push(['cpu', 'cache', 'mutual', 0]);
      else edges.push(['cpu', 'l1i', 'mutual', -20], ['cpu', 'l1d', 'mutual', 20]);
    } else {
      bpus.forEach((bn) => {
        edges.push([bn, fIn, 'forward', !state.bpu || bn === 'bpu_ras' ? 0 : (bn === 'bpu_btb' ? -24 : -46)]);
        edges.push([bn, beC, 'mutual', 0]);
      });
      if (state.fetch) edges.push(['fetch_st', 'decode_st', 'mutual', 0]);
      if (!state.backend) {
        edges.push([fOut, 'backend', 'mutual', 8]);
      } else {
        edges.push(
          [fOut, 'be_ren', 'mutual', 0],
          ['be_ren', 'be_iq', 'mutual', 0],
          ['be_ren', 'be_rob', 'mutual', -26],
          ['be_ren', 'be_lsq', 'mutual', 18],
          ['be_iq', 'be_ex', 'mutual', 0],
          ['be_ex', 'be_rob', 'mutual', 0],
          ['be_ex', 'be_lsq', 'mutual', 0],
        );
      }
      edges.push([beC, 'system', 'forward', 0], [fIn, l1iN, 'mutual', 0], [beM, l1dN, 'mutual', 0]);
    }
    if (!state.cache) {
      edges.push(['cache', 'mem', 'mutual', 0]);
    } else {
      edges.push(['l1i', l2N, 'mutual', 80], ['l1d', l2N, 'mutual', 0], [l2N, 'l3', 'mutual', 0], ['l3', 'mem', 'mutual', 0]);
      if (state.l2) edges.push(['l2_pf', 'l2_arr', 'mutual', 0], ['l2_rep', 'l2_arr', 'forward', 0]);
    }

    const robPorts = { bpu: 0.34, bpu_cond: 0.18, bpu_btb: 0.38, bpu_ras: 0.58, be_ren: 0.78 };
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1316 700">
      <defs>
        <marker id="ocsim-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155" />
        </marker>
      </defs>`;

    groups.forEach((g) => {
      svg += `<g class="clickable" data-toggle="${g.toggle}">
        <rect class="box-main" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="12" fill="${g.f}" stroke="${g.st}" stroke-width="1.6" />
        <rect x="${g.x}" y="${g.y}" width="${g.w}" height="24" rx="10" fill="${g.bar}" />
        <text x="${g.x + 12}" y="${g.y + 16}" font-size="12" font-weight="700" fill="${g.tc}">${g.t}</text>
        <rect x="${g.x + g.w - 58}" y="${g.y + 4}" width="50" height="16" rx="7" fill="#FFFFFF" stroke="${g.st}" stroke-width="1" />
        <text x="${g.x + g.w - 33}" y="${g.y + 15.5}" text-anchor="middle" font-size="10" font-weight="700" fill="${g.tc}">▾ Fold</text>
      </g>`;
    });

    edges.forEach(([s, d, kind, bend]) => {
      const a = nodes[s], b = nodes[d];
      if (!a || !b) return;
      if (s === 'l1i' && (d === 'l2' || d === 'l2_arr')) {
        const x1 = a.x + a.w * 0.58, y1 = a.y + a.h;
        const x2 = b.x, y2 = b.y + b.h * 0.75;
        svg += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q 550 598 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#334155" stroke-width="1.65" marker-end="url(#ocsim-arr)" />`;
        svg += `<path d="M ${x2.toFixed(1)} ${(y2 + 9).toFixed(1)} Q 550 614 ${(x1 - 8).toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="#334155" stroke-width="1.65" marker-end="url(#ocsim-arr)" />`;
        return;
      }
      let [x1, y1, x2, y2] = anchorPts(a, b);
      if (d === 'be_rob' && robPorts[s] !== undefined) {
        x2 = b.x;
        y2 = b.y + b.h * robPorts[s];
        if (s.startsWith('bpu')) {
          x1 = a.x + a.w;
          y1 = a.y + a.h * 0.5;
        }
      }
      if (kind === 'mutual') {
        const isBpuRob = d === 'be_rob' && s.startsWith('bpu');
        const sep = isBpuRob ? 4.2 : 5.2;
        const b1 = isBpuRob ? 2.5 : (bend + 5);
        const b2 = isBpuRob ? 2.5 : (-bend + 5);
        svg += `<path d="${uniPath(x1, y1, x2, y2, b1, sep)}" fill="none" stroke="#334155" stroke-width="1.55" marker-end="url(#ocsim-arr)" />`;
        svg += `<path d="${uniPath(x2, y2, x1, y1, b2, sep)}" fill="none" stroke="#334155" stroke-width="1.55" marker-end="url(#ocsim-arr)" />`;
      } else {
        svg += `<path d="${uniPath(x1, y1, x2, y2, bend, 0)}" fill="none" stroke="#334155" stroke-width="1.8" marker-end="url(#ocsim-arr)" />`;
      }
    });

    Object.entries(nodes).forEach(([, n]) => {
      const cls = n.toggle ? ` class="clickable" data-toggle="${n.toggle}"` : '';
      const rx = n.pill ? 28 : 10;
      svg += `<g${cls}>
        <rect class="box-main" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rx}" fill="${n.f}" stroke="${n.st}" stroke-width="2" />
        <text x="${n.x + n.w / 2}" y="${n.y + n.h * 0.45}" text-anchor="middle" font-size="14" font-weight="700" fill="#0F172A">${n.t}</text>
        <text x="${n.x + n.w / 2}" y="${n.y + n.h * 0.76}" text-anchor="middle" font-size="11" fill="#475569">${n.s}</text>`;
      if (n.lbl) {
        svg += `<rect x="${n.x + n.w - 46}" y="${n.y + 5}" width="40" height="16" rx="7" fill="#FFFFFF" stroke="${n.st}" stroke-width="1" />
          <text x="${n.x + n.w - 26}" y="${n.y + 16.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${n.st}">${n.lbl}</text>`;
      }
      svg += `</g>`;
    });

    svg += `</svg>`;
    stage.innerHTML = svg;
  }

  function applyPreset(p) {
    if (p === 'l1') Object.assign(state, { cpu: false, cache: false, bpu: false, fetch: false, backend: false, l2: false });
    else if (p === 'l2') Object.assign(state, { cpu: true, cache: true, bpu: false, fetch: false, backend: false, l2: false });
    else if (p === 'cpu') Object.assign(state, { cpu: true, cache: true, bpu: true, fetch: true, backend: true, l2: false });
    else Object.assign(state, { cpu: true, cache: true, bpu: true, fetch: true, backend: true, l2: true });

    document.querySelectorAll('.pill-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.preset === p);
    });
    const cap = document.getElementById('graph-caption');
    if (cap && CAPTIONS[p]) cap.textContent = CAPTIONS[p];
    renderGraph();
  }

  document.querySelectorAll('.pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
  });

  const stageEl = document.getElementById('causal-stage');
  if (stageEl) {
    stageEl.addEventListener('click', (e) => {
      const target = e.target.closest('[data-toggle]');
      if (!target) return;
      const key = target.dataset.toggle;
      state[key] = !state[key];
      if (key === 'cpu' && !state.cpu) state.bpu = state.fetch = state.backend = false;
      if (key === 'cache' && !state.cache) state.l2 = false;
      document.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
      renderGraph();
    });
  }

  applyPreset('l2');
})();
