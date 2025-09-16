// Fitness reservation logic
document.getElementById('fitness-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const equipment = document.getElementById('equipment').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if (!equipment || !date || !time) {
        showError('Please select equipment, date, and time slot.', 'reservation-status');
        return;
    }

    clearError('reservation-status');

    const user = firebase.auth().currentUser;
    if (!user) {
        showError('User not authenticated. Please login again.', 'reservation-status');
        return;
    }

    const reservationData = {
        userId: user.uid,
        equipment: equipment,
        date: date,
        time: time,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };

    db.collection('fitnessReservations').add(reservationData)
        .then(() => {
            alert('Equipment reserved successfully!');
            document.getElementById('fitness-form').reset();
        })
        .catch((error) => {
            showError('Error reserving equipment: ' + error.message, 'reservation-status');
        });
});
