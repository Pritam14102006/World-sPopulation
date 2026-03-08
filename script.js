const YEARS = ["2025", "2050", "2075", "2100"];

const WORLD_TOTAL = {
  "2022": 8000,
  "2025": 8232,
  "2050": 9664,
  "2075": 10250,
  "2100": 10180
};

const COUNTRY_DATA = [
  { country: "India", "2025": 1467, "2050": 1670, "2075": 1692, "2100": 1505 },
  { country: "China", "2025": 1416, "2050": 1317, "2075": 1145, "2100": 639 },
  { country: "United States", "2025": 347, "2050": 381, "2075": 406, "2100": 421 },
  { country: "Indonesia", "2025": 286, "2050": 322, "2075": 314, "2100": 260 },
  { country: "Pakistan", "2025": 255, "2050": 367, "2075": 415, "2100": 367 },
  { country: "Nigeria", "2025": 238, "2050": 391, "2075": 522, "2100": 477 },
  { country: "Brazil", "2025": 212, "2050": 229, "2075": 219, "2100": 188 },
  { country: "Bangladesh", "2025": 176, "2050": 215, "2075": 201, "2100": 158 },
  { country: "Russia", "2025": 143, "2050": 135, "2075": 123, "2100": 106 },
  { country: "Ethiopia", "2025": 137, "2050": 209, "2075": 278, "2100": 367 },
  { country: "Mexico", "2025": 132, "2050": 149, "2075": 145, "2100": 130 },
  { country: "Japan", "2025": 123, "2050": 105, "2075": 90, "2100": 74 },
  { country: "Egypt", "2025": 119, "2050": 165, "2075": 205, "2100": 185 },
  { country: "Philippines", "2025": 116, "2050": 152, "2075": 156, "2100": 131 },
  { country: "DR Congo", "2025": 113, "2050": 218, "2075": 325, "2100": 431 },
  { country: "Vietnam", "2025": 102, "2050": 107, "2075": 95, "2100": 77 },
  { country: "Iran", "2025": 93, "2050": 102, "2075": 94, "2100": 75 },
  { country: "Turkey", "2025": 88, "2050": 96, "2075": 93, "2100": 82 },
  { country: "Germany", "2025": 84, "2050": 83, "2075": 79, "2100": 69 },
  { country: "Thailand", "2025": 72, "2050": 70, "2075": 61, "2100": 50 },
  { country: "United Kingdom", "2025": 70, "2050": 76, "2075": 79, "2100": 77 },
  { country: "France", "2025": 67, "2050": 69, "2075": 65, "2100": 59 },
  { country: "Tanzania", "2025": 67, "2050": 119, "2075": 181, "2100": 264 },
  { country: "South Africa", "2025": 64, "2050": 81, "2075": 96, "2100": 102 },
  { country: "Italy", "2025": 59, "2050": 54, "2075": 47, "2100": 38 },
  { country: "Kenya", "2025": 57, "2050": 95, "2075": 130, "2100": 169 },
  { country: "Myanmar", "2025": 55, "2050": 63, "2075": 61, "2100": 52 },
  { country: "Colombia", "2025": 54, "2050": 61, "2075": 61, "2100": 53 },
  { country: "South Korea", "2025": 52, "2050": 48, "2075": 42, "2100": 36 },
  { country: "Sudan", "2025": 51, "2050": 81, "2075": 111, "2100": 125 },
  { country: "Uganda", "2025": 51, "2050": 95, "2075": 152, "2100": 236 },
  { country: "Spain", "2025": 48, "2050": 50, "2075": 44, "2100": 39 },
  { country: "Algeria", "2025": 47, "2050": 58, "2075": 63, "2100": 57 },
  { country: "Argentina", "2025": 46, "2050": 53, "2075": 53, "2100": 48 },
  { country: "Iraq", "2025": 46, "2050": 82, "2075": 123, "2100": 148 },
  { country: "Afghanistan", "2025": 43, "2050": 64, "2075": 79, "2100": 69 },
  { country: "Canada", "2025": 40, "2050": 45, "2075": 48, "2100": 47 },
  { country: "Poland", "2025": 39, "2050": 35, "2075": 28, "2100": 24 },
  { country: "Morocco", "2025": 38, "2050": 46, "2075": 48, "2100": 40 },
  { country: "Angola", "2025": 38, "2050": 72, "2075": 108, "2100": 143 },
  { country: "Ukraine", "2025": 37, "2050": 33, "2075": 26, "2100": 18 },
  { country: "Saudi Arabia", "2025": 35, "2050": 45, "2075": 49, "2100": 37 },
  { country: "Uzbekistan", "2025": 35, "2050": 46, "2075": 52, "2100": 47 },
  { country: "Peru", "2025": 35, "2050": 42, "2075": 39, "2100": 30 },
  { country: "Mozambique", "2025": 35, "2050": 53, "2075": 84, "2100": 127 },
  { country: "Malaysia", "2025": 35, "2050": 42, "2075": 43, "2100": 34 },
  { country: "Ghana", "2025": 35, "2050": 52, "2075": 73, "2100": 88 },
  { country: "Madagascar", "2025": 32, "2050": 53, "2075": 84, "2100": 131 },
  { country: "Yemen", "2025": 31, "2050": 59, "2075": 95, "2100": 130 },
  { country: "Nepal", "2025": 30, "2050": 39, "2075": 44, "2100": 37 }
];

