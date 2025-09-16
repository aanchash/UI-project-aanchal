// Stationery order submission logic
document.getElementById('stationery-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const item = document.getElementById('item').value;
    const quantity = parseInt(document.getElementById('quantity').value, 10);
    const specialRequests = document.getElementById('specialRequests').value.trim();

    if (!item || quantity <= 0) {
        showError('Please select a valid item and quantity.', 'order-status');
        return;
    }

    clearError('order-status');

    const user = firebase.auth().currentUser;
    if (!user) {
        showError('User not authenticated. Please login again.', 'order-status');
        return;
    }

    const orderData = {
        userId: user.uid,
        item: item,
        quantity: quantity,
        specialRequests: specialRequests,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };

    db.collection('stationeryOrders').add(orderData)
        .then(() => {
            alert('Order placed successfully!');
            document.getElementById('stationery-form').reset();
        })
        .catch((error) => {
            showError('Error placing order: ' + error.message, 'order-status');
        });
});
