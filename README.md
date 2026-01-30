# Interactive Playground for Lodash Debounce and Throttle

A production-grade React application designed to visually demonstrate, test, and understand the difference between **Debounce** and **Throttle** functions using Lodash. This project is fully containerized and includes strict runtime health verifications.

## 🚀 Features

### 1. Interactive Control Panel
- **Mode Selection**: Switch instantly between `None` (no limiting), `Debounce`, and `Throttle` modes.
- **Dynamic Settings**: Adjust the delay (ms) in real-time using a precision slider (0ms - 2000ms).
- **Reset Functionality**: Instantly clear all state, logs, and charts to start a fresh test session.

### 2. Real-Time Visualization & Logging
- **Log Panel**: View a chronological list of "Raw Input" events vs. actual "Function Executed" events.
- **Visual Chart**: A `Recharts` scatter plot visualizing the timing difference between user input and execution.
- **Educational Mode**: Context-aware explanations appear based on the selected mode to help users understand the underlying concepts.

### 3. Developer & QA Tools
- **Automated Testing Hook**: a global `window.getChartData()` method is exposed for Playwright/Selenium integration.
- **Dockerized**: specific healthchecks using `curl` ensure the container is truly ready before serving traffic.

---

## 🛠️ Setup & Installation

### Option 1: Docker (Recommended)
This project is configured for a robust Docker deployment with health monitoring.

1. **Verify Environment**:
   Ensure you have Docker and Docker Compose installed.

2. **Run the Application**:
   ```bash
   docker-compose up --build -d
   ```

3. **Access the App**:
   - URL: `http://localhost:3000`
   - Health Status: The container includes a `HEALTHCHECK` instruction that verifies availability via `curl`.

4. **Stop the Application**:
   ```bash
   docker-compose down
   ```

### Option 2: Local Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Dev Server**:
   ```bash
   npm run dev
   ```
   *Note: Local dev usually runs on port 5173 by default.*

---

## 🧪 Testing Guide

This project is built to be audited. Use the following methods to verify functionality:

### Manual Verification
| Test Case | Interaction | Expectation |
| :--- | :--- | :--- |
| **Pass-through** | Select **None**. Type "abc". | 3 Raw logs, 3 Executed logs. Immediate execution. |
| **Debounce** | Select **Debounce** (500ms). Type "test" quickly. | Multiple Raw logs. **Single** Executed log appears 500ms *after* typing stops. |
| **Throttle** | Select **Throttle** (1000ms). Type continuously. | Multiple Raw logs. Executed logs appear effectively once every 1 second. |

### Automated Verification
For integration testing, access the internal event history via the browser console:

```javascript
// Returns object with event history arrays
const data = window.getChartData();

console.log(data.rawEvents);      // [{ time: 123456789, value: 'a' }, ...]
console.log(data.executedEvents); // [{ time: 123456900, value: 'a' }, ...]
```

---

## 📂 Project Structure

```
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── ControlPanel.jsx       # Inputs, sliders, mode switching
│   │   ├── EducationalPanel.jsx   # Dynamic explanations
│   │   ├── LogPanel.jsx           # Raw vs Executed log display
│   │   └── VisualizationPanel.jsx # Recharts visualization
│   ├── App.jsx             # Main state and Debounce/Throttle logic
│   └── main.jsx            # Entry point
├── Dockerfile              # Multi-stage build with curl healthcheck
├── docker-compose.yml      # Orchestration with port 3000 mapping
├── .env.example            # Environment template
└── README.md               # Documentation
```
