/**
 * Navigation handler to switch between dashboard panels
 */
function nav(element, panelId) {
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Add active class to clicked item
    element.classList.add('active');

    // Hide all panels
    document.querySelectorAll('.panel').forEach(panel => {
        panel.classList.remove('active');
    });

    // Show selected panel
    const targetPanel = document.getElementById('panel-' + panelId);
    if (targetPanel) {
        targetPanel.classList.add('active');
    }

    // Update Topbar Title
    const pageTitle = document.getElementById('page-title');
    pageTitle.innerText = element.innerText.trim() + " Overview";
}

/**
 * Update the system clock in the topbar
 */
function updateClock() {
    const timeDisplay = document.getElementById('current-time');
    const now = new Date();
    const options = { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit', 
        minute: '2-digit'
    };
    timeDisplay.textContent = now.toLocaleDateString('en-KE', options);
}

// Initialize clock and set interval
setInterval(updateClock, 60000);
updateClock();

/**
 * Placeholder for opening modals (Check-in, New Order, etc.)
 */
function openModal(type, id = null) {
    console.log(`Opening modal: ${type} for ID: ${id}`);
    alert(`This would open the ${type} form.`);
}
