// =====================================
// DATE
// =====================================

const dateElement = document.getElementById("date");

const today = new Date();

dateElement.textContent =
    today.toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );


// =====================================
// TASKS
// =====================================

const taskInput =
    document.getElementById("taskInput");

const addTaskBtn =
    document.getElementById("addTaskBtn");

const taskList =
    document.getElementById("taskList");

const taskCount =
    document.getElementById("taskCount");

const completedCount =
    document.getElementById("completedCount");

const progressText =
    document.getElementById("progressText");

const goalPercent =
    document.getElementById("goalPercent");


let tasks =
    JSON.parse(
        localStorage.getItem("studyTasks")
    ) || [

        {
            text: "Complete JavaScript lesson",
            completed: false
        },

        {
            text: "Practice CSS for 30 minutes",
            completed: false
        },

        {
            text: "Read one chapter",
            completed: true
        }

    ];


// =====================================
// DISPLAY TASKS
// =====================================

function displayTasks() {

    taskList.innerHTML = "";


    tasks.forEach((task, index) => {

        const li =
            document.createElement("li");

        li.className =
            "task";

        if (task.completed) {

            li.classList.add("completed");

        }


        li.innerHTML = `

            <input
                type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleTask(${index})"
            >

            <span>
                ${task.text}
            </span>

            <button
                class="delete-btn"
                onclick="deleteTask(${index})"
            >
                🗑️
            </button>

        `;


        taskList.appendChild(li);

    });


    updateStats();

}


// =====================================
// ADD TASK
// =====================================

function addTask() {

    const text =
        taskInput.value.trim();


    if (text === "") {

        alert("Please enter a task!");

        return;

    }


    tasks.push({

        text: text,

        completed: false

    });


    taskInput.value = "";


    saveTasks();

    displayTasks();

}


addTaskBtn.addEventListener(
    "click",
    addTask
);


taskInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            addTask();

        }

    }
);


// =====================================
// COMPLETE TASK
// =====================================

function toggleTask(index) {

    tasks[index].completed =
        !tasks[index].completed;


    saveTasks();

    displayTasks();

}


// =====================================
// DELETE TASK
// =====================================

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();

}


// =====================================
// SAVE TASKS
// =====================================

function saveTasks() {

    localStorage.setItem(
        "studyTasks",
        JSON.stringify(tasks)
    );

}


// =====================================
// UPDATE STATISTICS
// =====================================

function updateStats() {

    const total =
        tasks.length;

    const completed =
        tasks.filter(
            task => task.completed
        ).length;


    let percentage = 0;


    if (total > 0) {

        percentage =
            Math.round(
                (completed / total) * 100
            );

    }


    taskCount.textContent =
        total;

    completedCount.textContent =
        completed;

    progressText.textContent =
        percentage + "%";

    goalPercent.textContent =
        percentage + "%";


    // Update circular progress

    const degrees =
        percentage * 3.6;


    document.querySelector(
        ".goal-circle"
    ).style.background =
        `conic-gradient(
            var(--primary) ${degrees}deg,
            var(--border) ${degrees}deg
        )`;

}


// =====================================
// DARK MODE
// =====================================

const themeBtn =
    document.getElementById("themeBtn");


themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark"
        );


        if (
            document.body.classList.contains(
                "dark"
            )
        ) {

            themeBtn.textContent =
                "☀️";

            localStorage.setItem(
                "theme",
                "dark"
            );

        } else {

            themeBtn.textContent =
                "🌙";

            localStorage.setItem(
                "theme",
                "light"
            );

        }

    }
);


// Load saved theme

if (
    localStorage.getItem("theme")
    ===
    "dark"
) {

    document.body.classList.add("dark");

    themeBtn.textContent = "☀️";

}


// =====================================
// POMODORO TIMER
// =====================================

let timeLeft = 25 * 60;

let timerInterval = null;


const timer =
    document.getElementById("timer");


const startBtn =
    document.getElementById("startBtn");

const pauseBtn =
    document.getElementById("pauseBtn");

const resetBtn =
    document.getElementById("resetBtn");


// =====================================
// UPDATE TIMER
// =====================================

function updateTimer() {

    const minutes =
        Math.floor(
            timeLeft / 60
        );

    const seconds =
        timeLeft % 60;


    timer.textContent =
        `${minutes
            .toString()
            .padStart(2, "0")
        }:${
            seconds
                .toString()
                .padStart(2, "0")
        }`;

}


// =====================================
// START TIMER
// =====================================

startBtn.addEventListener(
    "click",
    () => {

        if (timerInterval !== null) {

            return;

        }


        timerInterval =
            setInterval(() => {

                if (timeLeft > 0) {

                    timeLeft--;

                    updateTimer();

                } else {

                    clearInterval(
                        timerInterval
                    );

                    timerInterval = null;

                    alert(
                        "🎉 Study session completed!"
                    );

                }

            }, 1000);

    }
);


// =====================================
// PAUSE TIMER
// =====================================

pauseBtn.addEventListener(
    "click",
    () => {

        clearInterval(
            timerInterval
        );

        timerInterval = null;

    }
);


// =====================================
// RESET TIMER
// =====================================

resetBtn.addEventListener(
    "click",
    () => {

        clearInterval(
            timerInterval
        );

        timerInterval = null;

        timeLeft =
            25 * 60;

        updateTimer();

    }
);


// =====================================
// INITIALIZE
// =====================================

displayTasks();

updateTimer();