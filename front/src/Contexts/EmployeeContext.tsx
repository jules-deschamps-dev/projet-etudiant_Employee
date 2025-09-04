import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type {Employee, EmployeeCreation} from "../Models/Employee.ts";
import {deleteDataFromApi, fetchDataFromApi, postDataToApi} from "../Services/ApiService.ts";

type EmployeesContextType = {
  employees: Employee[] | null;
  loading: boolean;
  firstRender: boolean;
  error: string | null;
  addEmployee: (newEmployee: EmployeeCreation, id: number | null) => Promise<void>;
  deleteEmployee: (id: number) => Promise<void>;
};

const EmployeesContext = createContext<EmployeesContextType | undefined>(undefined);

export const EmployeesProvider = ({ children }: { children: ReactNode }) => {
  const [employees, setEmployees] = useState<Employee[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [firstRender, setFirstRender] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      await loadEmployees();
      setFirstRender(false);
      })();
    }, []);

  /**
   * Charge les employees dans le context
   */
  async function loadEmployees() {
    try {
      setLoading(true);
      const result = await fetchDataFromApi<Employee[]>('employees/');
      setEmployees(result);
    } catch (error) {
      console.error(error);
      setError("An error occurred while loading Employees");
    } finally {
      setLoading(false);
    }
  }

  /**
   * Ajoute ou modifie un employé
   * @param newEmployee
   * @param id
   */
  const addEmployee = async (newEmployee: EmployeeCreation, id: number | null = null): Promise<void> => {
    setLoading(true);
    try {
      console.log(newEmployee);
      const createdEmployee = await postDataToApi<EmployeeCreation, Employee>(
        'employees',
        newEmployee,
        id
      );

      setEmployees(prev => {
        if (!prev) return [createdEmployee];

        const index:number = prev.findIndex(x => x.id === createdEmployee.id);

        //creation
        if (index === -1) return [...prev, createdEmployee];

        // mise à jour
        else {
          return prev.map(x =>
            x.id === createdEmployee.id ? createdEmployee : x
          );
        }
      });

    } catch (error) {
      console.error(error);
      setError("An error occurred while adding new employee");
    } finally {
      setLoading(false);
    }
  };

  const deleteEmployee = async (id: number): Promise<void> => {
    setLoading(true);
    try {
      await deleteDataFromApi('employees', id);

      setEmployees(prev => {
        if (!prev) return prev;
        return prev.filter(emp => emp.id !== id);
      });

    } catch (error) {
      console.error(error);
      setError("An error occurred while deleting the employee");
    } finally {
      setLoading(false);
    }
  };


  return (
    <EmployeesContext.Provider value={{ employees, loading, error, firstRender, addEmployee, deleteEmployee }}>
      {children}
    </EmployeesContext.Provider>
  );
};

export const useEmployees = () => {
  const context = useContext(EmployeesContext);
  if (!context) {
    throw new Error('useEmployees must be used within an EmployeesProvider');
  }
  return context;
};
