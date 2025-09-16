// Movie reservation logic
document.getElementById('movies-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const film = document.getElementById('film').value;
    const seats = parseInt(document.getElementById('seats').value, 10);
    const showtime = document.getElementById('showtime').value;

    if (!film || seats <= 0 || !showtime) {
        showError('Please select a film, valid number of seats, and showtime.', 'reservation-status');
        return;
    }

    clearError('reservation-status');

    const user = firebase.auth().currentUser;
    if (!user) {
        showError('User not authenticated. Please login again.', 'reservation-status');
        return;
    }

    // Check seat availability (simplified, in real app check against database)
    // For demo, assume always available

    const reservationData = {
        userId: user.uid,
        film: film,
        seats: seats,
        showtime: showtime,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };

    db.collection('movieReservations').add(reservationData)
        .then(() => {
            alert('Reservation made successfully!');
            document.getElementById('movies-form').reset();
        })
        .catch((error) => {
            showError('Error making reservation: ' + error.message, 'reservation-status');
        });
});
