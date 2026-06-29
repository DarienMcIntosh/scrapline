const DRIFT_VIEWS = {
  days: {
    heading: "West cluster drift radar",
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    bars: [22, 48, 20, 72, 46, 24, 42],
    defaultBar: 3,
    stations: [
      {
        name: "Store 12, duck confit breakdown",
        delta: "3.8% below spec",
        time: "Flagged Thu at 4:12 p.m.",
        flagged: true,
        barIndex: 3,
      },
      {
        name: "Commissary, stock reduction",
        delta: "0.6% below spec",
        time: "Within tolerance",
        flagged: false,
        barIndex: 1,
      },
      {
        name: "Store 04, burger grind",
        delta: "0.2% above spec",
        time: "On target",
        flagged: false,
        barIndex: 6,
      },
    ],
  },
  shift: {
    heading: "Tonight's shift drift",
    labels: ["Open", "Prep", "Lunch", "Mid", "Dinner", "Close", "Breakdown"],
    bars: [18, 34, 58, 40, 68, 30, 26],
    defaultBar: 4,
    stations: [
      {
        name: "Line 2, salmon portion",
        delta: "4.2% below spec",
        time: "Flagged during dinner",
        flagged: true,
        barIndex: 4,
      },
      {
        name: "Commissary, mirepoix trim",
        delta: "1.1% below spec",
        time: "Within tolerance",
        flagged: false,
        barIndex: 2,
      },
      {
        name: "Store 07, chicken breakdown",
        delta: "0.3% above spec",
        time: "On target",
        flagged: false,
        barIndex: 6,
      },
    ],
  },
  sku: {
    heading: "Top SKU drift this week",
    labels: ["Salmon", "Duck", "Grind", "Stock", "Mirepoix", "Brine", "Sauce"],
    bars: [64, 52, 28, 36, 44, 20, 32],
    defaultBar: 0,
    stations: [
      {
        name: "Salmon portion, all stores",
        delta: "2.9% below spec",
        time: "Worst performer this week",
        flagged: true,
        barIndex: 0,
      },
      {
        name: "Duck confit breakdown",
        delta: "1.4% below spec",
        time: "Watch list",
        flagged: false,
        barIndex: 1,
      },
      {
        name: "House burger grind",
        delta: "0.1% above spec",
        time: "On target",
        flagged: false,
        barIndex: 2,
      },
    ],
  },
};

function initDriftRadar() {
  const root = document.getElementById("drift-radar");
  if (!root) return;

  const heading = document.getElementById("drift-radar-heading");
  const chart = document.getElementById("drift-radar-panel");
  const stationsRoot = document.getElementById("drift-stations");
  const tabs = root.querySelectorAll(".drift-panel__tab");

  if (!heading || !chart || !stationsRoot || !tabs.length) return;

  let activeView = "days";
  let selectedBar = DRIFT_VIEWS.days.defaultBar;
  let selectedStation = 0;

  function renderChart(viewKey) {
    const view = DRIFT_VIEWS[viewKey];
    chart.innerHTML = "";

    view.bars.forEach((value, index) => {
      const bar = document.createElement("button");
      const isSelected = index === selectedBar;
      const classes = ["drift-chart__bar"];

      if (isSelected) {
        classes.push("drift-chart__bar--high");
      } else if (value >= 40) {
        classes.push("drift-chart__bar--mid");
      }

      bar.type = "button";
      bar.className = classes.join(" ");
      bar.style.height = `${Math.max(18, value)}%`;
      bar.dataset.barIndex = String(index);
      bar.setAttribute(
        "aria-label",
        `${view.labels[index]}: ${value}% drift intensity`
      );
      bar.setAttribute("aria-pressed", isSelected ? "true" : "false");

      bar.addEventListener("click", () => {
        selectedBar = index;
        const stationIndex = view.stations.findIndex(
          (station) => station.barIndex === index
        );
        if (stationIndex >= 0) selectedStation = stationIndex;
        render(viewKey);
      });

      chart.appendChild(bar);
    });
  }

  function renderStations(viewKey) {
    const view = DRIFT_VIEWS[viewKey];
    stationsRoot.innerHTML = "";

    view.stations.forEach((station, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "drift-station";
      if (station.flagged) button.classList.add("drift-station--flagged");
      if (index === selectedStation) button.classList.add("drift-station--selected");
      button.dataset.stationIndex = String(index);
      button.setAttribute(
        "aria-label",
        `${station.name}. ${station.delta}. ${station.time}`
      );
      button.setAttribute("aria-pressed", index === selectedStation ? "true" : "false");

      button.innerHTML = `
        <span>${station.name}</span>
        <div class="drift-station__meta">
          <span class="drift-station__delta">${station.delta}</span>
          <span class="drift-station__time">${station.time}</span>
        </div>
      `;

      button.addEventListener("click", () => {
        selectedStation = index;
        selectedBar = station.barIndex;
        render(viewKey);
      });

      stationsRoot.appendChild(button);
    });
  }

  function render(viewKey) {
    const view = DRIFT_VIEWS[viewKey];
    heading.textContent = view.heading;
    renderChart(viewKey);
    renderStations(viewKey);
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const viewKey = tab.dataset.view;
      if (!viewKey || !DRIFT_VIEWS[viewKey]) return;

      activeView = viewKey;
      selectedBar = DRIFT_VIEWS[viewKey].defaultBar;
      selectedStation = DRIFT_VIEWS[viewKey].stations.findIndex(
        (station) => station.barIndex === selectedBar
      );
      if (selectedStation < 0) selectedStation = 0;

      tabs.forEach((item) => {
        const isActive = item === tab;
        item.classList.toggle("drift-panel__tab--active", isActive);
        item.setAttribute("aria-selected", isActive ? "true" : "false");
      });

      chart.setAttribute("aria-labelledby", tab.id);
      render(activeView);
    });
  });

  render(activeView);
}

document.addEventListener("DOMContentLoaded", initDriftRadar);
