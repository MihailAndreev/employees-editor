import type { Department, Employee } from '../types/models';

const DEPARTMENTS_KEY = 'employees-editor:departments';
const EMPLOYEES_KEY = 'employees-editor:employees';

// Department operations
export const getDepartments = (): Department[] => {
  try {
    const data = localStorage.getItem(DEPARTMENTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading departments from localStorage:', error);
    return [];
  }
};

export const saveDepartments = (departments: Department[]): void => {
  try {
    localStorage.setItem(DEPARTMENTS_KEY, JSON.stringify(departments));
  } catch (error) {
    console.error('Error saving departments to localStorage:', error);
  }
};

export const addDepartment = (department: Department): void => {
  const departments = getDepartments();
  departments.push(department);
  saveDepartments(departments);
};

export const updateDepartment = (id: string, department: Partial<Department>): void => {
  const departments = getDepartments();
  const index = departments.findIndex(d => d.id === id);
  if (index !== -1) {
    departments[index] = { ...departments[index], ...department };
    saveDepartments(departments);
  }
};

export const deleteDepartment = (id: string): void => {
  const departments = getDepartments().filter(d => d.id !== id);
  saveDepartments(departments);
  
  // Remove department reference from all employees
  const employees = getEmployees();
  const updatedEmployees = employees.map(emp => 
    emp.departmentId === id ? { ...emp, departmentId: undefined } : emp
  );
  saveEmployees(updatedEmployees);
};

// Employee operations
export const getEmployees = (): Employee[] => {
  try {
    const data = localStorage.getItem(EMPLOYEES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading employees from localStorage:', error);
    return [];
  }
};

export const saveEmployees = (employees: Employee[]): void => {
  try {
    localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
  } catch (error) {
    console.error('Error saving employees to localStorage:', error);
  }
};

export const addEmployee = (employee: Employee): void => {
  const employees = getEmployees();
  employees.push(employee);
  saveEmployees(employees);
};

export const updateEmployee = (id: string, employee: Partial<Employee>): void => {
  const employees = getEmployees();
  const index = employees.findIndex(e => e.id === id);
  if (index !== -1) {
    employees[index] = { ...employees[index], ...employee };
    saveEmployees(employees);
  }
};

export const deleteEmployee = (id: string): void => {
  const employees = getEmployees().filter(e => e.id !== id);
  
  // Remove employee from manager references in other employees
  const updatedEmployees = employees.map(emp => 
    emp.managerId === id ? { ...emp, managerId: undefined } : emp
  );
  saveEmployees(updatedEmployees);
  
  // Remove employee from department manager references
  const departments = getDepartments();
  const updatedDepartments = departments.map(dept => 
    dept.managerId === id ? { ...dept, managerId: undefined } : dept
  );
  saveDepartments(updatedDepartments);
};

// Utility functions
export const getDepartmentById = (id: string): Department | undefined => {
  return getDepartments().find(d => d.id === id);
};

export const getEmployeeById = (id: string): Employee | undefined => {
  return getEmployees().find(e => e.id === id);
};

export const getEmployeesByDepartment = (departmentId: string): Employee[] => {
  return getEmployees().filter(e => e.departmentId === departmentId);
};

export const clearAllData = (): void => {
  localStorage.removeItem(DEPARTMENTS_KEY);
  localStorage.removeItem(EMPLOYEES_KEY);
};

export const initializeData = (departments: Department[], employees: Employee[]): void => {
  if (getDepartments().length === 0 && getEmployees().length === 0) {
    saveDepartments(departments);
    saveEmployees(employees);
  }
};
