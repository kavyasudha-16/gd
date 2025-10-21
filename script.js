<<<<<<< HEAD
let timer;                     // Stores the interval ID for the timer
let timeLeft = 25 * 60;         // Initial time set to 25 minutes (work session)
let isRunning = false;          // Tracks if the timer is currently running
let isWorkSession = true;       // Tracks if it's a work session (true) or break session (false)

// Selecting DOM Elements
const timerDisplay = document.getElementById("timer");       // Displays the countdown timer
const sessionType = document.getElementById("session-type"); // Displays the current session type (Work/Break)
const startButton = document.getElementById("start");        // Button to start the timer
const pauseButton = document.getElementById("pause");        // Button to pause the timer
const resetButton = document.getElementById("reset");        // Button to reset the timer
const alarmSound = document.getElementById("alarm");         // Audio element for the alarm sound

// Function to update the timer display
function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);    // Convert total seconds to minutes
    let seconds = timeLeft % 60;                // Get remaining seconds
    timerDisplay.textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`; // Format time as MM:SS
}

// Function to start the timer countdown
function startTimer() {
    if (!isRunning) {    // Prevent multiple intervals from being set
        isRunning = true;
        timer = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;     // Decrease time by 1 second
                updateDisplay(); // Update the timer display
            } else {
                clearInterval(timer);  // Stop the timer when time runs out
                alarmSound.play();     // Play alarm sound
                isRunning = false;
                switchSession();       // Switch to the next session (Work/Break)
            }
        }, 1000);  // Runs every 1 second
    }
}

// Function to pause the timer
function pauseTimer() {
    clearInterval(timer);  // Stops the timer
    isRunning = false;     // Marks the timer as not running
}

// Function to reset the timer
function resetTimer() {
    clearInterval(timer);                          // Stop the timer
    isRunning = false;                             // Reset running state
    timeLeft = isWorkSession ? 25 * 60 : 5 * 60;   // Reset time based on session type
    updateDisplay();                               // Update the display
}

// Function to switch between Work and Break sessions
function switchSession() {
    isWorkSession = !isWorkSession;  // Toggle session type
    sessionType.textContent = isWorkSession ? "Work Session" : "Break Time!"; // Update UI
    timeLeft = isWorkSession ? 25 * 60 : 5 * 60;   // Set new session duration
    updateDisplay();  // Update the timer display
    startTimer();     // Automatically start the next session
}

// Task Management Variables
const taskInput = document.getElementById("taskInput"); // Input field for adding tasks
const addTaskButton = document.getElementById("addTask"); // Button to add a task
const taskList = document.getElementById("taskList"); // Container for task list

// Function to add a task
function addTask() {
    const taskText = taskInput.value.trim(); // Get task text and remove extra spaces
    if (taskText === "") return; // Prevent empty tasks

    const li = document.createElement("li"); // Create a new list item
    li.innerHTML = `
        <span>${taskText}</span>
        <div class="task-buttons">
            <button class="complete">✔</button>
            <button class="edit">✏</button>
            <button class="delete">✖</button>
        </div>
    `;

    // Add event listener to mark task as complete
    li.querySelector(".complete").addEventListener("click", () => {
        li.style.textDecoration = "line-through"; // Strike-through completed task
        li.style.color = "gray"; // Change color to indicate completion
    });

    // Add event listener to edit a task
    li.querySelector(".edit").addEventListener("click", () => {
        const newText = prompt("Edit Task:", taskText); // Prompt user for new task text
        if (newText) li.querySelector("span").textContent = newText; // Update task text
    });

    // Add event listener to delete a task
    li.querySelector(".delete").addEventListener("click", () => {
        li.remove(); // Remove task from the list
    });

    taskList.appendChild(li); // Add the new task to the task list
    taskInput.value = ""; // Clear input field after adding task
}

// Event Listeners
startButton.addEventListener("click", startTimer);  // Start timer when start button is clicked
pauseButton.addEventListener("click", pauseTimer);  // Pause timer when pause button is clicked
resetButton.addEventListener("click", resetTimer);  // Reset timer when reset button is clicked
addTaskButton.addEventListener("click", addTask);   // Add task when add button is clicked

// Allow adding tasks by pressing "Enter" key
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

// Initial call to update the display when page loads
updateDisplay();


=======
let timer;                     // Stores the interval ID for the timer
let timeLeft = 25 * 60;         // Initial time set to 25 minutes (work session)
let isRunning = false;          // Tracks if the timer is currently running
let isWorkSession = true;       // Tracks if it's a work session (true) or break session (false)

// Selecting DOM Elements
const timerDisplay = document.getElementById("timer");       // Displays the countdown timer
const sessionType = document.getElementById("session-type"); // Displays the current session type (Work/Break)
const startButton = document.getElementById("start");        // Button to start the timer
const pauseButton = document.getElementById("pause");        // Button to pause the timer
const resetButton = document.getElementById("reset");        // Button to reset the timer
const alarmSound = document.getElementById("alarm");         // Audio element for the alarm sound

// Function to update the timer display
function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);    // Convert total seconds to minutes
    let seconds = timeLeft % 60;                // Get remaining seconds
    timerDisplay.textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`; // Format time as MM:SS
}

