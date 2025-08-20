// Multi-Step Form Navigation 
document.addEventListener('DOMContentLoaded', function() {
    console.log('Script loaded successfully');
    
    const nextBtns = document.querySelectorAll('.next-btn');
    const sections = document.querySelectorAll('.section');
    let currentStep = 0; // Always start at step 0

    console.log('Found next buttons:', nextBtns.length);
    console.log('Found sections:', sections.length);

    // Utility functions to get selected values
    function getSelectedPackaging() {
        const selected = document.querySelector('.packaging-options .option.selected span');
        return selected ? selected.textContent : 'Envelope / Pouch';
    }

    function getSelectedWeight() {
        const selectedOption = document.querySelector('.weight-options .weight-option.selected');
        if (selectedOption) {
            const badge = selectedOption.querySelector('.weight-badge').textContent;
            const text = selectedOption.querySelector('.weight-text').textContent;
            return { badge, text };
        }
        return { badge: 'XS', text: 'UPTO 0.5 KG' };
    }

    function getSelectedContent() {
        const selected = document.querySelector('.content-options .content-option.selected span:last-child');
        return selected ? selected.textContent : 'Books & Documents';
    }

    
    function updateSummaryDisplay() {
        const packagingEl = document.getElementById('selected-packaging');
        const weightBadgeEl = document.getElementById('selected-weight-badge');
        const weightEl = document.getElementById('selected-weight');
        const contentEl = document.getElementById('selected-content');

        if (packagingEl && weightBadgeEl && weightEl && contentEl) {
            packagingEl.textContent = getSelectedPackaging();
            
            const weight = getSelectedWeight();
            weightBadgeEl.textContent = weight.badge;
            weightEl.textContent = weight.text;
            
            contentEl.textContent = getSelectedContent();
        }
    }

    // Function to show summary for completed steps
    function showSummaryForStep(step) {
        console.log('Showing summary for step:', step);
        
        const summaryItems = ['summary-packaging', 'summary-weight', 'summary-content'];
        
        summaryItems.forEach((id, idx) => {
            const element = document.getElementById(id);
            if (element) {
                // Show summary if current step is GREATER than summary index
                // show summary-packaging on step 1+, summary-weight on step 2+, etc.
                if (step > idx) {
                    element.classList.add('show');
                    element.style.display = 'flex';
                    console.log('Showing summary:', id, 'on step:', step);
                } else {
                    element.classList.remove('show');
                    element.style.display = 'none';
                    console.log('Hiding summary:', id, 'on step:', step);
                }
            }
        });
    }

   
    function updatePreviewSections(currentStep) {
        const previewSections = document.querySelectorAll('.preview-section');
        
        previewSections.forEach((section, index) => {
            const adjustedIndex = index + 1;
            
            if (adjustedIndex < currentStep) {
                section.classList.add('completed');
                section.classList.remove('disabled');
            } else if (adjustedIndex === currentStep) {
                section.classList.remove('disabled', 'completed');
                section.style.display = 'none';
            } else {
                section.classList.add('disabled');
                section.classList.remove('completed');
                section.style.display = 'block';
            }
        });
    }

    
    function showStep(step) {
        console.log('Showing step:', step);
        
       
        if (step < 0) step = 0;
        if (step >= sections.length) step = sections.length - 1;
        
        sections.forEach((section, index) => {
            section.classList.remove('active');
            if (index === step) {
                section.classList.add('active');
            }
        });

        
        updateSummaryDisplay();
        showSummaryForStep(step);
        updatePreviewSections(step);

        
        nextBtns.forEach((btn, index) => {
            if (index === step) {
                if (step === sections.length - 1) {
                    btn.textContent = 'Continue to Schedule';
                } else {
                    btn.textContent = 'Next';
                }
            }
        });
    }

    
    nextBtns.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Next clicked, moving from step:', currentStep);
            
            if (currentStep < sections.length - 1) {
                currentStep++;
                showStep(currentStep);
            } else {
                console.log('Redirecting to summary.html');
                window.location.href = 'summary.html';
            }
        });
    });

    
    document.addEventListener('click', function(e) {
        
        if (e.target.classList.contains('edit-btn')) {
            const stepToEdit = parseInt(e.target.getAttribute('data-edit-step'));
            console.log('Edit button clicked, going to step:', stepToEdit);
            currentStep = stepToEdit;
            showStep(currentStep);
            return;
        }

        
        if (e.target.closest('.option, .weight-option, .content-option')) {
            const container = e.target.closest('.packaging-options, .weight-options, .content-options');
            if (container) {
               
                container.querySelectorAll('.selected').forEach(opt => {
                    opt.classList.remove('selected');
                });
                
                e.target.closest('.option, .weight-option, .content-option').classList.add('selected');
                
                
                updateSummaryDisplay();
                console.log('Selection updated');
            }
        }
    });

   
    console.log('Initializing to step 0');
    showStep(0);
});

