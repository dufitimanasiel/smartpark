import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Salaries() {
  const [form, setForm] = useState({
    employeeNumber: '',
    GrossSalary: '',
    TotalDeduction: '',
    NetSalary: '',
    month: ''
  });
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchSalaries();
    fetchEmployees();
  }, []);

  const fetchSalaries = async () => {
    try {
      const res = await api.get('/salaries');
      setSalaries(res.data);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to load salaries' });
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load employees' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'GrossSalary' || name === 'TotalDeduction') {
        const gross = parseFloat(next.GrossSalary) || 0;
        const ded = parseFloat(next.TotalDeduction) || 0;
        next.NetSalary = (gross - ded).toString();
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    try {
      const gross = parseFloat(form.GrossSalary) || 0;
      const ded = parseFloat(form.TotalDeduction) || 0;
      await api.post('/salaries', {
        employeeNumber: form.employeeNumber,
        GrossSalary: gross,
        TotalDeduction: ded,
        NetSalary: gross - ded,
        month: form.month
      });
      setMessage({ type: 'success', text: 'Salary record added successfully' });
      setForm({ employeeNumber: '', GrossSalary: '', TotalDeduction: '', NetSalary: '', month: '' });
      fetchSalaries();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to add salary' });
    }
  };

  const startEdit = (row) => {
    setEditingId(row.salaryId);
    setEditForm({
      GrossSalary: row.GrossSalary,
      TotalDeduction: row.TotalDeduction,
      NetSalary: row.NetSalary,
      month: row.month
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'GrossSalary' || name === 'TotalDeduction') {
        const gross = parseFloat(next.GrossSalary) || 0;
        const ded = parseFloat(next.TotalDeduction) || 0;
        next.NetSalary = (gross - ded).toString();
      }
      return next;
    });
  };

  const handleUpdate = async () => {
    try {
      await api.put(`/salaries/${editingId}`, {
        ...editForm,
        GrossSalary: parseFloat(editForm.GrossSalary),
        TotalDeduction: parseFloat(editForm.TotalDeduction),
        NetSalary: parseFloat(editForm.NetSalary)
      });
      setMessage({ type: 'success', text: 'Salary record updated' });
      setEditingId(null);
      fetchSalaries();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Update failed' });
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this salary record?')) return;
    try {
      await api.delete(`/salaries/${id}`);
      setMessage({ type: 'success', text: 'Salary record deleted' });
      fetchSalaries();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Delete failed' });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Salary Management</h1>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Add Salary Record</h2>
        {message.text && (
          <div className={`p-3 rounded-lg mb-4 ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
            {message.text}
          </div>
        )}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <select name="employeeNumber" value={form.employeeNumber} onChange={handleChange} required className="px-3 py-2 border rounded-lg">
            <option value="">Select Employee</option>
            {employees.map((e) => (
              <option key={e.employeeNumber} value={e.employeeNumber}>{e.FirstName} {e.LastName}</option>
            ))}
          </select>
          <input name="month" type="month" value={form.month} onChange={handleChange} required className="px-3 py-2 border rounded-lg" />
          <input name="GrossSalary" type="number" placeholder="Gross Salary" value={form.GrossSalary} onChange={handleChange} required className="px-3 py-2 border rounded-lg" />
          <input name="TotalDeduction" type="number" placeholder="Total Deduction" value={form.TotalDeduction} onChange={handleChange} required className="px-3 py-2 border rounded-lg" />
          <input name="NetSalary" type="number" placeholder="Net Salary" value={form.NetSalary} readOnly className="px-3 py-2 border rounded-lg bg-slate-50" />
          <button type="submit" className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Add Salary</button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <h2 className="text-lg font-semibold p-4">Salary Records</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium">Employee</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Month</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Gross</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Deduction</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Net Salary</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {salaries.map((row) => (
                <tr key={row.salaryId} className="border-t hover:bg-slate-50">
                  {editingId === row.salaryId ? (
                    <>
                      <td className="px-4 py-3">{row.FirstName} {row.LastName}</td>
                      <td className="px-4 py-2"><input name="month" type="month" value={editForm.month} onChange={handleEditChange} className="w-full px-2 py-1 border rounded" /></td>
                      <td className="px-4 py-2"><input name="GrossSalary" type="number" value={editForm.GrossSalary} onChange={handleEditChange} className="w-full px-2 py-1 border rounded" /></td>
                      <td className="px-4 py-2"><input name="TotalDeduction" type="number" value={editForm.TotalDeduction} onChange={handleEditChange} className="w-full px-2 py-1 border rounded" /></td>
                      <td className="px-4 py-2"><input name="NetSalary" type="number" value={editForm.NetSalary} readOnly className="w-full px-2 py-1 border rounded bg-slate-50" /></td>
                      <td className="px-4 py-2">
                        <button onClick={handleUpdate} className="text-emerald-600 hover:underline mr-2">Save</button>
                        <button onClick={() => setEditingId(null)} className="text-slate-500 hover:underline">Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-3">{row.FirstName} {row.LastName}</td>
                      <td className="px-4 py-3">{row.month}</td>
                      <td className="px-4 py-3">{Number(row.GrossSalary).toLocaleString()}</td>
                      <td className="px-4 py-3">{Number(row.TotalDeduction).toLocaleString()}</td>
                      <td className="px-4 py-3 font-medium">{Number(row.NetSalary).toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => startEdit(row)} className="text-emerald-600 hover:underline mr-2">Edit</button>
                        <button onClick={() => handleDelete(row.salaryId)} className="text-red-600 hover:underline">Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
