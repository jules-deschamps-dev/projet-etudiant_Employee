import {useState} from 'react';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';

import {IconButton, LinearProgress, Tooltip} from "@mui/material";
import AddCircleRoundedIcon from '@mui/icons-material/AddCircleRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import Form from "./Form.tsx";
import { Modal } from 'jules-modal-lib';
import type {Employee} from "../../../Models/Employee.ts";
import {useEmployees} from "../../../Contexts/EmployeeContext.tsx";


export default function Data() {
  const [open, setOpen] = useState(false);
  const [editEmployee, setEditEmployee] = useState<Employee | undefined>(undefined);

  const { employees, loading, firstRender, error } = useEmployees();


  const columns: GridColDef[] = [
    { field: 'firstName', headerName: 'First Name', flex: 1 },
    { field: 'lastName', headerName: 'Last Name', flex: 1 },
    { field: 'startDate', headerName: 'Start Date', flex: 1 },
    {
      field: 'department',
      headerName: 'Department',
      flex: 1,
      valueGetter: (_value:never, row) => row.department?.name ?? '',
    },


    { field: 'dateOfBirth', headerName: 'Date of Birth', flex: 1 },
    { field: 'street', headerName: 'Street', flex: 1 },
    { field: 'city', headerName: 'City', flex: 1 },
    { field: 'state', headerName: 'State', flex: 1 },
    { field: 'zipCode', headerName: 'Zip Code', flex: 1 },
    {
      field: 'actions',
      headerName: '',
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      width: 80,
      renderHeader: () => (
        <Tooltip title="Add an employee" placement={"left"}>
          <IconButton color="primary" onClick={() => Edit()}>
            <AddCircleRoundedIcon />
          </IconButton>
        </Tooltip>
      ),
      renderCell: (params) => (
        <Tooltip title="Edit the employee" placement={"left"}>
          <IconButton color="inherit" onClick={() => Edit(params.row)}>
            <EditRoundedIcon />
          </IconButton>
        </Tooltip>
      ),
    }
  ];
  const rows: Employee[] | null = employees;

  /**
   * Permet l'édition d'un employé et ouvre la modale
   * @param rowData
   * @constructor
   */
  function Edit(rowData?: never) {
    setEditEmployee(rowData);
    setOpen(true);
  }

  /**
   *
   */
  function closeModal() : void {
    setOpen(false);
    setEditEmployee(undefined);
  }

  return (
    <div style={{ position: 'absolute', height: '100%', width: '100%' }}>
      {loading && firstRender ? (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
          <LinearProgress />
        </div>
      ) : (
        error ? (
          <span>erreur</span>
        ) : (
            <DataGrid rows={rows ?? []} columns={columns} />
          )
      )}

      <Modal open={open} onClose={closeModal}>
        <Form employee={editEmployee} onActions={closeModal} />
      </Modal>
    </div>
  );
}
