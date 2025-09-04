import React from 'react';
import Data from "./Components/DataGrid.tsx";
import {EmployeesProvider} from "../../Contexts/EmployeeContext.tsx";


const Employees: React.FC = () => {

    return (
        <div className="page">
            <div className="list-content">
              <EmployeesProvider>
                <Data />
                </EmployeesProvider>
            </div>
        </div>
    );
};

export default Employees;