const CONTINENT_DATA = [
  { name: "Asia", "2025": 4835, "2050": 5280, "2075": 5105, "2100": 4613 },
  { name: "Africa", "2025": 1550, "2050": 2467, "2075": 3291, "2100": 3814 },
  { name: "Europe", "2025": 744, "2050": 703, "2075": 637, "2100": 592 },
  { name: "Americas", "2025": 1055, "2050": 1157, "2075": 1151, "2100": 1088 },
  { name: "Oceania", "2025": 48, "2050": 58, "2075": 67, "2100": 73 }
];

const state = {
  year: "2025",
  topN: 20,
  country: "India",
  search: "",
  sortBy: "2025",
  sortDir: "desc"
};

const els = {
  yearSelect: document.getElementById("yearSelect"),
  topNRange: document.getElementById("topNRange"),
  topNValue: document.getElementById("topNValue"),
  countrySelect: document.getElementById("countrySelect"),
  searchInput: document.getElementById("searchInput"),
  kpiWorld: document.getElementById("kpiWorld"),
  kpiGrowth: document.getElementById("kpiGrowth"),
  kpiTop5: document.getElementById("kpiTop5"),
  kpiFastest: document.getElementById("kpiFastest"),
  barChart: document.getElementById("barChart"),
  barChartLabel: document.getElementById("barChartLabel"),
  lineChart: document.getElementById("lineChart"),
  lineChartLabel: document.getElementById("lineChartLabel"),
  continentCards: document.getElementById("continentCards"),
  tableBody: document.querySelector("#countryTable tbody"),
  tableHeads: Array.from(document.querySelectorAll("#countryTable thead th")),
  liveStamp: document.getElementById("liveStamp")
};

function toBillionLabel(millions) {
  return `${(millions / 1000).toFixed(2)}B`;
}

function formatMillions(millions) {
  return `${millions.toLocaleString("en-US")}M`;
}

function signedMillions(value) {
  const abs = Math.abs(value).toLocaleString("en-US");
  return `${value >= 0 ? "+" : "-"}${abs}M`;
}

function sortedCountriesByYear(year) {
  return [...COUNTRY_DATA].sort((a, b) => b[year] - a[year]);
}

function renderLiveStamp() {
  const now = new Date();
  const stamp = now.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
  els.liveStamp.textContent = `Live update: ${stamp}`;
}

