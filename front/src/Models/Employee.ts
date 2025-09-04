import type {Department} from "./Department.ts";

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  startDate: string;
  departmentId: number;
  department: Department;
  dateOfBirth: string;
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

export interface  EmployeeCreation {
  firstName: string;
  lastName: string;
  startDate: string;
  departmentId: number;
  dateOfBirth: string;
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}