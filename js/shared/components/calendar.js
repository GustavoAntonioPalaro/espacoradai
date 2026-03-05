export function renderCalendarComponent() {
  return `
    <div class="agenda-card">
      <div class="calendar-header">
        <h3 id="calendar-title"></h3>
        <div class="calendar-nav">
          <button class="calendar-btn" id="prev-month">‹</button>
          <button class="calendar-btn" id="next-month">›</button>
        </div>
      </div>

      <div class="calendar">
        <div class="calendar-week">
          <span>DOM</span>
          <span>SEG</span>
          <span>TER</span>
          <span>QUA</span>
          <span>QUI</span>
          <span>SEX</span>
          <span>SAB</span>
        </div>

        <div class="calendar-days" id="calendar-days"></div>
      </div>
    </div>
  `;
}

export function initCalendar(onDayClick, hasEventChecker = null) {
  const daysContainer = document.getElementById("calendar-days");
  const title = document.getElementById("calendar-title");
  const prevBtn = document.getElementById("prev-month");
  const nextBtn = document.getElementById("next-month");

  let currentDate = new Date();
  const today = new Date();
  let selectedDate = {
    day: today.getDate(),
    month: today.getMonth(),
    year: today.getFullYear()
  };

  const monthNames = [
    "Janeiro", "Fevereiro", "Marco", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  function render() {
    daysContainer.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const now = new Date();
    const todayDay = now.getDate();
    const todayMonth = now.getMonth();
    const todayYear = now.getFullYear();

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    title.innerText = `${monthNames[month]} ${year}`;

    for (let i = 0; i < firstDay; i += 1) {
      daysContainer.appendChild(document.createElement("div"));
    }

    for (let day = 1; day <= lastDate; day += 1) {
      const el = document.createElement("div");
      el.classList.add("calendar-day");
      el.innerText = day;

      const isSelected = selectedDate
        && selectedDate.day === day
        && selectedDate.month === month
        && selectedDate.year === year;

      if (day === todayDay && month === todayMonth && year === todayYear) {
        el.classList.add("active-day");
      }

      if (typeof hasEventChecker === "function" && hasEventChecker(day, month, year)) {
        el.classList.add("has-consulta");
      }

      if (isSelected) {
        el.classList.add("selected-day");
      }

      el.addEventListener("click", () => {
        document.querySelectorAll(".calendar-day").forEach(dayEl => dayEl.classList.remove("selected-day"));

        el.classList.add("selected-day");
        selectedDate = { day, month, year };

        if (onDayClick) {
          onDayClick(day, month, year);
        }
      });

      daysContainer.appendChild(el);
    }
  }

  prevBtn.onclick = () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    render();
  };

  nextBtn.onclick = () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    render();
  };

  render();

  if (onDayClick) {
    onDayClick(selectedDate.day, selectedDate.month, selectedDate.year);
  }

  return {
    refresh: render,
    getSelectedDate: () => selectedDate
  };
}
