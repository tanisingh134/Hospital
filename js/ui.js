// js/ui.js
function renderDoctors(doctors) {
  const container = document.getElementById('doctors-list');
  container.innerHTML = '';
  const table = document.createElement('table');
  table.innerHTML = `
    <thead><tr><th>ID</th><th>Name</th><th>Specialty</th><th>Contact</th></tr></thead>
    <tbody>${doctors.map(doc => `
      <tr><td>${doc.id}</td><td>${doc.name}</td><td>${doc.specialty}</td><td>${doc.contact}</td></tr>
    `).join('')}</tbody>
  `;
  container.appendChild(table);
  log('Doctors rendered', { count: doctors.length });
}

function renderSchedules(schedules) {
  const container = document.getElementById('schedules-list');
  container.innerHTML = '';
  const table = document.createElement('table');
  table.innerHTML = `
    <thead><tr><th>Date</th><th>OT</th><th>Surgeon</th><th>Status</th></tr></thead>
    <tbody>${schedules.map(sched => `
      <tr><td>${sched.dateTime.toDate().toLocaleString()}</td><td>${sched.otId}</td><td>${sched.surgeon}</td><td>${sched.status}</td></tr>
    `).join('')}</tbody>
  `;
  container.appendChild(table);
  log('Schedules rendered', { count: schedules.length });
}
