import React, { useState } from 'react';
import './App.css';
import employeesData from './data/employees.json';
import StatCard from './components/StatCard';
import EmployeesChart from './components/EmployeesChart';
import EmployeeStructure from './components/EmployeeStructure';
import OverheadRatio from './components/OverheadRatio';
import SalaryChart from './components/SalaryChart';
import AvgSalaryChart from './components/AvgSalaryChart';
import RevenuePerStaff from './components/RevenuePerStaff';
import EducationSpending from './components/EducationSpending';
import SickLeaveChart from './components/SickLeaveChart';
import OvertimeRatio from './components/OvertimeRatio';
import RegionalSplit from './components/RegionalSplit';

function App() {
  const [employees] = useState(employeesData.employees);

  // Calculs des statistiques
  const totalEmployees = employees.length;
  const totalSalary = employees.reduce((sum, e) => sum + e.salary, 0);
  const avgSalary = (totalSalary / totalEmployees).toFixed(0);
  const totalOvertimeHours = employees.reduce((sum, e) => sum + e.overtimeHours, 0);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Tableau de Bord RH - Nombre d'Employés et Structure</h1>
        <p className="year-month">{employeesData.month} 2026</p>
      </header>

      {/* Top Section - Stat Cards */}
      <section className="top-section">
        <div className="stat-cards-grid">
          <StatCard 
            title="Total Employés" 
            value={totalEmployees} 
            icon="👥"
            bgColor="#4CAF50"
          />
          <StatCard 
            title="Salaire Total" 
            value={`TND ${totalSalary.toLocaleString()}`}
            icon="💰"
            bgColor="#2196F3"
          />
          <StatCard 
            title="Salaire Moyen" 
            value={`TND ${avgSalary}`}
            icon="📊"
            bgColor="#FF9800"
          />
          <StatCard 
            title="Total Heures Supplémentaires" 
            value={`${totalOvertimeHours}h`}
            icon="⏰"
            bgColor="#F44336"
          />
        </div>
      </section>

      {/* Main Charts Grid */}
      <section className="charts-grid">
        {/* Row 1 */}
        <div className="chart-container">
          <EmployeesChart data={employees} />
        </div>
        <div className="chart-container">
          <EmployeeStructure data={employees} />
        </div>
        <div className="chart-container">
          <OverheadRatio data={employees} />
        </div>

        {/* Row 2 */}
        <div className="chart-container">
          <SalaryChart data={employees} />
        </div>
        <div className="chart-container">
          <RevenuePerStaff data={employees} />
        </div>
        <div className="chart-container">
          <EducationSpending data={employees} />
        </div>

        {/* Row 3 */}
        <div className="chart-container">
          <AvgSalaryChart data={employees} />
        </div>
        <div className="chart-container">
          <SickLeaveChart data={employees} />
        </div>

        {/* Row 4 */}
        <div className="chart-container wide-chart">
          <OvertimeRatio data={employees} />
        </div>
        <div className="chart-container wide-chart">
          <RegionalSplit data={employees} />
        </div>
      </section>

      {/* Employees Table */}
      <section className="employees-section">
        <h2>Liste des Employés (2026)</h2>
        <div className="table-responsive">
          <table className="employees-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Poste</th>
                <th>Département</th>
                <th>Genre</th>
                <th>Salaire</th>
                <th>Région</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.position}</td>
                  <td>{emp.department}</td>
                  <td>{emp.gender === 'male' ? '🧑 Homme' : '👩 Femme'}</td>
                  <td>TND {emp.salary.toLocaleString()}</td>
                  <td>{emp.region}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="dashboard-footer">
        <p>© 2026 Tableau de Bord RH - Tunisie</p>
      </footer>
    </div>
  );
}

export default App;