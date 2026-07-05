// Interactive Menu Filtering Functional logic
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.tab-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    // Only run filter logic if we are currently on the menu page elements
    if (buttons.length > 0 && menuItems.length > 0) {
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active status from all buttons
                buttons.forEach(btn => btn.classList.remove('active'));
                // Add active status to clicked button
                button.classList.add('active');

                const targetCategory = button.getAttribute('data-target');

                menuItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    
                    if (targetCategory === 'all' || itemCategory === targetCategory) {
                        item.style.display = 'block';
                        item.style.opacity = '1';
                    } else {
                        item.style.display = 'none';
                        item.style.opacity = '0';
                    }
                });
            });
        });
    }
});
// Booking Form Interactivity Handling
const reservationForm = document.getElementById('reservationForm');
const formSuccessMessage = document.getElementById('formSuccessMessage');

if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevents default browser reload layout execution

        // Collect Form Values if backend integrations are added in the future
        const bookingData = {
            name: document.getElementById('fullName').value,
            phone: document.getElementById('phoneNumber').value,
            guests: document.getElementById('guestCount').value,
            date: document.getElementById('bookingDate').value,
            time: document.getElementById('bookingTime').value,
            requests: document.getElementById('specialRequests').value
        };

        console.log('Reservation Submitted Successfully:', bookingData);

        // Hide Form smoothly and reveal success notification box
        reservationForm.classList.add('hidden');
        formSuccessMessage.classList.remove('hidden');
    });
}