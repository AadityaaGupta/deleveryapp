document.addEventListener('DOMContentLoaded', function() {

    const payButton = document.querySelector('.btn-pay');

    if (payButton) {
        
        
        payButton.addEventListener('click', function() {

            window.location.href = 'last.html';

        });
    }
});