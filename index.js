// Stopwatch Application
// Author: AI Assistant
// Description: A functional digital stopwatch with Start, Stop, Reset, and Lap functionality

// DOM Element References
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const resetBtn = document.getElementById("reset-btn");
const lapBtn = document.getElementById("lap-btn");
const timerBtn = document.getElementById("timer-btn");
const timeDisplay = document.getElementById("time");
const millisecondsDisplay = document.getElementById("milliseconds");
const lapList = document.getElementById("lap-list");
const lapTitle = document.getElementById("lap-title");
const themeToggle = document.getElementById("theme-toggle");
const timeDisplayContainer = document.querySelector(".time-display");
const stopwatchModeBtn = document.getElementById("stopwatch-mode");
const timerModeBtn = document.getElementById("timer-mode");
const timerInput = document.getElementById("timer-input");
const appTitle = document.getElementById("app-title");
const timerHours = document.getElementById("timer-hours");
const timerMinutes = document.getElementById("timer-minutes");
const timerSeconds = document.getElementById("timer-seconds");
const alarmSound = document.getElementById("alarm-sound");

// Stopwatch State Variables
let startTime = 0; // Timestamp when stopwatch started
let elapsedTime = 0; // Total elapsed time in milliseconds
let timerInterval = null; // Reference to the setInterval
let isRunning = false; // Current state of the stopwatch
let lapCount = 0; // Number of laps recorded

// Timer State Variables
let isTimerMode = false; // Current mode: false = stopwatch, true = timer
let timerDuration = 0; // Timer duration in milliseconds
let timerRemaining = 0; // Remaining time in milliseconds
let isTimerRunning = false; // Timer running state
let alarmInterval = null; // Reference to alarm sound interval

// Theme Management
let isDarkTheme = localStorage.getItem("darkTheme") === "true";

// Initialize the application
function initializeApp() {
  // Apply saved theme
  if (isDarkTheme) {
    document.body.classList.add("dark-theme");
    themeToggle.textContent = "☀️";
  }

  // Set initial button states
  updateButtonStates();

  // Add event listeners
  addEventListeners();

  // Create alarm sound programmatically if not loaded
  createAlarmSound();

  console.log("Stopwatch application initialized successfully");
}

// Add all event listeners
function addEventListeners() {
  startBtn.addEventListener("click", handleStartClick);
  stopBtn.addEventListener("click", handleStopClick);
  resetBtn.addEventListener("click", handleResetClick);
  lapBtn.addEventListener("click", recordLap);
  timerBtn.addEventListener("click", setTimer);
  themeToggle.addEventListener("click", toggleTheme);
  stopwatchModeBtn.addEventListener("click", () => switchMode(false));
  timerModeBtn.addEventListener("click", () => switchMode(true));

  // Keyboard shortcuts
  document.addEventListener("keydown", handleKeyboardShortcuts);
}

// Handle keyboard shortcuts
function handleKeyboardShortcuts(event) {
  // Prevent default behavior if using shortcuts
  switch (event.code) {
    case "Space":
      event.preventDefault();
      if (isTimerMode) {
        if (isTimerRunning) {
          handleStopClick();
        } else {
          handleStartClick();
        }
      } else {
        if (isRunning) {
          stopStopwatch();
        } else {
          startStopwatch();
        }
      }
      break;
    case "KeyR":
      if (event.ctrlKey) {
        event.preventDefault();
        handleResetClick();
      }
      break;
    case "KeyL":
      if (event.ctrlKey && isRunning && !isTimerMode) {
        event.preventDefault();
        recordLap();
      }
      break;
    case "KeyT":
      if (event.ctrlKey) {
        event.preventDefault();
        switchMode(!isTimerMode);
      }
      break;
  }
}

// Create alarm sound programmatically
function createAlarmSound() {
  // Create a more pleasant alarm sound using Web Audio API
  try {
    const audioContext = new (window.AudioContext ||
      window.webkitAudioContext)();

    window.playAlarmSound = function () {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1);
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.2);

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + 0.3
      );

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    };
  } catch (error) {
    console.warn("Web Audio API not supported, using fallback alarm");
    window.playAlarmSound = function () {
      // Fallback: try to play the HTML audio element
      if (alarmSound) {
        alarmSound.currentTime = 0;
        alarmSound
          .play()
          .catch((e) => console.warn("Could not play alarm sound:", e));
      }
    };
  }
}

// Switch between stopwatch and timer modes
function switchMode(timerMode) {
  // Stop any running timers
  if (isRunning || isTimerRunning) {
    handleStopClick();
  }

  // Clear any alarms
  stopAlarm();

  isTimerMode = timerMode;

  // Update UI
  updateModeUI();

  // Reset to default state
  handleResetClick();
}

