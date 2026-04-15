import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Departments() {
  const [form, setForm] = useState({
    DepartmentCode: '',
    DepartmentName: '',
    GrossSalary: ''
  });
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await api.get('/departments');
      setDepartments(res.data);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to load departments' });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    try {
      await api.post('/departments', {
        ...form,
        GrossSalary: parseFloat(form.GrossSalary) || 0
      });
      setMessage({ type: 'success', text: 'Department added successfully' });
      setForm({ DepartmentCode: '', DepartmentName: '', GrossSalary: '' });
      fetchDepartments();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to add department' });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Department Management</h1>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Add New Department</h2>
        {message.text && (
          <div className={`p-3 rounded-lg mb-4 ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
            {message.text}
          </div>
        )}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input name="DepartmentCode" placeholder="Department Code" value={form.DepartmentCode} onChange={handleChange} required className="px-3 py-2 border rounded-lg" />
          <input name="DepartmentName" placeholder="Department Name" value={form.DepartmentName} onChange={handleChange} required className="px-3 py-2 border rounded-lg" />
          <input name="GrossSalary" type="number" placeholder="Gross Salary (RWF)" value={form.GrossSalary} onChange={handleChange} required className="px-3 py-2 border rounded-lg" />
          <button type="submit" className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Add Department</button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <h2 className="text-lg font-semibold p-4">Department List</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium">Code</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Name</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Gross Salary (RWF)</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((d) => (
                <tr key={d.DepartmentCode} className="border-t hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium">{d.DepartmentCode}</td>
                  <td className="px-4 py-3">{d.DepartmentName}</td>
                  <td className="px-4 py-3">{Number(d.GrossSalary).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
