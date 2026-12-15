const departments = [
  { name: "الموارد البشرية", desks: ["hr-1", "hr-2", "hr-3"] },
  { name: "المالية", desks: ["finance-1", "finance-2", "finance-3"] },
  { name: "العمليات", desks: ["ops-1", "ops-2", "ops-3"] },
  { name: "خدمة العملاء", desks: ["support-1", "support-2", "support-3"] }
];

const employees = [
  { id: "e1", name: "ليلى حسن", department: "الموارد البشرية", desk: "hr-1", status: "present", salary: 9200, attendance: 21, tasks: ["مراجعة طلبات التوظيف", "اجتماع تقييم الأداء", "تحديث سجل الحضور"] },
  { id: "e2", name: "يوسف علي", department: "الموارد البشرية", desk: "hr-2", status: "meeting", salary: 8700, attendance: 20, tasks: ["مقابلات المرشحين", "تحليل طلبات التدريب"] },
  { id: "e4", name: "سامر ناصر", department: "المالية", desk: "finance-1", status: "present", salary: 11000, attendance: 22, tasks: ["إغلاق المصروفات", "مراجعة الفواتير", "رفع تقرير الأسبوع"] },
  { id: "e5", name: "ريم صالح", department: "المالية", desk: "finance-2", status: "present", salary: 10500, attendance: 22, tasks: ["تسوية الحسابات", "متابعة التحصيل"] },
  { id: "e6", name: "طارق جمال", department: "المالية", desk: "finance-3", status: "meeting", salary: 9800, attendance: 19, tasks: ["إعداد الميزانية", "مراجعة المصروفات"] },
  { id: "e7", name: "هدى كريم", department: "العمليات", desk: "ops-1", status: "present", salary: 9600, attendance: 21, tasks: ["متابعة سير المشاريع", "تحديث خطة الفريق"] },
  { id: "e8", name: "عمر رشيد", department: "العمليات", desk: "ops-2", status: "present", salary: 8900, attendance: 20, tasks: ["تحسين إجراءات العمل", "مراجعة المخزون"] },
  { id: "e9", name: "دانا أيمن", department: "العمليات", desk: "ops-3", status: "leave", salary: 9200, attendance: 16, tasks: ["متابعة مؤشرات الأداء"] },
  { id: "e10", name: "آية خالد", department: "خدمة العملاء", desk: "support-1", status: "present", salary: 7800, attendance: 22, tasks: ["رد رسائل العملاء", "تصعيد التذاكر"] },
  { id: "e11", name: "زياد فادي", department: "خدمة العملاء", desk: "support-2", status: "meeting", salary: 7600, attendance: 18, tasks: ["تحليل تقييمات العملاء", "تحديث قاعدة المعرفة"] },
  { id: "e12", name: "مريم أسعد", department: "خدمة العملاء", desk: "support-3", status: "present", salary: 8000, attendance: 21, tasks: ["متابعة الشكاوى", "الاتصال بالعملاء"] }
];

let selectedEmployeeId = null;

function initials(name) {
  return name.split(" ").map(part => part[0]).join("").slice(0, 2);
}

function statusText(status) {
  return status === "present" ? "حاضر" : status === "meeting" ? "في اجتماع" : "في إجازة";
}

function renderDepartments() {
  const root = document.getElementById("departments");
  root.innerHTML = departments.map(section => `
    <section class="department">
      <span class="department-label">${section.name}</span>
      <div class="desk-grid">
        ${section.desks.map(deskId => {
          const employee = employees.find(item => item.desk === deskId);
          const visibleEmployee = employee && employee.status !== "meeting" ? employee : null;
          return `<div class="desk ${employee ? "" : "empty"}" data-desk="${deskId}" aria-label="${deskId}">
            ${visibleEmployee ? renderEmployee(visibleEmployee) : ""}
          </div>`;
        }).join("")}
      </div>
    </section>
  `).join("");
  bindDeskEvents();
  renderMeetingPeople();
}

function renderEmployee(employee) {
  return `<div class="employee" data-employee="${employee.id}">
    <div class="avatar ${employee.status}">${initials(employee.name)}</div>
    <span class="employee-name">${employee.name}</span>
  </div>`;
}

function bindDeskEvents() {
  document.querySelectorAll(".desk").forEach(desk => {
    desk.onclick = () => {
      const employee = employees.find(item => item.desk === desk.dataset.desk);
      if (employee) openEmployee(employee.id);
      else openAddModal(desk.dataset.desk);
    };
  });
}