function renderKpis() {
  const world = WORLD_TOTAL[state.year];
  const growth = world - WORLD_TOTAL["2022"];
  const ranking = sortedCountriesByYear(state.year);
  const topFive = ranking.slice(0, 5).reduce((sum, row) => sum + row[state.year], 0);
  const share = (topFive / world) * 100;

  const fastest = [...COUNTRY_DATA]
    .map((row) => ({ country: row.country, gain: row["2100"] - row["2025"] }))
    .sort((a, b) => b.gain - a.gain)[0];

  els.kpiWorld.textContent = toBillionLabel(world);
  els.kpiGrowth.textContent = signedMillions(growth);
  els.kpiTop5.textContent = `${share.toFixed(1)}%`;
  els.kpiFastest.textContent = `${fastest.country} (${signedMillions(fastest.gain)})`;
}

function renderBarChart() {
  const rows = sortedCountriesByYear(state.year).slice(0, state.topN);
  const maxValue = rows[0][state.year];

  const html = rows
    .map((row, idx) => {
      const pct = (row[state.year] / maxValue) * 100;
      return `
        <div class="bar-row">
          <div class="bar-meta">
            <span class="rank-chip">#${idx + 1}</span>
            <span class="bar-country">${row.country}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pct}%;"></div>
          </div>
          <span class="bar-value">${formatMillions(row[state.year])}</span>
        </div>
      `;
    })
    .join("");

  els.barChart.innerHTML = `<div class="bar-list">${html}</div>`;
  els.barChartLabel.textContent = `Top ${state.topN} countries in ${state.year}`;
}

