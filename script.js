const destinations = document.querySelectorAll('.destination');
const activities = document.querySelectorAll('.activity');
const budgetElement = document.getElementById('budget');
const destinationList = document.getElementById('destination-list');
const activityList = document.getElementById('activity-list');
const startDate = document.getElementById('start-date');
const endDate = document.getElementById('end-date');
const dateSummary = document.getElementById('date-summary');

console.log(budgetElement)


function updateBudget() {
    let total = 0;

    destinations.forEach(destination => {
        // if (destination.checked) {
        //     total += Number(destination.value);
        //     console.log(destination.value)
        //     budgetElement.textContent = `Estimated Budget: $${total}`;
        // }

    });

    activities.forEach(activity => {
        if (activity.checked) {
            total += Number(activity.value);
           budgetElement.textContent = `Estimated Budget: $${total}`;
        }
    });

   
     

    
}


function updateDestinationList() {
    destinationList.innerHTML = '';

    destinations.forEach(destination => {
        if (destination.checked) {
            const li = document.createElement('li');
            li.textContent = destination.dataset.name;
            destinationList.appendChild(li);
        }
    });
}


function updateActivityList() {
    activityList.innerHTML = '';

    activities.forEach(activity => {
        if (activity.checked) {
            const li = document.createElement('li');
            li.textContent = activity.dataset.name;
            activityList.appendChild(li);
        }
    });
}


function updateDates() {
    if (startDate.value && endDate.value) {
        dateSummary.textContent = `${startDate.value} to ${endDate.value}`;
    } else {
        dateSummary.textContent = 'No dates selected';
    }
}


destinations.forEach(destination => {
    destination.addEventListener('change', () => {
        updateBudget();
        updateDestinationList();
    });
});

activities.forEach(activity => {
    activity.addEventListener('change', () => {
        updateBudget();
        updateActivityList();
    });
});

startDate.addEventListener('change', updateDates);
endDate.addEventListener('change', updateDates);