function renderMeetingPeople() {
  const container = document.getElementById("meetingPeople");
  container.innerHTML = employees
    .filter(employee => employee.status === "meeting")
    .map(employee => `<div class="employee" data-employee="${employee.id}" title="${employee.name}">
      <div class="avatar meeting">${initials(employee.name)}</div>
    </div>`).join("");
  container.querySelectorAll(".employee").forEach(item => {
    item.onclick = event => {
      event.stopPropagation();
      openEmployee(item.dataset.employee);
    };
  });
}

function updateStats() {
  document.getElementById("presentCount").textContent = employees.filter(e => e.status === "present").length;
  document.getElementById("leaveCount").textContent = employees.filter(e => e.status === "leave").length;
  document.getElementById("meetingCount").textContent = employees.filter(e => e.status === "meeting").length;

  const select = document.getElementById("quickEmployee");
  select.innerHTML = `<option value="">اختر الموظف</option>` +
    employees.map(e => `<option value="${e.id}">${e.name}</option>`).join("");
  document.getElementById("deskSelect").innerHTML =
    document.querySelectorAll(".desk.empty").length
      ? Array.from(document.querySelectorAll(".desk.empty")).map(desk =>
          `<option value="${desk.dataset.desk}">${desk.dataset.desk}</option>`).join("")
      : `<option value="">لا توجد مكاتب شاغرة</option>`;
}

function openEmployee(id) {
  const employee = employees.find(item => item.id === id);
  if (!employee) return;
  selectedEmployeeId = id;
  document.getElementById("profileAvatar").textContent = initials(employee.name);
  document.getElementById("profileAvatar").style.background =
    employee.status === "leave" ? "var(--red)" : employee.status === "meeting" ? "var(--yellow)" : "var(--green)";
  document.getElementById("profileName").textContent = employee.name;
  document.getElementById("profileDepartment").textContent = employee.department;
  const status = document.getElementById("profileStatus");
  status.textContent = statusText(employee.status);
  status.className = `profile-status ${employee.status}`;
  document.getElementById("profileSalary").textContent = `${employee.salary.toLocaleString("ar-SA")} ر.س`;
  document.getElementById("profileAttendance").textContent = `${employee.attendance} يوم`;
  document.getElementById("profileTasks").innerHTML = employee.tasks.map(task => `<li>${task}</li>`).join("");
  document.getElementById("employeeModal").classList.add("open");
  document.getElementById("employeeModal").setAttribute("aria-hidden", "false");
}

function openAddModal(deskId) {
  document.getElementById("addModal").classList.add("open");
  document.getElementById("addModal").setAttribute("aria-hidden", "false");
  if (deskId) document.getElementById("deskSelect").value = deskId;
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
  document.getElementById(id).setAttribute("aria-hidden", "true");
}

document.getElementById("openAddModal").onclick = () => openAddModal();
document.querySelectorAll("[data-close]").forEach(button => {
  button.onclick = () => closeModal(button.dataset.close);
});
document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
  backdrop.onclick = event => { if (event.target === backdrop) closeModal(backdrop.id); };
});

document.querySelectorAll(".status-buttons button").forEach(button => {
  button.onclick = () => {
    const employeeId = document.getElementById("quickEmployee").value;
    if (!employeeId) return;
    const employee = employees.find(item => item.id === employeeId);
    employee.status = button.dataset.status;
    renderDepartments();
    updateStats();
  };
});

document.getElementById("requestLeave").onclick = () => {
  if (!selectedEmployeeId) return;
  const employee = employees.find(item => item.id === selectedEmployeeId);
  employee.status = "leave";
  closeModal("employeeModal");
  renderDepartments();
  updateStats();
};

document.getElementById("addEmployeeForm").onsubmit = event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const desk = data.get("desk");
  if (!desk || desk === "") return;
  const occupied = employees.some(employee => employee.desk === desk);
  if (occupied) return;
  const name = data.get("name").trim();
  const employee = {
    id: `e${Date.now()}`,
    name,
    department: data.get("department"),
    desk,
    status: "present",
    salary: Number(data.get("salary")),
    attendance: Number(data.get("attendance")),
    tasks: ["استلام المهام الجديدة", "تحديث حالة المشاريع", "مراجعة البريد اليومي"]
  };
  employees.push(employee);
  form.reset();
  closeModal("addModal");
  renderDepartments();
  updateStats();
};

function updateClock() {
  const now = new Date();
  document.getElementById("liveClock").textContent = now.toLocaleTimeString("ar-SA", {
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
  });
  document.getElementById("liveDate").textContent = now.toLocaleDateString("ar-SA", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
}

renderDepartments();
updateStats();
updateClock();
setInterval(updateClock, 1000);
