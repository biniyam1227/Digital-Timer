# ⏱ React Digital Timer Application

## 📌 Project Overview

The React Digital Timer is a simple and modern web application developed using React.js. It allows users to start, stop, and reset a digital timer.

This project was developed as part of learning React Hooks, particularly `useState()` and `useEffect()`.

## 🚀 Features

- **Start Timer:** Starts counting seconds automatically.
- **Stop Timer:** Stops the timer.
- **Reset Timer:** Resets the timer to zero.
- **Digital Display:** Displays time in HH:MM:SS format.
- **Timer Status:** Shows whether the timer is running or stopped.
- **Responsive Design:** Works on desktop, tablet, and mobile devices.
- **Modern UI:** Includes a dark background, glass-style card, and colorful buttons.

## 🛠 Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application functionality |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| Vite | Development environment |

## 📂 Project Structure

```text
digital-timer/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd digital-timer
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## ⚛️ React Concepts Practiced

### 1. useState()

Used to manage timer values and running status.

```jsx
const [seconds, setSeconds] = useState(0);
const [isRunning, setIsRunning] = useState(false);
```

### 2. useEffect()

Used to execute the timer whenever the running status changes.

```jsx
useEffect(() => {
  if (!isRunning) return;

  const timer = setInterval(() => {
    setSeconds(prev => prev + 1);
  }, 1000);

  return () => clearInterval(timer);
}, [isRunning]);
```

### 3. Cleanup Function

Used to clear the interval and prevent multiple timers from running simultaneously.

```jsx
return () => clearInterval(timer);
```

## 🎯 How to Use

1. Click **Start** to begin counting.
2. Click **Stop** to pause the timer.
3. Click **Reset** to return the timer to zero.
4. Check the status indicator to see whether the timer is running.

## 📚 Learning Objectives

After completing this project, learners should understand:

- How to create React functional components.
- How to use React Hooks.
- How to manage state using `useState()`.
- How to handle side effects using `useEffect()`.
- How to work with JavaScript `setInterval()`.
- How to clean up side effects.
- How to create responsive user interfaces using CSS.

## 👨‍💻 Author

Biniyam Worku

React.js Beginner Developer

## 📄 License

This project is open-source and available for educational and learning purposes.