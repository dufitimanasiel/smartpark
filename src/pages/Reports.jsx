import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Reports() {
  const [month, setMonth] = useState('');
  const [months, setMonths] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/reports/months').then((res) => {
      setMonths(res.data);
      if (res.data.length > 0) setMonth((m) => m || res.data[0]);
    }).catch(() => setMonths([]));
  }, []);

  const currentMonth = new Date().toISOString().slice(0, 7);
  const displayMonth = month || (months[0] || currentMonth);

  useEffect(() => {
    if (!displayMonth) return;
    setLoading(true);
    api.get(`/reports/monthly-payroll?month=${displayMonth}`)
      .then((res) => setData(res.data))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, [displayMonth]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Monthly Payroll Report</h1>

      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex flex-wrap items-center gap-4">
          <label className="font-medium">Select Month:</label>
          <select
            value={displayMonth}
            onChange={(e) => setMonth(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            {months.length > 0 ? (
              months.map((m) => <option key={m} value={m}>{m}</option>)
            ) : (
              <option value={currentMonth}>{currentMonth}</option>
            )}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <h2 className="text-lg font-semibold p-4">Payroll Summary - {displayMonth}</h2>
        <p className="px-4 text-slate-500 text-sm">FirstName | LastName | Position | Department | Net Salary</p>
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">First Name</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Last Name</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Position</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Department</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Net Salary (RWF)</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr key={i} className="border-t hover:bg-slate-50">
                    <td className="px-4 py-3">{row.FirstName}</td>
                    <td className="px-4 py-3">{row.LastName}</td>
                    <td className="px-4 py-3">{row.Position}</td>
                    <td className="px-4 py-3">{row.Department || '-'}</td>
                    <td className="px-4 py-3 font-medium">{Number(row.NetSalary).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {data.length === 0 && !loading && (
              <div className="p-8 text-center text-slate-500">No payroll data for selected month</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
