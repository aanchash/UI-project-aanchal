// Catering order logic
document.getElementById('catering-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const item = document.getElementById('item').value;
    const quantity = document.getElementById('quantity').value;
    const specialRequests = document.getElementById('specialRequests').value;

    if (!item || !quantity) {
        showError('Please select an item and quantity.', 'order-status');
        return;
    }

    clearError('order-status');

    const user = firebase.auth().currentUser;
    if (!user) {
        showError('You must be logged in to place an order.', 'order-status');
        return;
    }

    // Save order to Firestore
    db.collection('cateringOrders').add({
        userId: user.uid,
        item: item,
        quantity: parseInt(quantity),
        specialRequests: specialRequests,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => {
        document.getElementById('order-status').textContent = 'Order placed successfully!';
        document.getElementById('order-status').style.color = 'green';
        document.getElementById('catering-form').reset();
    })
    .catch((error) => {
        showError('Error placing order: ' + error.message, 'order-status');
    });
});
