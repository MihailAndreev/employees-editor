# Employees Editor - Copilot Instructions

## Project Setup Complete

This is a modern React TypeScript application for managing employees and departments with local storage persistence and an advanced UI with modals and search filtering.

### Technology Stack
- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Framework**: Bootstrap 5 with React Bootstrap
- **State Management**: React Hooks with custom hooks
- **Icons**: React Icons (Feather icons)
- **Notifications**: React Hot Toast
- **Utilities**: UUID for unique ID generation

### Project Structure
```
src/
├── components/          # Reusable React components
│   ├── DepartmentForm.tsx           # Department add/edit form with modal
│   ├── DepartmentList.tsx           # Department list table
│   ├── EmployeeForm.tsx             # Employee add/edit form with modal
│   ├── EmployeeList.tsx             # Employee list table
│   ├── ChooseEmployeeModal.tsx      # Employee selection with search
│   ├── ChooseDepartmentModal.tsx    # Department selection with search
│   ├── DeleteConfirmModal.tsx       # Delete confirmation dialog
│   ├── Footer.tsx                   # Application footer
│   └── ToastMessage.tsx             # Toast notification component
├── hooks/              # Custom React hooks
│   └── useAppData.ts               # App data management hook
├── types/              # TypeScript type definitions
│   └── models.ts                   # Data models (Department, Employee)
├── utils/              # Utility functions
│   ├── localStorage.ts             # Local storage with cascade delete
│   └── sampleData.ts               # Sample data generation
├── App.tsx            # Main App component with layout
├── App.css            # App styling (animations, gradients, layouts)
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

### Data Models

**Department**
- id: string (UUID)
- name: string
- description: string
- managerId?: string (optional Employee reference)

**Employee**
- id: string (UUID)
- name: string
- jobTitle: string
- departmentId?: string (optional Department reference)
- email?: string
- phone?: string
- managerId?: string (optional Manager reference)

### Application Features

✅ **Advanced Layout**: Header navbar with two tabs (Departments | Employees) and footer
✅ **Departments Tab**: List all departments with count of employees, full CRUD operations
✅ **Employees Tab**: List all employees with full details, contact info, and CRUD operations
✅ **Modal Forms**: Add/Edit operations using modal dialogs
✅ **Delete Confirmation**: Professional delete confirmation modal with dependency warnings
✅ **Advanced Selection**: "Choose Employee" and "Choose Department" modals with search filters
✅ **Cascade Delete**: When deleting entities, dependent references are automatically cleared
✅ **Local Storage Persistence**: All data stored in browser's localStorage
✅ **Type-Safe**: Full TypeScript support with proper typing
✅ **Modern Responsive UI**: Bootstrap 5 with responsive design and animations
✅ **Icons & Animations**: Feather icons with smooth transitions and hover effects
✅ **Toast Notifications**: User feedback with React Hot Toast
✅ **Form Validation**: Client-side validation with error messages
✅ **Sample Data**: Pre-loaded with realistic sample data for testing
✅ **Manager Relationships**: Support for employee manager assignments
✅ **Department Management**: Full CRUD operations for departments

### Development Commands

**Start Development Server**
```bash
npm run dev
```
Runs Vite in development mode with hot module replacement.

**Build for Production**
```bash
npm run build
```
Creates an optimized production build.

**Preview Production Build**
```bash
npm run preview
```
Locally preview the production build.

**Lint Code**
```bash
npm run lint
```
Run ESLint to check code quality.

### UI Components Overview

#### Header/Navigation
- Sticky navbar with dark gradient background
- Brand icon and app name
- Tab navigation (Departments | Employees)
- Responsive design

#### Departments Tab
- Table showing all departments
- Columns: Name, Description, Manager, Employee Count
- Add button opens new department form
- Edit button opens department edit form
- Delete button opens delete confirmation modal
- Manager selection uses "Choose Employee" modal with search

#### Employees Tab
- Table showing all employees with responsive scrolling
- Columns: Name, Job Title, Department, Manager, Contact (Email/Phone)
- Add button opens new employee form
- Edit button opens employee edit form
- Delete button opens delete confirmation modal
- Department selection uses "Choose Department" modal with search
- Manager selection uses "Choose Employee" modal with search

#### Modal Dialogs

**DepartmentForm Modal**
- Name (required)
- Description (required)
- Manager (optional) - "Choose Employee" modal with search

**EmployeeForm Modal**
- Name (required)
- Job Title (required)
- Department (optional) - "Choose Department" modal with search
- Email (optional)
- Phone (optional)
- Manager (optional) - "Choose Employee" modal with search

**Choose Employee Modal**
- Search input with auto-focus
- Filtered list of employees
- Shows name and job title
- Click to select or cancel

**Choose Department Modal**
- Search input with auto-focus
- Filtered list of departments
- Shows name and description
- Click to select or cancel

**Delete Confirmation Modal**
- Warning alert with entity name
- Message explaining what will be deleted
- Note about dependent entities
- Confirm or cancel buttons

#### Footer
- Dark background with company branding
- Three column layout with features and technology info
- Copyright and credits section
- Responsive design

### Code Quality Guidelines

- Keep components focused with single responsibility principle
- Use custom hooks for shared logic (`useAppData`)
- Implement proper error handling and validation
- Follow React best practices and hooks rules
- Use TypeScript for type safety
- Keep styling in separate CSS files
- Use semantic HTML elements
- Implement responsive design with Bootstrap utilities

### Cascade Delete Behavior

When deleting entities:
- **Deleting a Department**: All employees in the department keep other info but lose department assignment
- **Deleting an Employee**: 
  - Removed from manager references in other employees
  - Removed from department manager references
  - All dependent data automatically cleared

### Sample Data

The application comes pre-loaded with sample data including:
- 4 Departments (Engineering, Sales, HR, Marketing)
- 10 Employees across departments with manager relationships
- All employees have assigned departments and contact information

Data persists in browser localStorage and can be reset by clearing browser data.

### Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

Requires JavaScript enabled and localStorage support.

### Performance

- Optimized builds with Vite (~88KB gzipped)
- Smooth animations and transitions
- Efficient state management with custom hooks
- Minimal external dependencies
- Responsive design adapts to all screen sizes

### Future Enhancements

Consider adding:
- Search and filtering functionality across tables
- Export/import data (CSV/JSON)
- Advanced employee hierarchy visualization
- Role-based access control
- Multi-user synchronization
- Backend API integration
- Bulk operations
- Employee photos/avatars
