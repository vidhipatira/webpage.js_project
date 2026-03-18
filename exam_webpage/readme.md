Kids' Daily Quest Checklist

1. Overview

This is an interactive web page designed to help children track their daily responsibilities in a fun, visual way. It features a side-by-side layout with a motivating image on one side and a 10-item checklist on the other. To keep them motivated, a "Claim Your Reward!" button automatically appears only after all 10 tasks are checked off.

2. File Structure

index.html: Defines the two-column structure (Quest list and kids image). It includes the hidden reward container.

style.css: Handles the "Split Screen" layout using Flexbox. It also styles the reward button with a "pop" effect to make it feel special.

script.js: The "brain" of the project. It monitors the checkboxes and calculates the total. It uses a conditional statement to reveal the reward button when the count reaches exactly 10.

image: The right side of the page displays a kids image to make it relatable.

3. How the Reward Logic Works

The JavaScript uses a simple verification loop. Every time a child clicks a checkbox, the code runs a check:

Event Listener: Detects a "change" on any checkbox.

Counter: Loops through all 10 inputs to see how many are checked.

UI Update: Updates the summary text (e.g., "3 of 10 tasks").

The Reveal: If the count is 10, the CSS display: none is switched to display: block, making the reward button pop into view.

4. Technical Requirements Met

HTML: Uses <h1>, <ul>, and a specific <p id="summary">.

CSS: Utilizes flex, margin, padding, and transition for animations.

JavaScript: Uses getElementById, querySelectorAll, and addEventListener("change", ...).
