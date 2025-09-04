import { useState, useEffect } from 'react';
import {
  FormControl,
  Input,
  InputLabel,
  Card,
  CardContent,
  CardHeader,
  CardActions,
  MenuItem,
  Select, Alert
} from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import type {Employee, EmployeeCreation} from "../../../Models/Employee.ts";
import {fetchDataFromApi} from "../../../Services/ApiService.ts";
import type {Department} from "../../../Models/Department.ts";
import {useEmployees} from "../../../Contexts/EmployeeContext.tsx";

interface FormProps {
  employee?: Employee;
  onActions: () => void;
}

export default function Form({ employee, onActions }: FormProps) {
  const { addEmployee, deleteEmployee } = useEmployees();

  const id:number|null = employee?.id || null;
  const [firstName, setFirstName] = useState(employee?.firstName || '');
  const [lastName, setLastName] = useState(employee?.lastName || '');
  const [dateOfBirth, setDateOfBirth] = useState<Dayjs | null>(employee?.dateOfBirth ? dayjs(employee.dateOfBirth) : null);
  const [startDate, setStartDate] = useState<Dayjs | null>(employee?.startDate ? dayjs(employee.startDate) : null);
  const [departmentId, setDepartmentId] = useState<number>(employee?.departmentId ? employee.departmentId : null!);
  const [street, setStreet] = useState(employee?.street || '');
  const [city, setCity] = useState(employee?.city || '');
  const [state, setState] = useState(employee?.state || '');
  const [zipCode, setZipCode] = useState(employee?.zipCode || '');
  const [errorInForm, setErrorInForm] = useState(false);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    (async () => {
      try {
        setDepartments(await fetchDataFromApi<Department[]>('departments/'));
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  /**
   * Inspecte les valeurs transmise au formulaire.
   * Return true si aucune erreur n'est détecté
   */
  function formValidator(): boolean {
    const newErrors: { [key: string]: string } = {};

    if (!firstName.trim()) newErrors.firstName = "First name is required";
    if (!lastName.trim()) newErrors.lastName = "Last name is required";
    if (!dateOfBirth) newErrors.dateOfBirth = "Date of birth is required";
    if (!startDate) newErrors.startDate = "Start date is required";
    if (!departmentId) newErrors.departmentId = "Department is required";
    if (!street.trim()) newErrors.street = "Date of birth is required";
    if (!state.trim()) newErrors.state = "Start date is required";
    if (!city.trim()) newErrors.city = "Department is required";
    if (!zipCode.trim()) newErrors.zipCode = "Department is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  /**
   * A la soumission du formulaire
   */
  async function onSubmit() {
    if (!formValidator()) {
      setErrorInForm(true);
      return;
    }
    const newEmployee: EmployeeCreation = {
      firstName,
      lastName,
      dateOfBirth: dateOfBirth ? dateOfBirth.format('YYYY-MM-DD') : '',
      startDate: startDate ? startDate.format('YYYY-MM-DD') : '',
      departmentId,
      street,
      state,
      city,
      zipCode
    };
    onActions();
    await addEmployee(newEmployee, id);
  }

  /**
   * Bouton suppression
   */
  async function onDelete(){
    onActions();
    return await deleteEmployee(id!);
  }

  return (
    <Card elevation={0} sx={{ minWidth: 275, width: '100%' }}>
      <CardHeader
        title={employee?.id ? "Update Employee" : "Create Employee"}
        sx={{ padding: 0 }}
      />
      {
        // Si une erreur est présente dans le formulaire
        errorInForm && (
          <Alert severity="error">
            Please fill in all required fields.
          </Alert>
        )
      }

      <CardContent
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          paddingTop: '1rem',
        }}
      >
        <div>
          <FormControl required error={!!errors.firstName}>
            <InputLabel htmlFor="first-name">First Name</InputLabel>
            <Input
              id="first-name"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
            />
          </FormControl>


          <FormControl required error={!!errors.lastName}>
            <InputLabel htmlFor="last-name">Last Name</InputLabel>
            <Input
              id="last-name"
              value={lastName}
              onChange={e => setLastName(e.target.value)}
            />
          </FormControl>
        </div>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="Date of Birth"
            value={dateOfBirth}
            onChange={newValue => setDateOfBirth(newValue)}
            slotProps={{ textField: { size: 'small', fullWidth: true } }}
          />

          <FormControl required error={!!errors.startDate}>
            <DatePicker
              label="Start Date"
              value={startDate}
              onChange={newValue => setStartDate(newValue)}
              slotProps={{ textField: { size: 'small', fullWidth: true } }}
            />
          </FormControl>
        </LocalizationProvider>

        <FormControl required error={!!errors.departmentId}>
          <InputLabel id="department-select-label">Department</InputLabel>
          <Select
            labelId="department-select-label"
            id="department-select"
            value={departmentId}
            label="Department"
            sx={{ textAlign: 'left' }}
            onChange={(e) => setDepartmentId(Number(e.target.value))}
            required
            error={!!errors.departmentId}
          >
            {departments.map((dept) => (
              <MenuItem key={dept.id} value={dept.id}>
                {dept.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl required error={!!errors.steet}>
          <InputLabel htmlFor="steet">Street</InputLabel>
          <Input
            id="steet"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
          />
        </FormControl>

        <FormControl required={true} error={!!errors.city}>
          <InputLabel htmlFor="steet">city</InputLabel>
          <Input
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </FormControl>

        <div>
          <FormControl required error={!!errors.state}>
            <InputLabel htmlFor="state">State</InputLabel>
            <Input
              id="state"
              value={state}
              onChange={e => setState(e.target.value)}
            />
          </FormControl>

          <FormControl required error={!!errors.zipCode}>
            <InputLabel htmlFor="zipCode">zipCode</InputLabel>
            <Input
              id="zipCode"
              value={zipCode}
              onChange={e => setZipCode(e.target.value)}
            />
          </FormControl>
        </div>

      </CardContent>

      <CardActions>
        {id && (
          <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', width: '100%' }}>
            <button onClick={onDelete} className="delete">Delete</button>
          </div>
        )}
        <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', width: '100%' }}>
          <button onClick={onSubmit}>{employee?.id ? "Update" : "Save "}</button>
        </div>
      </CardActions>
    </Card>
  );
}
