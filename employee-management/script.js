var employees = JSON.parse(localStorage.getItem("sd_employees")) || [
  { name: "Mbah Rosaline", role: "Office Manager", dept: "Administration", salary: 250000, hired: "2021-03-15" },
  { name: "Atanga Peter", role: "Accountant", dept: "Finance", salary: 220000, hired: "2022-01-10" },
  { name: "Nkeng Divine", role: "Network Technician", dept: "IT", salary: 200000, hired: "2023-06-01" }
];

var editIndex = -1;

var form = document.getElementById("empForm");
var tbody = document.getElementById("empTable");
var searchBox = document.getElementById("search");
var deptFilter = document.getElementById("deptFilter");

function save() {
  localStorage.setItem("sd_employees", JSON.stringify(employees));
}

function money(n) {
  return n.toLocaleString("en-US") + " FCFA";
}

function loadDepartments() {
  var keep = deptFilter.value;
  var depts = [];
  employees.forEach(function (e) {
    if (depts.indexOf(e.dept) === -1) depts.push(e.dept);
  });
  depts.sort();
  deptFilter.innerHTML = '<option value="">All departments</option>';
  depts.forEach(function (d) {
    var o = document.createElement("option");
    o.value = d;
    o.textContent = d;
    deptFilter.appendChild(o);
  });
  deptFilter.value = keep;
}

function stats() {
  var total = 0;
  employees.forEach(function (e) { total += e.salary; });
  document.getElementById("count").textContent = employees.length;
  document.getElementById("payroll").textContent = money(total);
}

function cell(text) {
  var td = document.createElement("td");
  td.textContent = text;
  return td;
}

function render() {
  var q = searchBox.value.toLowerCase();
  var d = deptFilter.value;
  tbody.innerHTML = "";
  var shown = 0;

  employees.forEach(function (e, i) {
    var match = e.name.toLowerCase().indexOf(q) !== -1 || e.role.toLowerCase().indexOf(q) !== -1;
    if (!match) return;
    if (d && e.dept !== d) return;
    shown++;

    var tr = document.createElement("tr");
    tr.appendChild(cell(e.name));
    tr.appendChild(cell(e.role));

    var tdDept = document.createElement("td");
    var pill = document.createElement("span");
    pill.className = "pill";
    pill.textContent = e.dept;
    tdDept.appendChild(pill);
    tr.appendChild(tdDept);

    tr.appendChild(cell(money(e.salary)));
    tr.appendChild(cell(e.hired));

    var act = document.createElement("td");
    var edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.className = "small";
    edit.onclick = function () { startEdit(i); };

    var del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "small red";
    del.onclick = function () {
      if (confirm("Delete " + e.name + " from the records?")) {
        employees.splice(i, 1);
        save();
        resetForm();
        refresh();
      }
    };
    act.append(edit, del);
    tr.appendChild(act);
    tbody.appendChild(tr);
  });

  document.getElementById("none").style.display = shown ? "none" : "block";
}

function refresh() {
  loadDepartments();
  stats();
  render();
}

function startEdit(i) {
  var e = employees[i];
  editIndex = i;
  document.getElementById("name").value = e.name;
  document.getElementById("role").value = e.role;
  document.getElementById("dept").value = e.dept;
  document.getElementById("salary").value = e.salary;
  document.getElementById("hired").value = e.hired;
  document.getElementById("formTitle").textContent = "Edit employee";
  document.getElementById("saveBtn").textContent = "Update employee";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetForm() {
  editIndex = -1;
  form.reset();
  document.getElementById("formTitle").textContent = "Add employee";
  document.getElementById("saveBtn").textContent = "Save employee";
}

form.addEventListener("submit", function (ev) {
  ev.preventDefault();
  var person = {
    name: document.getElementById("name").value.trim(),
    role: document.getElementById("role").value.trim(),
    dept: document.getElementById("dept").value,
    salary: parseInt(document.getElementById("salary").value, 10),
    hired: document.getElementById("hired").value
  };

  if (editIndex === -1) {
    employees.push(person);
  } else {
    employees[editIndex] = person;
  }

  save();
  resetForm();
  refresh();
});

document.getElementById("cancelEdit").onclick = resetForm;
searchBox.addEventListener("input", render);
deptFilter.addEventListener("change", render);

refresh();