// Update UI based on current mode
function updateModeUI() {
  if (isTimerMode) {
    // Timer mode
    stopwatchModeBtn.classList.remove("active");
    timerModeBtn.classList.add("active");
    appTitle.textContent = "Countdown Timer";
    timerInput.style.display = "flex";
    timerBtn.style.display = "inline-block";
    lapBtn.style.display = "none";
    millisecondsDisplay.style.display = "none";
  } else {
    // Stopwatch mode
    timerModeBtn.classList.remove("active");
    stopwatchModeBtn.classList.add("active");
    appTitle.textContent = "Digital Stopwatch";
    timerInput.style.display = "none";
    timerBtn.style.display = "none";
    lapBtn.style.display = "inline-block";
    millisecondsDisplay.style.display = "inline";
  }

  updateButtonStates();
}

// Handle start button click (works for both modes)
function handleStartClick() {
  if (isTimerMode) {
    startTimer();
  } else {
    startStopwatch();
  }
}

// Handle stop button click (works for both modes)
function handleStopClick() {
  if (isTimerMode) {
    stopTimer();
  } else {
    stopStopwatch();
  }
}

// Handle reset button click (works for both modes)
function handleResetClick() {
  if (isTimerMode) {
    resetTimer();
  } else {
    resetStopwatch();
  }
}

// Format time into HH:MM:SS format
function formatTime(milliseconds) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    formatted: `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`,
    milliseconds: (milliseconds % 1000).toString().padStart(3, "0"),
  };
}

// Update the time display
function updateTimeDisplay() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;

  const timeData = formatTime(elapsedTime);
  timeDisplay.textContent = timeData.formatted;
  millisecondsDisplay.textContent = `.${timeData.milliseconds}`;
}

// Update button states based on stopwatch state
function updateButtonStates() {
  if (isTimerMode) {
    // Timer mode button states
    if (isTimerRunning) {
      startBtn.disabled = true;
      stopBtn.disabled = false;
      timerBtn.disabled = true;
      timeDisplayContainer.classList.add("running");
    } else {
      startBtn.disabled = timerRemaining <= 0;
      stopBtn.disabled = true;
      timerBtn.disabled = false;
      timeDisplayContainer.classList.remove("running");
    }
    resetBtn.disabled = timerRemaining <= 0 && !isTimerRunning;
  } else {
    // Stopwatch mode button states
    if (isRunning) {
      startBtn.disabled = true;
      stopBtn.disabled = false;
      lapBtn.disabled = false;
      timeDisplayContainer.classList.add("running");
    } else {
      startBtn.disabled = false;
      stopBtn.disabled = true;
      lapBtn.disabled = true;
      timeDisplayContainer.classList.remove("running");
    }
    resetBtn.disabled = elapsedTime === 0 && !isRunning;
  }
}

// Start the stopwatch
function startStopwatch() {
  if (!isRunning) {
    // Calculate the start time, accounting for any previous elapsed time
    startTime = Date.now() - elapsedTime;

    // Start the timer with 10ms intervals for smooth millisecond display
    timerInterval = setInterval(updateTimeDisplay, 10);

    isRunning = true;
    updateButtonStates();

    console.log("Stopwatch started");
  }
}

// Stop/Pause the stopwatch
function stopStopwatch() {
  if (isRunning) {
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
    updateButtonStates();

    console.log("Stopwatch stopped");
  }
}

// Reset the stopwatch
function resetStopwatch() {
  // Stop the timer if it's running
  if (isRunning) {
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
  }

  // Reset all time values
  startTime = 0;
  elapsedTime = 0;
  lapCount = 0;

  // Reset display
  const timeData = formatTime(0);
  timeDisplay.textContent = timeData.formatted;
  millisecondsDisplay.textContent = `.${timeData.milliseconds}`;

  // Clear lap times
  clearLapTimes();

  // Update button states
  updateButtonStates();

  console.log("Stopwatch reset");
}

// Record a lap time
function recordLap() {
  if (isRunning) {
    lapCount++;
    const lapTime = elapsedTime;
    const timeData = formatTime(lapTime);

    // Create lap time element
    const lapElement = document.createElement("div");
    lapElement.className = "lap-time";
    lapElement.innerHTML = `
            <span class="lap-number">Lap ${lapCount}</span>
            <span class="lap-value">${timeData.formatted}.${timeData.milliseconds}</span>
        `;

    // Add to the top of the list (most recent first)
    lapList.insertBefore(lapElement, lapList.firstChild);

    // Show the lap section
    lapTitle.style.display = "block";

    // Add entrance animation
    lapElement.style.opacity = "0";
    lapElement.style.transform = "translateY(-10px)";
    setTimeout(() => {
      lapElement.style.transition = "all 0.3s ease";
      lapElement.style.opacity = "1";
      lapElement.style.transform = "translateY(0)";
    }, 10);

    console.log(
      `Lap ${lapCount} recorded: ${timeData.formatted}.${timeData.milliseconds}`
    );
  }
}

// Clear all lap times
function clearLapTimes() {
  lapList.innerHTML = "";
  lapTitle.style.display = "none";
  lapCount = 0;
}

