const taskList = document.getElementById('task-list');
const summary = document.getElementById('summary');
const rewardContainer = document.getElementById('reward-container');
const checkboxes = taskList.querySelectorAll('input[type="checkbox"]');

function updateSummary() {
    let completedCount = 0;
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) completedCount++;
    });

    summary.textContent = `You have completed ${completedCount} of 10 tasks.`;

    // Show reward button only if all 10 are done
    if (completedCount === 10) {
        rewardContainer.style.display = "block";
    } else {
        rewardContainer.style.display = "none";
    }
}

function celebrate() {
    alert("🎉 AMAZING JOB! You finished everything! Your reward is: [Your favourite Ice Cream!]");
}

checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateSummary);
});