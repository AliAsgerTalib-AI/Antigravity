document.addEventListener('DOMContentLoaded', () => {
    const monthSelect = document.getElementById('month');
    const daySelect = document.getElementById('day');
    const yearSelect = document.getElementById('year');
    const hijriDisplay = document.getElementById('hijri-date');

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    // Populate Months
    months.forEach((month, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = month;
        monthSelect.appendChild(option);
    });

    // Populate Years (1900 - 2100)
    const currentYear = new Date().getFullYear();
    for (let i = 1900; i <= 2100; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        if (i === currentYear) option.selected = true;
        yearSelect.appendChild(option);
    }

    // Set default month to current month
    monthSelect.value = new Date().getMonth();

    // Populate Days dynamically based on month and year
    function populateDays() {
        const month = parseInt(monthSelect.value);
        const year = parseInt(yearSelect.value);
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const currentDay = parseInt(daySelect.value) || new Date().getDate();

        daySelect.innerHTML = '';

        for (let i = 1; i <= daysInMonth; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = i;
            if (i === currentDay && i <= daysInMonth) {
                option.selected = true;
            } else if (i === 1 && currentDay > daysInMonth) {
                // Reset to 1 if previous selection is out of bounds
                option.selected = true;
            }
            daySelect.appendChild(option);
        }

        // If it's the initial load, set to today's date
        if (!daySelect.value) {
            daySelect.value = new Date().getDate();
        }

        updateHijriDate();
    }

    function updateHijriDate() {
        const month = parseInt(monthSelect.value);
        const day = parseInt(daySelect.value);
        const year = parseInt(yearSelect.value);

        const date = new Date(year, month, day);

        // Convert to Hijri using Intl.DateTimeFormat
        const hijriDate = new Intl.DateTimeFormat('en-u-ca-islamic', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(date);

        // Update text
        hijriDisplay.textContent = hijriDate;
    }

    // Event Listeners
    monthSelect.addEventListener('change', populateDays);
    yearSelect.addEventListener('change', populateDays);
    daySelect.addEventListener('change', updateHijriDate);

    // Initialize
    populateDays();

    // Today Button Logic
    const todayBtn = document.getElementById('today-btn');
    todayBtn.addEventListener('click', () => {
        const now = new Date();
        monthSelect.value = now.getMonth();
        yearSelect.value = now.getFullYear();

        // Populate days for the new month/year
        populateDays();

        // Set the day to today
        daySelect.value = now.getDate();

        // Update Hijri date
        updateHijriDate();
    });
});
