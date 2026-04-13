export interface Department {
  id: string;
  name: string;
  description: string;
  managerId?: string; // Optional reference to an Employee id
}

export interface Employee {
  id: string;
  name: string;
  jobTitle: string;
  departmentId?: string; // Optional reference to a Department id
  email?: string;
  phone?: string;
  managerId?: string; // Optional reference to another Employee id
}

export type EmployeeWithDepartment = Employee & {
  department?: Department;
  manager?: Employee;
};

export type DepartmentWithManager = Department & {
  manager?: Employee;
};
