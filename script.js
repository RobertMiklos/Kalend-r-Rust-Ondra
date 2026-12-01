(() => {
  const YEAR = 2026;
  const MONTH_INDEX = 11; // 0-indexed: 11 = Prosinec (December)
  const START_DAY = 1;
  const END_DAY = 31;
  const TODAY_DAY = 1; // 1. prosince 2026
  const RUST_DAYS = new Set([21, 22]);

  const gridEl = document.getElementById("calendar-grid");
  if (!gridEl) return;

  // Convert JS Date.getDay() (0 = Sunday .. 6 = Saturday) to Monday-first (0 = Po .. 6 = Ne)
  const firstDayDate = new Date(YEAR, MONTH_INDEX, START_DAY);
  const leadingEmptyDays = (firstDayDate.getDay() + 6) % 7;

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < leadingEmptyDays; i += 1) {
    const spacer = document.createElement("div");
    spacer.className = "day-spacer";
    spacer.setAttribute("aria-hidden", "true");
    fragment.appendChild(spacer);
  }

  for (let day = START_DAY; day <= END_DAY; day += 1) {
    const date = new Date(YEAR, MONTH_INDEX, day);
    const isMonday = date.getDay() === 1;
    const isRustDay = RUST_DAYS.has(day);
    const isToday = day === TODAY_DAY;

    const card = document.createElement("article");
    card.setAttribute("role", "gridcell");

    let stateClass = "day-card--free";
    let statusDescription = "Volno";

    // RUST rule on 21. 12. and 22. 12. takes precedence over regular Monday reservation
    if (isRustDay) {
      stateClass = "day-card--rust";
      statusDescription = "RUST — Rezervováno";
    } else if (isMonday) {
      stateClass = "day-card--reserved";
      statusDescription = "Rezervováno (Bert)";
    }

    card.className = `day-card ${stateClass}`;
    card.setAttribute(
      "aria-label",
      `${day}. prosince ${YEAR}${isToday ? " (dnes)" : ""}: ${statusDescription}`
    );
    if (isToday) {
      card.setAttribute("aria-current", "date");
    }

    const topRow = document.createElement("div");
    topRow.className = "day-top";

    const dayNumber = document.createElement("span");
    dayNumber.className = "day-number";
    dayNumber.textContent = String(day);
    topRow.appendChild(dayNumber);

    if (isToday) {
      const todayDot = document.createElement("span");
      todayDot.className = "day-today-dot";
      todayDot.title = "Dnes (1. 12. 2026)";
      todayDot.setAttribute("aria-hidden", "true");
      topRow.appendChild(todayDot);
    }

    card.appendChild(topRow);

    if (isRustDay) {
      const body = document.createElement("div");
      body.className = "day-body";

      const rustLabel = document.createElement("span");
      rustLabel.className = "day-rust-title";
      rustLabel.textContent = "RUST";

      const subLabel = document.createElement("span");
      subLabel.className = "day-rust-sub";
      subLabel.textContent = "Rezervováno";

      body.append(rustLabel, subLabel);
      card.appendChild(body);
    } else if (isMonday) {
      const body = document.createElement("div");
      body.className = "day-body";

      const statusPill = document.createElement("span");
      statusPill.className = "day-status-pill";
      statusPill.textContent = "Rezervováno";

      const statusSub = document.createElement("span");
      statusSub.className = "day-status-sub";
      statusSub.textContent = "Bert";

      body.append(statusPill, statusSub);
      card.appendChild(body);
    }

    fragment.appendChild(card);
  }

  const totalCells = leadingEmptyDays + (END_DAY - START_DAY + 1);
  const trailingEmptyDays = (7 - (totalCells % 7)) % 7;

  for (let i = 0; i < trailingEmptyDays; i += 1) {
    const spacer = document.createElement("div");
    spacer.className = "day-spacer";
    spacer.setAttribute("aria-hidden", "true");
    fragment.appendChild(spacer);
  }

  gridEl.appendChild(fragment);
})();