// ==================== TIMER FUNCTIONS ====================

// Set timer from input values
function setTimer() {
  const hours = parseInt(timerHours.value) || 0;
  const minutes = parseInt(timerMinutes.value) || 0;
  const seconds = parseInt(timerSeconds.value) || 0;

  timerDuration = (hours * 3600 + minutes * 60 + seconds) * 1000;

  if (timerDuration <= 0) {
    alert("Please set a valid time greater than 0");
    return;
  }

  timerRemaining = timerDuration;
  updateTimerDisplay();
  updateButtonStates();

  console.log(`Timer set for ${formatTime(timerDuration).formatted}`);
}

// Start the timer
function startTimer() {
  if (!isTimerRunning && timerRemaining > 0) {
    startTime = Date.now();
    timerInterval = setInterval(updateTimerDisplay, 100);
    isTimerRunning = true;
    updateButtonStates();

    // Remove any alarm classes
    timeDisplayContainer.classList.remove("timer-alarm");

    console.log("Timer started");
  }
}

// Stop the timer
function stopTimer() {
  if (isTimerRunning) {
    clearInterval(timerInterval);
    timerInterval = null;
    isTimerRunning = false;
    updateButtonStates();

    console.log("Timer stopped");
  }
}

// Reset the timer
function resetTimer() {
  // Stop timer if running
  if (isTimerRunning) {
    clearInterval(timerInterval);
    timerInterval = null;
    isTimerRunning = false;
  }

  // Stop alarm
  stopAlarm();

  // Reset timer values
  timerRemaining = 0;

  // Reset display
  const timeData = formatTime(0);
  timeDisplay.textContent = timeData.formatted;

  // Remove visual effects
  timeDisplayContainer.classList.remove(
    "timer-warning",
    "timer-alarm",
    "running"
  );

  updateButtonStates();

  console.log("Timer reset");
}

// Update timer display
function updateTimerDisplay() {
  if (!isTimerRunning) return;

  const currentTime = Date.now();
  const elapsed = currentTime - startTime;
  timerRemaining = Math.max(0, timerDuration - elapsed);

  const timeData = formatTime(timerRemaining);
  timeDisplay.textContent = timeData.formatted;

  // Visual feedback based on remaining time
  const percentage = (timerRemaining / timerDuration) * 100;

  if (timerRemaining <= 0) {
    // Timer finished
    stopTimer();
    startAlarm();
    timeDisplayContainer.classList.add("timer-alarm");
    timeDisplay.textContent = "00:00:00";
  } else if (percentage <= 10) {
    // Last 10% - urgent warning
    timeDisplayContainer.classList.add("timer-warning");
  } else {
    timeDisplayContainer.classList.remove("timer-warning");
  }
}

// Start alarm when timer reaches zero
function startAlarm() {
  console.log("Timer finished! Starting alarm...");

  // Play alarm sound repeatedly
  if (window.playAlarmSound) {
    window.playAlarmSound();
    alarmInterval = setInterval(() => {
      window.playAlarmSound();
    }, 1000);
  }

  // Auto-stop alarm after 30 seconds
  setTimeout(() => {
    stopAlarm();
  }, 30000);

  // Show notification if possible
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Timer Finished!", {
      body: "Your countdown timer has reached zero.",
      icon: "⏰",
    });
  } else if ("Notification" in window && Notification.permission !== "denied") {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        new Notification("Timer Finished!", {
          body: "Your countdown timer has reached zero.",
          icon: "⏰",
        });
      }
    });
  }
}

// Stop alarm
function stopAlarm() {
  if (alarmInterval) {
    clearInterval(alarmInterval);
    alarmInterval = null;
  }
  timeDisplayContainer.classList.remove("timer-alarm", "timer-warning");
}

// Toggle between light and dark themes
function toggleTheme() {
  isDarkTheme = !isDarkTheme;
  document.body.classList.toggle("dark-theme");

  // Update theme toggle button
  themeToggle.textContent = isDarkTheme ? "☀️" : "🌙";

  // Save theme preference
  localStorage.setItem("darkTheme", isDarkTheme);

  console.log(`Theme switched to ${isDarkTheme ? "dark" : "light"} mode`);
}

// Add some error handling and performance optimization
function handleError(error, context) {
  console.error(`Error in ${context}:`, error);
  // In a production app, you might want to show user-friendly error messages
}

// Cleanup function for when the page is unloaded
function cleanup() {
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  if (alarmInterval) {
    clearInterval(alarmInterval);
  }
}

// Initialize the app when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", initializeApp);

// Cleanup when the page is unloaded
window.addEventListener("beforeunload", cleanup);

// Export functions for testing (if needed)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    formatTime,
    startStopwatch,
    stopStopwatch,
    resetStopwatch,
    recordLap,
    toggleTheme,
    switchMode,
    setTimer,
    startTimer,
    stopTimer,
    resetTimer,
  };
}
