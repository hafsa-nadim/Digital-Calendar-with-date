// 1. UPDATE THE CLOCK & TIME (Every single second)

function updateClock() {
    let now = new Date();
    // This displays the time (e.g., "3:45:20 PM")
    document.getElementById('time').textContent = now.toLocaleTimeString();
    // This displays the top date (e.g., "Monday, June 8, 2026")
    let dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('full-date').textContent = now.toLocaleDateString(undefined, dateOptions);
} 

setInterval(updateClock, 1000);
updateClock(); // Run it once immediately so the screen isn't blank at the start

// 2. FILL IN THE CALENDAR DAYS (Simple & Straightforward)
function renderCalendar() {
    let now = new Date();
    let currentMonth = now.getMonth(); // Current month as a number (0-11)
    let currentYear = now.getFullYear();   // Current year (e.g., 2026)
    let todayDate = now.getDate();       // Today's day number (e.g., 8)

    // A simple list of month names to update the main title
    let monthNames = ["January", "February", "March", "April", "May", "June", 
                      "July", "August", "September", "October", "November", "December"];
    
    document.getElementById('month-year').textContent = monthNames[currentMonth] + " " + currentYear;

    // Grab the grid area from our HTML
    let daysContainer = document.getElementById('calendar-days');
    
    // Let's manually define how many days are in each month to avoid complex math
    let daysInMonths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    
    // Simple check for Leap Year (If February and divisible by 4, it has 29 days)
    if (currentMonth === 1 && currentYear % 4 === 0) {
        daysInMonths[1] = 29;
    }

    // Find out what day of the week the 1st of this month starts on (0 = Sunday, 1 = Monday, etc.)
    let firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

    // Step A: Add empty spaces so the 1st of the month starts under the correct weekday column
    for (let space = 0; space < firstDayOfWeek; space++) {
        let emptyBox = document.createElement('div');
        daysContainer.appendChild(emptyBox);
    }

    // Step B: Loop through the number of days in this month and add them to the grid
    let totalDays = daysInMonths[currentMonth];
    
    for (let day = 1; day <= totalDays; day++) {
        let dayBox = document.createElement('div');
        dayBox.textContent = day; // Set the number (1, 2, 3...)
        
        // If this number matches today's actual date, add the "today" style (red circle)
        if (day === todayDate) {
            dayBox.classList.add('today');
        }
        
        daysContainer.appendChild(dayBox);
    }
}

// Run the calendar setup once when the page loads
renderCalendar();