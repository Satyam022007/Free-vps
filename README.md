# React Todo App

A modern, beautiful Todo application built with React and Vite. Features a clean design with gradient backgrounds, smooth animations, and full functionality for managing your daily tasks.

## Features

✨ **Modern UI Design**
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Responsive design for all devices
- Clean, minimalist interface

🚀 **Full Todo Functionality**
- Add new todos
- Mark todos as complete/incomplete
- Edit todos inline (double-click or use edit button)
- Delete individual todos
- Filter todos by status (All, Active, Completed)
- Clear all completed todos at once
- Persistent storage with localStorage

📱 **User Experience**
- Keyboard shortcuts (Enter to save, Escape to cancel)
- Visual feedback for all interactions
- Accessibility features with proper ARIA labels
- Real-time todo counters
- Creation timestamps for each todo

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Adding Todos**: Type in the input field and press Enter or click the + button
2. **Completing Todos**: Click the circle button next to any todo to mark it complete
3. **Editing Todos**: Double-click on any todo text or use the edit button (✏️)
4. **Deleting Todos**: Click the delete button (🗑️) next to any todo
5. **Filtering**: Use the All/Active/Completed buttons to filter your view
6. **Clearing Completed**: Use the "Clear Completed" button when you have completed todos

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features
- **localStorage** - Data persistence

## Project Structure

```
src/
├── components/
│   ├── AddTodo.jsx      # Input form for new todos
│   ├── FilterButtons.jsx # Filter and stats display
│   ├── TodoItem.jsx     # Individual todo item
│   └── TodoList.jsx     # List container for todos
├── App.jsx              # Main application component
├── App.css              # Application styles
├── main.jsx            # React entry point
└── index.css           # Global styles
```

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

## License

This project is open source and available under the MIT License.