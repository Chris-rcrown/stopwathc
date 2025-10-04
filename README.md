# Digital Stopwatch & Timer Application

A fully functional stopwatch and countdown timer application built with HTML, CSS, and JavaScript featuring a modern, responsive design with both light and dark themes, sound alerts, and dual functionality.

## 🚀 Features

### Core Features
- **Dual Mode Operation**: Switch between Stopwatch and Timer modes
- **Digital Display**: Shows time in HH:MM:SS format with milliseconds (stopwatch)
- **Start/Stop/Reset Controls**: Full control over timing functions
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, centered layout with hover effects and animations

### Stopwatch Features
- **Precise Timing**: Millisecond accuracy with smooth display updates
- **Lap Times**: Record and display split times with lap counter
- **Continuous Operation**: Can run indefinitely

### Timer Features ⭐ NEW
- **Countdown Timer**: Set custom hours, minutes, and seconds
- **Visual Alerts**: Warning animations when time is running low
- **Sound Alarms**: Audible notification when timer reaches zero
- **Auto-Stop**: Alarm automatically stops after 30 seconds
- **Browser Notifications**: Desktop notifications when timer completes

### Bonus Features
- **Dark/Light Theme Toggle**: Switch between themes with saved preference
- **Keyboard Shortcuts**: 
  - `Spacebar`: Start/Stop (both modes)
  - `Ctrl+R`: Reset
  - `Ctrl+L`: Record Lap (stopwatch mode only)
  - `Ctrl+T`: Switch between Timer/Stopwatch modes
- **Visual Feedback**: Running animations and warning states
- **Local Storage**: Theme preference saved between sessions
- **Audio Support**: Web Audio API with fallback for alarm sounds

## 🎮 How to Use

### Mode Selection
1. **Switch Modes**: Click "Stopwatch" or "Timer" buttons at the top to switch between modes
2. **Keyboard Shortcut**: Press `Ctrl+T` to quickly toggle between modes

### Stopwatch Mode
1. **Start**: Click the "Start" button to begin timing
2. **Stop**: Click the "Stop" button to pause the timer
3. **Reset**: Click the "Reset" button to set time back to 00:00:00
4. **Lap**: Click the "Lap" button while running to record split times

### Timer Mode ⏰
1. **Set Time**: Enter hours, minutes, and seconds in the input fields
2. **Set Timer**: Click "Set Timer" to confirm your time setting
3. **Start**: Click "Start" to begin countdown
4. **Stop**: Click "Stop" to pause the countdown
5. **Reset**: Click "Reset" to clear the timer
6. **Alarm**: When timer reaches zero, an alarm will sound and visual alerts will appear

### Theme Toggle
- Click the moon/sun icon in the top-right corner to switch between light and dark themes
- Your preference is automatically saved

### Keyboard Shortcuts
- Press `Spacebar` to start/stop the timer (works in both modes)
- Press `Ctrl+R` to reset the timer
- Press `Ctrl+L` to record a lap time (stopwatch mode only)
- Press `Ctrl+T` to switch between Timer and Stopwatch modes

## 🏗️ Technical Implementation

### HTML Structure
- Semantic HTML5 with proper accessibility considerations
- Flexbox layout for responsive design
- Separate display areas for time, controls, and lap times

### CSS Features
- CSS Custom Properties (variables) for theming
- Flexbox and Grid for responsive layouts
- Smooth animations and transitions
- Mobile-first responsive design
- CSS shadows and gradients for modern appearance

### JavaScript Functionality
- Precise timing using `Date.now()` and `setInterval()`
- Dual-mode operation (Stopwatch and Timer)
- State management for both timer types
- Web Audio API for alarm sounds with fallback
- Browser notification support
- Local storage for theme persistence
- Event delegation and keyboard shortcuts
- Error handling and performance optimization
- Visual feedback system with CSS animations

## 🔊 Sound Features

The timer includes sophisticated sound alerts:

### Alarm System
- **Web Audio API**: Primary method for generating alarm tones
- **Fallback Support**: HTML5 audio element as backup
- **Auto-Stop**: Alarm automatically stops after 30 seconds
- **Repeated Alerts**: Sound plays every second while alarm is active

### Browser Notifications
- **Desktop Notifications**: Shows when timer completes (with permission)
- **Cross-Platform**: Works on all modern browsers
- **Non-Intrusive**: Only requests permission when needed

## 📱 Responsive Design

The stopwatch is fully responsive and includes:
- **Desktop** (>768px): Full-size layout with all features
- **Tablet** (481px-768px): Medium-size layout with adjusted spacing
- **Mobile** (<480px): Stacked layout optimized for touch

## 🎨 Theme Support

### Light Theme
- Clean white background with subtle shadows
- Blue accent colors for highlights
- Professional appearance for daytime use

### Dark Theme
- Dark background with light text
- Consistent color scheme throughout
- Reduced eye strain for low-light environments

## 🔧 Files Structure

```
stopwathc/
├── index.html      # Main HTML structure
├── style.css       # Complete styling and themes
├── index.js        # JavaScript functionality
└── README.md       # This documentation
```

## 🚀 Getting Started

1. Download or clone all files to a folder
2. Open `index.html` in any modern web browser
3. Start using the stopwatch immediately!

No additional setup or dependencies required.

## 🌟 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- All modern browsers with ES6 support

## 💡 Future Enhancements

Potential improvements for future versions:
- Multiple simultaneous timers
- Custom alarm sounds and tones
- Timer presets for common intervals
- Export lap times to CSV
- Voice announcements
- Custom timer intervals
- Pomodoro timer functionality
- PWA (Progressive Web App) support
- Integration with calendar apps

---

**Author**: AI Assistant  
**Version**: 2.0 (with Timer & Sound Alerts)  
**Last Updated**: October 2025