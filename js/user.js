// js/user.js
async function viewDoctors() {
  try {
    const snapshot = await db.collection('doctors').get();
    const doctors = [];
    snapshot.forEach(doc => doctors.push({ id: doc.id, ...doc.data() }));
    log('Doctors viewed', { count: doctors.length });
    return doctors;
  } catch (error) {
    log('View doctors error', { error: error.message });
    alert(`Error: ${error.message}`);
    return [];
  }
}

async function viewSchedules(startDate, endDate) {
  try {
    const snapshot = await db.collection('schedules')
      .where('dateTime', '>=', startDate)
      .where('dateTime', '<=', endDate)
      .get();
    const schedules = [];
    snapshot.forEach(doc => schedules.push({ id: doc.id, ...doc.data() }));
    log('Schedules viewed', { count: schedules.length });
    return schedules;
  } catch (error) {
    log('View schedules error', { error: error.message });
    alert(`Error: ${error.message}`);
    return [];
  }
}
