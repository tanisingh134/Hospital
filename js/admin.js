// js/admin.js
// Add a doctor
async function addDoctor(details) {
  const schema = { name: 'string', specialty: 'string', contact: 'string' };
  if (!validateInput(details, schema)) {
    log('Invalid doctor details', { details });
    alert('Invalid doctor details');
    return;
  }
  try {
    const docRef = await db.collection('doctors').add({
      ...details,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    log('Doctor added', { id: docRef.id, name: details.name });
    alert('Doctor added successfully');
  } catch (error) {
    log('Add doctor error', { error: error.message });
    alert(`Error: ${error.message}`);
  }
}

// Add a patient (similar structure)
async function addPatient(details) {
  const schema = { name: 'string', age: 'number', gender: 'string' };
  if (!validateInput(details, schema)) {
    log('Invalid patient details', { details });
    alert('Invalid patient details');
    return;
  }
  try {
    const docRef = await db.collection('patients').add({
      ...details,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    log('Patient added', { id: docRef.id, name: details.name });
    alert('Patient added successfully');
  } catch (error) {
    log('Add patient error', { error: error.message });
    alert(`Error: ${error.message}`);
  }
}

// Post a schedule
async function postSchedule(details) {
  const schema = {
    dateTime: 'object',
    otId: 'string',
    anesthesiaType: 'string',
    anesthesiologist: 'string',
    surgeon: 'string',
    status: 'string'
  };
  if (!validateInput(details, schema)) {
    log('Invalid schedule details', { details });
    alert('Invalid schedule details');
    return;
  }
  try {
    // Check for conflicts
    const conflict = await checkScheduleConflict(details.dateTime, details.otId);
    if (conflict && !details.isEmergency) {
      log('Schedule conflict detected', { dateTime: details.dateTime, otId: details.otId });
      alert('Schedule conflict detected');
      return;
    }
    // If emergency, handle conflicts (simplified: bump others)
    if (details.isEmergency) {
      await handleEmergency(details);
    }
    const schedRef = await db.collection('schedules').add({
      ...details,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    log('Schedule posted', { id: schedRef.id, otId: details.otId });
    alert('Schedule posted successfully');
  } catch (error) {
    log('Post schedule error', { error: error.message });
    alert(`Error: ${error.message}`);
  }
}

// Check schedule conflict
async function checkScheduleConflict(dateTime, otId) {
  const snapshot = await db.collection('schedules')
    .where('otId', '==', otId)
    .where('dateTime', '==', dateTime)
    .get();
  return !snapshot.empty;
}

// Handle emergency (simplified: mark conflicting schedules as postponed)
async function handleEmergency(details) {
  const conflicts = await db.collection('schedules')
    .where('otId', '==', details.otId)
    .where('dateTime', '==', details.dateTime)
    .get();
  conflicts.forEach(async doc => {
    await db.collection('schedules').doc(doc.id).update({ status: 'postponed' });
    log('Schedule postponed for emergency', { id: doc.id });
  });
}

// Real-time schedule updates
function listenSchedules(callback) {
  db.collection('schedules').onSnapshot(snapshot => {
    const schedules = [];
    snapshot.forEach(doc => schedules.push({ id: doc.id, ...doc.data() }));
    callback(schedules);
    log('Schedules updated in real-time', { count: schedules.length });
  });
}
