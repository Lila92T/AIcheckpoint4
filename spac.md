# TaskFlow Todo App - spec.md

## Project Overview

TaskFlow is a modern, responsive Todo List web application built using HTML, CSS, and JavaScript. It allows users to efficiently manage daily tasks with a clean UI and persistent storage using the browser's localStorage.

---

## Core Features

- Add new tasks
- Mark tasks as completed
- Delete individual tasks
- Filter tasks (All / Pending / Completed)
- Clear all completed tasks
- Persistent data storage using localStorage
- Responsive design for mobile and desktop devices

---

## User Interface Components

### Header Section

- App title: TaskFlow
- Subtitle description

### Task Input Section

- Text input field for entering tasks
- Add Task button

### Stats & Filter Bar

- Total tasks counter
- Pending tasks counter
- Filter buttons:
  - All
  - Pending
  - Completed

### Task List

- Dynamically rendered list of tasks
- Each task includes:
  - Checkbox (mark complete)
  - Task text
  - Delete button

### Footer Section

- Clear Completed button

---

## Data Structure

Each task is stored as an object:

```javascript id="taskdata001"
{
  id: Number,        // unique timestamp ID
  text: String,      // task description
  completed: Boolean  // completion status
}
```

---

## Core JavaScript Functions

### addNewTask()

Creates and adds a new task to the list.

### renderTasks()

Displays tasks based on the selected filter.

### toggleTaskCompletion()

Marks a task as completed or pending.

### deleteTaskById()

Removes a specific task from the list.

### clearCompletedTasks()

Deletes all completed tasks.

### setFilter()

Controls which tasks are displayed (All / Pending / Completed).

### saveToLocalStorage()

Saves tasks in browser storage.

### loadFromLocalStorage()

Loads saved tasks when the app starts.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- LocalStorage API
- Font Awesome Icons
- Google Fonts (Inter)

---

## Future Improvements

- Dark mode toggle
- Drag and drop task sorting
- Due dates and reminders
- Task categories or tags
- Search and filter bar enhancement
