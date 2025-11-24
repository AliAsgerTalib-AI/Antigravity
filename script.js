document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const monthSelect = document.getElementById('month-group');
    const daySelect = document.getElementById('day-group');
    const yearSelect = document.getElementById('year-group');
    const hijriDisplay = document.getElementById('hijri-display');

    // Data Arrays
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    // State
    let selectedDate = {
        month: new Date().getMonth(),
        day: new Date().getDate(),
        year: new Date().getFullYear()
    };

    // Initialize
    function init() {
        populateDropdown(monthSelect, months.map((m, i) => ({ value: i, label: m })), selectedDate.month);
        populateYearDropdown();
        updateDayDropdown(); // This will also set the initial value

        // Setup Event Listeners for toggling
        setupDropdownToggle(monthSelect);
        setupDropdownToggle(daySelect);
        setupDropdownToggle(yearSelect);

        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.custom-select')) {
                closeAllDropdowns();
            }
        });

        // Initial Calculation
        updateHijriDate();
    }

    function setupDropdownToggle(groupElement) {
        const trigger = groupElement.querySelector('.select-trigger');
        const customSelect = groupElement.querySelector('.custom-select');

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = customSelect.classList.contains('open');
            closeAllDropdowns();
            if (!isOpen) {
                customSelect.classList.add('open');
            }
        });
    }

    function closeAllDropdowns() {
        document.querySelectorAll('.custom-select').forEach(el => el.classList.remove('open'));
    }

    function populateDropdown(groupElement, items, initialValue) {
        const container = groupElement.querySelector('.options-container');
        const input = groupElement.querySelector('input');
        const display = groupElement.querySelector('.selected-value');

        container.innerHTML = '';

        items.forEach(item => {
            const option = document.createElement('div');
            option.className = 'option';
            if (item.value == initialValue) option.classList.add('selected');
            option.textContent = item.label;
            option.dataset.value = item.value;

            option.addEventListener('click', () => {
                // Update UI
                container.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');
                display.textContent = item.label;
                input.value = item.value;

                // Update State
                const type = groupElement.id.split('-')[0]; // month, day, or year
                selectedDate[type] = parseInt(item.value);

                // Logic triggers
                if (type === 'month' || type === 'year') {
                    updateDayDropdown();
                }

                updateHijriDate();
                closeAllDropdowns();
            });

            container.appendChild(option);
        });

        // Set initial visual state
        const initialItem = items.find(i => i.value == initialValue);
        if (initialItem) {
            display.textContent = initialItem.label;
            input.value = initialValue;
        }
    }

    function populateYearDropdown() {
        const currentYear = new Date().getFullYear();
        const years = [];
        for (let i = 1900; i <= 2100; i++) {
            years.push({ value: i, label: i.toString() });
        }
        // Reverse to show current years first
        years.reverse();
        populateDropdown(yearSelect, years, selectedDate.year);
    }

    function updateDayDropdown() {
        const daysInMonth = new Date(selectedDate.year, selectedDate.month + 1, 0).getDate();
        const days = [];
        for (let i = 1; i <= daysInMonth; i++) {
            days.push({ value: i, label: i.toString() });
        }

        // Check if current selected day is valid for new month
        if (selectedDate.day > daysInMonth) {
            selectedDate.day = 1;
        }

        populateDropdown(daySelect, days, selectedDate.day);
    }

    function updateHijriDate() {
        const date = new Date(selectedDate.year, selectedDate.month, selectedDate.day);

        const hijriDate = new Intl.DateTimeFormat('en-u-ca-islamic', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(date);

        hijriDisplay.textContent = hijriDate;

        // Add a subtle flash effect
        hijriDisplay.style.opacity = '0.5';
        setTimeout(() => hijriDisplay.style.opacity = '1', 150);
    }

    init();
});
