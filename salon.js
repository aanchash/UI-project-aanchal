// Salon booking logic
document.getElementById('salon-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if (!service || !date || !time) {
        showError('Please select a service, date, and time.', 'booking-status');
        return;
    }

    clearError('booking-status');

    const user = firebase.auth().currentUser;
    if (!user) {
        showError('User not authenticated. Please login again.', 'booking-status');
        return;
    }

    const bookingData = {
        userId: user.uid,
        service: service,
        date: date,
        time: time,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };

    db.collection('salonBookings').add(bookingData)
        .then(() => {
            alert('Appointment booked successfully!');
            document.getElementById('salon-form').reset();
        })
        .catch((error) => {
            showError('Error booking appointment: ' + error.message, 'booking-status');
        });
});
