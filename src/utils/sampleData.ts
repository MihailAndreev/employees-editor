import { v4 as uuidv4 } from 'uuid';
import type { Department, Employee } from '../types/models';

// Generate sample departments
export const generateSampleDepartments = (): Department[] => {
  const engineeringId = uuidv4();
  const salesId = uuidv4();
  const hrId = uuidv4();
  const marketingId = uuidv4();

  return [
    {
      id: engineeringId,
      name: 'Engineering',
      description: 'Software development and technical infrastructure',
    },
    {
      id: salesId,
      name: 'Sales',
      description: 'Customer acquisition and relationship management',
    },
    {
      id: hrId,
      name: 'Human Resources',
      description: 'Employee management and company culture',
    },
    {
      id: marketingId,
      name: 'Marketing',
      description: 'Brand promotion and customer engagement',
    },
  ];
};

// Generate sample employees
export const generateSampleEmployees = (departments: Department[]): Employee[] => {
  const engineering = departments.find(d => d.name === 'Engineering');
  const sales = departments.find(d => d.name === 'Sales');
  const hr = departments.find(d => d.name === 'Human Resources');
  const marketing = departments.find(d => d.name === 'Marketing');

  // Create some employees that will be managers
  const johnId = uuidv4();
  const susiId = uuidv4();
  const mikeId = uuidv4();
  const emilyId = uuidv4();
  const alexId = uuidv4();
  const davidId = uuidv4();
  const sarahId = uuidv4();
  const janeId = uuidv4();
  const bobId = uuidv4();
  const charlieId = uuidv4();

  return [
    // Engineering team
    {
      id: johnId,
      name: 'John Smith',
      jobTitle: 'Engineering Manager',
      departmentId: engineering?.id,
      email: 'john.smith@company.com',
      phone: '555-0101',
    },
    {
      id: alexId,
      name: 'Alex Johnson',
      jobTitle: 'Senior Software Engineer',
      departmentId: engineering?.id,
      email: 'alex.johnson@company.com',
      phone: '555-0102',
      managerId: johnId,
    },
    {
      id: davidId,
      name: 'David Lee',
      jobTitle: 'Software Engineer',
      departmentId: engineering?.id,
      email: 'david.lee@company.com',
      phone: '555-0103',
      managerId: johnId,
    },

    // Sales team
    {
      id: susiId,
      name: 'Susie Brown',
      jobTitle: 'Sales Director',
      departmentId: sales?.id,
      email: 'susie.brown@company.com',
      phone: '555-0201',
    },
    {
      id: sarahId,
      name: 'Sarah Williams',
      jobTitle: 'Sales Representative',
      departmentId: sales?.id,
      email: 'sarah.williams@company.com',
      phone: '555-0202',
      managerId: susiId,
    },
    {
      id: janeId,
      name: 'Jane Taylor',
      jobTitle: 'Account Executive',
      departmentId: sales?.id,
      email: 'jane.taylor@company.com',
      phone: '555-0203',
      managerId: susiId,
    },

    // HR Team
    {
      id: mikeId,
      name: 'Mike White',
      jobTitle: 'HR Manager',
      departmentId: hr?.id,
      email: 'mike.white@company.com',
      phone: '555-0301',
    },
    {
      id: bobId,
      name: 'Bob Harris',
      jobTitle: 'HR Specialist',
      departmentId: hr?.id,
      email: 'bob.harris@company.com',
      phone: '555-0302',
      managerId: mikeId,
    },

    // Marketing team
    {
      id: emilyId,
      name: 'Emily Davis',
      jobTitle: 'Marketing Manager',
      departmentId: marketing?.id,
      email: 'emily.davis@company.com',
      phone: '555-0401',
    },
    {
      id: charlieId,
      name: 'Charlie Martin',
      jobTitle: 'Marketing Coordinator',
      departmentId: marketing?.id,
      email: 'charlie.martin@company.com',
      phone: '555-0402',
      managerId: emilyId,
    },
  ];
};

export const SAMPLE_DEPARTMENTS = generateSampleDepartments();
export const SAMPLE_EMPLOYEES = generateSampleEmployees(SAMPLE_DEPARTMENTS);
