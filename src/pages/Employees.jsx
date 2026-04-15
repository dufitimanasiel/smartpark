import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Employees() {
  const [form, setForm] = useState({
    employeeNumber: '',
    FirstName: '',
    LastName: '',
    Position: '',
    Address: '',
    Telephone: '',
    Gender: '',
    hiredDate: '',
    DepartmentCode: ''
  });
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to load employees' });
    }
  };

  const fetchDepartments = async () => {
    try {
      const res = await api.get('/departments');
      setDepartments(res.data);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load departments' });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    try {
      await api.post('/employees', form);
      setMessage({ type: 'success', text: 'Employee added successfully' });
      setForm({
        employeeNumber: '',
        FirstName: '',
        LastName: '',
        Position: '',
        Address: '',
        Telephone: '',
        Gender: '',
        hiredDate: '',
        DepartmentCode: ''
      });
      fetchEmployees();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to add employee' });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Employee Management</h1>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Add New Employee</h2>
        {message.text && (
          <div className={`p-3 rounded-lg mb-4 ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
            {message.text}
          </div>
        )}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <input name="employeeNumber" placeholder="Employee Number" value={form.employeeNumber} onChange={handleChange} required className="px-3 py-2 border rounded-lg" />
          <input name="FirstName" placeholder="First Name" value={form.FirstName} onChange={handleChange} required className="px-3 py-2 border rounded-lg" />
          <input name="LastName" placeholder="Last Name" value={form.LastName} onChange={handleChange} required className="px-3 py-2 border rounded-lg" />
          <input name="Position" placeholder="Position" value={form.Position} onChange={handleChange} required className="px-3 py-2 border rounded-lg" />
          <input name="Address" placeholder="Address" value={form.Address} onChange={handleChange} className="px-3 py-2 border rounded-lg" />
          <input name="Telephone" placeholder="Telephone" value={form.Telephone} onChange={handleChange} className="px-3 py-2 border rounded-lg" />
          <select name="Gender" value={form.Gender} onChange={handleChange} className="px-3 py-2 border rounded-lg">
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input name="hiredDate" type="date" placeholder="Hired Date" value={form.hiredDate} onChange={handleChange} className="px-3 py-2 border rounded-lg" />
          <select name="DepartmentCode" value={form.DepartmentCode} onChange={handleChange} className="px-3 py-2 border rounded-lg">
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d.DepartmentCode} value={d.DepartmentCode}>{d.DepartmentName}</option>
            ))}
          </select>
          <div className="md:col-span-2 lg:col-span-3">
            <button type="submit" className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Add Employee</button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <h2 className="text-lg font-semibold p-4">Employee List</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium">#</th>
                <th className="px-4 py-3 text-left text-sm font-medium">First Name</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Last Name</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Position</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Department</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Telephone</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((e, i) => (
                <tr key={e.employeeNumber} className="border-t hover:bg-slate-50">
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3">{e.FirstName}</td>
                  <td className="px-4 py-3">{e.LastName}</td>
                  <td className="px-4 py-3">{e.Position}</td>
                  <td className="px-4 py-3">{e.DepartmentName || '-'}</td>
                  <td className="px-4 py-3">{e.Telephone || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
