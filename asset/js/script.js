let hours = 0, minutes = 0, seconds = 0, timer = null, IsRunning = false;
const display = document.getElementById("timer-display");
const laps = document.getElementById("laps");

function UpdateTimerDisplay()
{
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    display.textContent = `${h}:${m}:${s}`;

    console.log(`Timer: ${h}:${m}:${s}`);

    return display.textContent;
}

// start
function startTimer()
{
    if (!IsRunning) {
        IsRunning= true;
        timer = setInterval (() => {
            seconds++;
            if (seconds === 60) {
                seconds = 0;
                minutes++;
            }
            if (minutes === 60) {
                minutes = 0;
                hours++;
            }
            UpdateTimerDisplay();
        }, 1000);

        console.log('Timer started');
    }
}

//stop
function stopTimer() {
    clearInterval(timer);
    IsRunning =false;

    console.log('stopTimer');
}

//reset
function resetTimer () {
    clearInterval (timer);
    IsRunning = false
    hours = 0, minutes = 0, seconds = 0;
    UpdateTimerDisplay ()
    laps.innerHTML = "";

    console.log ('resetTimer');
}

//lap

function addLap() { 
if (IsRunning) {
    const lapTime = UpdateTimerDisplay ();
    const li = document.createElement('li');
    li.textContent = `Lap ${laps.childElementCount + 1}: ${lapTime}`; 
    laps.appendChild(li);
    }

    console.log ('addLap');
}

//Theme
function toggleTheme() {
    document.body.classList.toggle('light')

    console.log ('toggleTheme');
}

document.getElementById ('start').addEventListener('click', startTimer); 
document.getElementById ('stop').addEventListener('click', stopTimer);
document.getElementById ('reset').addEventListener('click', resetTimer);
document.getElementById ('lap').addEventListener('click', addLap);
document.getElementById ('theme').addEventListener('click', toggleTheme);

// NEW: Spacebar to start/stop and Ctrl+L to add lap
document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault();
        if (IsRunning) {
            stopTimer();
        } else {
            startTimer();
        }
    }

    if (e.ctrlKey && e.code === "KeyL") {
        e.preventDefault();
        addLap();
    }
});