function renderLineChart() {
  const row = COUNTRY_DATA.find((item) => item.country === state.country);
  const values = YEARS.map((year) => row[year]);

  const width = Math.max(420, els.lineChart.clientWidth - 8);
  const height = 290;
  const pad = { t: 16, r: 16, b: 34, l: 42 };
  const min = Math.min(...values);
  const max = Math.max(...values);
  const yRange = Math.max(1, max - min);

  const xPos = (i) => pad.l + (i * (width - pad.l - pad.r)) / (YEARS.length - 1);
  const yPos = (v) => pad.t + ((max - v) * (height - pad.t - pad.b)) / yRange;
  const points = values.map((v, i) => `${xPos(i)},${yPos(v)}`).join(" ");

  const yTicks = 4;
  const grid = [];
  for (let i = 0; i <= yTicks; i += 1) {
    const t = min + ((max - min) / yTicks) * i;
    const y = yPos(t);
    grid.push(`<line x1="${pad.l}" y1="${y}" x2="${width - pad.r}" y2="${y}" stroke="#dce7ee" />`);
    grid.push(
      `<text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6a7a88">${Math.round(
        t
      )}</text>`
    );
  }

  const yearLabels = YEARS.map((year, i) => {
    const x = xPos(i);
    return `<text x="${x}" y="${height - 10}" text-anchor="middle" font-size="11" fill="#6a7a88">${year}</text>`;
  }).join("");

  const nodes = values
    .map((v, i) => {
      const x = xPos(i);
      const y = yPos(v);
      return `
        <circle cx="${x}" cy="${y}" r="4.2" fill="#4f7c92" />
        <text x="${x}" y="${y - 10}" text-anchor="middle" font-size="11" fill="#31556c">${v}M</text>
      `;
    })
    .join("");

  els.lineChart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" aria-label="Projection line chart">
      ${grid.join("")}
      <polyline fill="none" stroke="#4f7c92" stroke-width="3" points="${points}" />
      ${nodes}
      ${yearLabels}
    </svg>
  `;
  els.lineChartLabel.textContent = `${row.country}: ${formatMillions(row["2025"])} in 2025 to ${formatMillions(
    row["2100"]
  )} in 2100`;
}

function sparklinePoints(values, width, height, pad = 4) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  return values
    .map((value, idx) => {
      const x = pad + (idx * (width - pad * 2)) / (values.length - 1);
      const y = pad + ((max - value) * (height - pad * 2)) / range;
      return `${x},${y}`;
    })
    .join(" ");
}

function renderContinents() {
  const cards = CONTINENT_DATA.map((row) => {
    const values = YEARS.map((year) => row[year]);
    const delta = row["2100"] - row["2025"];
    const cls = delta >= 0 ? "trend-up" : "trend-down";
    return `
      <article class="continent-card">
        <h4>${row.name}</h4>
        <svg viewBox="0 0 120 42" width="100%" height="42">
          <polyline
            fill="none"
            stroke="${delta >= 0 ? "#5b8f79" : "#aa6d67"}"
            stroke-width="3"
            points="${sparklinePoints(values, 120, 42)}"
          />
        </svg>
        <p class="muted">2025: ${row["2025"]}M</p>
        <p class="muted">2100: ${row["2100"]}M</p>
        <p class="${cls}"><strong>${signedMillions(delta)}</strong></p>
      </article>
    `;
  }).join("");

  els.continentCards.innerHTML = cards;
}

function getRankMap2025() {
  const ordered = sortedCountriesByYear("2025");
  const map = new Map();
  ordered.forEach((row, idx) => {
    map.set(row.country, idx + 1);
  });
  return map;
}

function getSortedTableRows() {
  const rankMap = getRankMap2025();
  const base = COUNTRY_DATA.filter((row) =>
    row.country.toLowerCase().includes(state.search.toLowerCase().trim())
  ).map((row) => ({
    ...row,
    rank2025: rankMap.get(row.country),
    delta2050: row["2050"] - row["2025"],
    delta2100: row["2100"] - row["2025"]
  }));

  const dir = state.sortDir === "asc" ? 1 : -1;
  return base.sort((a, b) => {
    if (state.sortBy === "country") {
      return a.country.localeCompare(b.country) * dir;
    }
    return (a[state.sortBy] - b[state.sortBy]) * dir;
  });
}

function renderTable() {
  const rows = getSortedTableRows();
  const html = rows
    .map(
      (row) => `
      <tr>
        <td>${row.rank2025}</td>
        <td>${row.country}</td>
        <td>${formatMillions(row["2025"])}</td>
        <td>${formatMillions(row["2050"])}</td>
        <td>${formatMillions(row["2075"])}</td>
        <td>${formatMillions(row["2100"])}</td>
        <td class="${row.delta2050 >= 0 ? "trend-up" : "trend-down"}">${signedMillions(row.delta2050)}</td>
        <td class="${row.delta2100 >= 0 ? "trend-up" : "trend-down"}">${signedMillions(row.delta2100)}</td>
      </tr>
    `
    )
    .join("");

  els.tableBody.innerHTML = html;
}

function renderAll() {
  renderLiveStamp();
  renderKpis();
  renderBarChart();
  renderLineChart();
  renderContinents();
  renderTable();
}

function setupCountrySelect() {
  const options = [...COUNTRY_DATA]
    .sort((a, b) => a.country.localeCompare(b.country))
    .map((row) => `<option value="${row.country}">${row.country}</option>`)
    .join("");

  els.countrySelect.innerHTML = options;
  els.countrySelect.value = state.country;
}

function bindEvents() {
  els.yearSelect.addEventListener("change", (event) => {
    state.year = event.target.value;
    renderKpis();
    renderBarChart();
  });

  els.topNRange.addEventListener("input", (event) => {
    state.topN = Number(event.target.value);
    els.topNValue.textContent = String(state.topN);
    renderBarChart();
  });

  els.countrySelect.addEventListener("change", (event) => {
    state.country = event.target.value;
    renderLineChart();
  });

  els.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderTable();
  });

  els.tableHeads.forEach((head) => {
    head.addEventListener("click", () => {
      const sortBy = head.dataset.sort;
      if (!sortBy) return;
      if (state.sortBy === sortBy) {
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortBy = sortBy;
        state.sortDir = sortBy === "country" || sortBy === "rank2025" ? "asc" : "desc";
      }
      renderTable();
    });
  });

  window.addEventListener("resize", () => {
    renderLineChart();
  });
}

setupCountrySelect();
bindEvents();
renderAll();
setInterval(renderLiveStamp, 60000);
