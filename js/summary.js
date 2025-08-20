// Summary Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Summary page loaded');
    
    // Initialize Next button
    const nextBtn = document.querySelector('.btn-primary');
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Next clicked on summary page');
            // Navigate to next page
            window.location.href = 'pay.html';
        });
    }
});