// Function to start the timer countdown
function startTimer() {
    if (!isRunning) {    // Prevent multiple intervals from being set
        isRunning = true;
        timer = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;     // Decrease time by 1 second
                updateDisplay(); // Update the timer display
            } else {
                clearInterval(timer);  // Stop the timer when time runs out
                alarmSound.play();     // Play alarm sound
                isRunning = false;
                switchSession();       // Switch to the next session (Work/Break)
            }
        }, 1000);  // Runs every 1 second
    }
}

// Function to pause the timer
function pauseTimer() {
    clearInterval(timer);  // Stops the timer
    isRunning = false;     // Marks the timer as not running
}

// Function to reset the timer
function resetTimer() {
    clearInterval(timer);                          // Stop the timer
    isRunning = false;                             // Reset running state
    timeLeft = isWorkSession ? 25 * 60 : 5 * 60;   // Reset time based on session type
    updateDisplay();                               // Update the display
}

// Function to switch between Work and Break sessions
function switchSession() {
    isWorkSession = !isWorkSession;  // Toggle session type
    sessionType.textContent = isWorkSession ? "Work Session" : "Break Time!"; // Update UI
    timeLeft = isWorkSession ? 25 * 60 : 5 * 60;   // Set new session duration
    updateDisplay();  // Update the timer display
    startTimer();     // Automatically start the next session
}

// Task Management Variables
const taskInput = document.getElementById("taskInput"); // Input field for adding tasks
const addTaskButton = document.getElementById("addTask"); // Button to add a task
const taskList = document.getElementById("taskList"); // Container for task list

// Function to add a task
function addTask() {
    const taskText = taskInput.value.trim(); // Get task text and remove extra spaces
    if (taskText === "") return; // Prevent empty tasks

    const li = document.createElement("li"); // Create a new list item
    li.innerHTML = `
        <span>${taskText}</span>
        <div class="task-buttons">
            <button class="complete">✔</button>
            <button class="edit">✏</button>
            <button class="delete">✖</button>
        </div>
    `;

    // Add event listener to mark task as complete
    li.querySelector(".complete").addEventListener("click", () => {
        li.style.textDecoration = "line-through"; // Strike-through completed task
        li.style.color = "gray"; // Change color to indicate completion
    });

    // Add event listener to edit a task
    li.querySelector(".edit").addEventListener("click", () => {
        const newText = prompt("Edit Task:", taskText); // Prompt user for new task text
        if (newText) li.querySelector("span").textContent = newText; // Update task text
    });

    // Add event listener to delete a task
    li.querySelector(".delete").addEventListener("click", () => {
        li.remove(); // Remove task from the list
    });

    taskList.appendChild(li); // Add the new task to the task list
    taskInput.value = ""; // Clear input field after adding task
}

// Event Listeners
startButton.addEventListener("click", startTimer);  // Start timer when start button is clicked
pauseButton.addEventListener("click", pauseTimer);  // Pause timer when pause button is clicked
resetButton.addEventListener("click", resetTimer);  // Reset timer when reset button is clicked
addTaskButton.addEventListener("click", addTask);   // Add task when add button is clicked

// Allow adding tasks by pressing "Enter" key
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

// Initial call to update the display when page loads
updateDisplay();


>>>>>>> a19dc82 (Initial commit)
