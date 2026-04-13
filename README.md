# Employees Editor

A modern React TypeScript application for managing employees and departments with local storage persistence.

## 🎯 Features

- **Modular Component Architecture** - Small, focused components with single responsibility principle
- **Local Storage Persistence** - All data stored in browser's localStorage
- **Type-Safe** - Full TypeScript support with proper typing
- **Modern Responsive UI** - Bootstrap 5 with responsive design
- **Icons & Animations** - Feather icons with smooth animations
- **Toast Notifications** - User feedback with React Hot Toast
- **Form Validation** - Client-side validation with error messages
- **Sample Data** - Pre-loaded with realistic sample data for testing
- **Manager Relationships** - Support for employee manager assignments
- **Department Management** - Full CRUD operations for departments

## 🛠 Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Library**: Bootstrap 5 with React Bootstrap
- **Icons**: React Icons (Feather icons)
- **Notifications**: React Hot Toast
- **Utilities**: UUID for unique ID generation
- **State Management**: React Hooks with custom hooks

## 📦 Getting Started

### Prerequisites
- Node.js 16+ (LTS recommended)
- npm or yarn

### Installation

1. Clone or navigate to the project directory
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

## 📚 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── DepartmentForm.tsx      # Department add/edit form
│   ├── DepartmentList.tsx      # Department list and management
│   ├── EmployeeForm.tsx        # Employee add/edit form
│   ├── EmployeeList.tsx        # Employee list and management
│   └── ToastMessage.tsx        # Toast notification component
├── hooks/              # Custom React hooks
│   └── useAppData.ts           # App data management hook
├── types/              # TypeScript type definitions
│   └── models.ts               # Data models (Department, Employee)
├── utils/              # Utility functions
│   ├── localStorage.ts         # Local storage operations
│   └── sampleData.ts           # Sample data generation
├── App.tsx            # Main app component with routing/tabs
├── App.css            # App styling (animations, gradients)
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## 🗄 Data Models

### Department
```typescript
interface Department {
  id: string;           // UUID
  name: string;         // Department name
  description: string;  // Department description
  managerId?: string;   // Optional reference to manager (Employee id)
}
```

### Employee
```typescript
interface Employee {
  id: string;           // UUID
  name: string;         // Employee name
  jobTitle: string;     // Job title
  departmentId?: string;// Optional reference to department
  email?: string;       // Contact email
  phone?: string;       // Contact phone
  managerId?: string;   // Optional reference to manager (Employee id)
}
```

## 📋 Sample Data

The application comes pre-loaded with sample data:
- **4 Departments**: Engineering, Sales, HR, Marketing
- **10 Employees** across departments with manager relationships
- All employees have assigned departments and contact information

Data persists in browser localStorage and can be reset by clearing browser data.

## 🚀 Development Commands

### Start Development Server
```bash
npm run dev
```
Runs Vite in development mode with hot module replacement (HMR).

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist/` folder.

### Preview Production Build
```bash
npm run preview
```
Locally preview the production build.

### Lint Code
```bash
npm run lint
```
Run ESLint to check code quality.

## 💻 Development Guidelines

### Component Guidelines
- Keep components small and focused with a single responsibility
- Use TypeScript for all components
- Export components as named exports
- Use custom hooks (`useAppData`) for shared logic
- Implement proper error handling and validation

### Styling
- Use Bootstrap classes for layout and structure
- Bootstrap CSS is imported in App.tsx
- Custom CSS in separate `.css` files
- Use CSS animations in App.css
- Mobile-first responsive design

### State Management
- Use React Hooks (useState, useCallback, useEffect)
- Custom hook `useAppData` for centralized app data
- Local storage auto-sync with `localStorage.ts`

### TypeScript
- Use type-only imports: `import type { ... }`
- Define interfaces in `types/models.ts`
- Avoid `any` types

## 🎨 User Interface

### Navigation
- Top navbar with Departments and Employees tabs
- Sticky navigation at top
- Dark gradient background

### Departments Tab
- List of departments with count of employees
- Add new department button
- Edit/delete department actions
- Manager assignment

### Employees Tab
- List of employees with full details
- Contact information (email, phone)
- Department assignment
- Manager assignment
- Add new employee button
- Edit/delete employee actions

### Forms
- Modal dialogs for add/edit operations
- Form validation with error messages
- Cancel and Save buttons

### Notifications
- Toast notifications for success/error messages
- Positioned top-right
- Auto-dismiss after 4 seconds

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

Requires JavaScript enabled and localStorage support.

## ⚡ Performance

- Optimized builds with Vite
- Minimal bundle size (~85KB gzipped)
- Efficient state management with custom hooks
- CSS animations for smooth interactions
- Lazy component loading where applicable

## 📝 Local Storage

Data is persisted in browser localStorage with these keys:
- `employees-editor:departments` - Department data
- `employees-editor:employees` - Employee data

To reset all data, clear browser localStorage.

## 🔄 API Reference

### useAppData Hook

```typescript
const {
  departments,      // Department[]
  employees,        // Employee[]
  isLoading,        // boolean
  addDepartment,    // (dept: Department) => void
  updateDepartment, // (id: string, updates: Partial<Department>) => void
  deleteDepartment, // (id: string) => void
  addEmployee,      // (emp: Employee) => void
  updateEmployee,   // (id: string, updates: Partial<Employee>) => void
  deleteEmployee,   // (id: string) => void
} = useAppData();
```

## 🚧 Future Enhancements

- Search and filtering functionality
- Export/import data (CSV/JSON)
- Employee hierarchy visualization
- Role-based access control
- Multi-user synchronization
- Backend API integration
- Advanced reporting and analytics

## 📄 License

This project is open source and available for educational and development purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this project. Follow the code quality guidelines and keep components modular and maintainable.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
