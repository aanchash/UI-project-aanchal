// Party hall booking logic
document.getElementById('party-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const hallType = document.getElementById('hallType').value;
    const date = document.getElementById('date').value;
    const guests = parseInt(document.getElementById('guests').value, 10);
    const specialRequests = document.getElementById('specialRequests').value.trim();

    if (!hallType || !date || guests <= 0) {
        showError('Please select hall type, date, and valid number of guests.', 'booking-status');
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
        hallType: hallType,
        date: date,
        guests: guests,
        specialRequests: specialRequests,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };

    db.collection('partyBookings').add(bookingData)
        .then(() => {
            alert('Hall booked successfully!');
            document.getElementById('party-form').reset();
        })
        .catch((error) => {
            showError('Error booking hall: ' + error.message, 'booking-status');
        });
});
