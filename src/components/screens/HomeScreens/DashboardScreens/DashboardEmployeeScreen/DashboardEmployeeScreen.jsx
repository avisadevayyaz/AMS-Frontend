import React from "react";
import DashboardShimmer from "./DashboardShimmer";
import "./DashboardEmployeeScreen.css";

import PieChart from "../../../../common/Charts/PieChart/PieChart";
import BarChart from "../../../../common/Charts/BarChart/BarChart";

const DashboardEmployeeScreen = ({
  dashboardData,
  dashboardLoader,
  selectedMonth,
  setSelectedMonth,
  selectedYear,
  setSelectedYear,
}) => {
  const data = dashboardData?.data;

  if (dashboardLoader) return <DashboardShimmer />;

  const attendancePie = {
    Present: data?.attendance?.present,
    Absent: data?.attendance?.absent,
    Leave: data?.attendance?.leave,
    Late: data?.attendance?.late,
  };

  const financialBarData = [
    { name: "Basic Salary", value: data?.salary?.basicSalary || 0, color: "#4B97CB" },
    {
      name: "Allowances", value:
        ((data?.salary?.allowances?.internet || 0) +
          (data?.salary?.allowances?.transport || 0) +
          (data?.salary?.allowances?.other || 0)), color: "#10B981"
    },
    { name: "Gross Salary", value: data?.salary?.grossSalary || 0, color: "#F59E0B" },
    { name: "Net Salary", value: data?.salary?.netSalary || 0, color: "#EF4444" },
  ];

  return (
    <div className="dashboard-screen py-3 employee-dashboard">

      <div className="dashboard-header mb-4">
        <div className="row align-items-center">
          <div className="col-md-6">
            <span className="dashboard-title">Employee Dashboard</span>
            <p className="dashboard-subtitle mb-0">
              Welcome <strong>{data?.profile?.name}</strong>  {data?.profile?.position}
            </p>
          </div>

          <div className="col-md-6 text-md-end">
            <select
              className="form-select d-inline w-auto me-2"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(+e.target.value)}
            >
              {[...Array(12)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  Month {i + 1}
                </option>
              ))}
            </select>

            <select
              className="form-select d-inline w-auto"
              value={selectedYear}
              onChange={(e) => setSelectedYear(+e.target.value)}
            >
              <option value={2024}>2024</option>
              <option value={2025}>2025</option>
            </select>
          </div>
        </div>
      </div>

      <div className="row g-4">

        <div className="col-xl-4 col-12">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-transparent border-0">
              <h5 className="mb-0">
                <i className="bi bi-person-circle text-primary me-2"></i>
                Personal Details
              </h5>
            </div>

            <div className="card-body">
              <ul className="list-group list-group-flush">
                <li className="list-group-item d-flex justify-content-between">
                  <span className="text-muted">Name</span>
                  <span className="fw-semibold">{data?.profile?.name}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span className="text-muted">Email</span>
                  <span className="fw-semibold">{data?.profile?.email}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span className="text-muted">Role</span>
                  <span className="fw-semibold">{data?.profile?.role}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span className="text-muted">Position</span>
                  <span className="fw-semibold">{data?.profile?.position}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-xl-8 col-12">
          <div className="row g-4">
            {[
              { title: "Total Hours", value: data?.attendance?.totalHours },
              { title: "Working Hours", value: data?.attendance?.avgWorkingHours },
              { title: "Loans", value: data?.loans },
              { title: "Payments", value: data?.payments },
              { title: "Pool Bonus", value: data?.poolBonus?.poolBonus },
              { title: "Deferred Cut", value: data?.poolBonus?.totalDeferredCut },
            ].map((item, i) => (
              <div key={i} className="col-md-4 col-sm-6">
                <div className="card border-0 shadow-sm text-center h-100">
                  <div className="card-body">
                    <p className="text-muted mb-1">{item.title}</p>
                    <h4 className="fw-bold mb-0">{item.value ?? 0}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="row g-4 mt-1">
        <div className="col-md-6 col-12">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-transparent border-0">
              <h5 className="mb-0">
                <i className="bi bi-bar-chart text-success me-2"></i>
                Salary Overview
              </h5>
            </div>
            <div className="card-body">
              <BarChart financialData={financialBarData} />
            </div>
          </div>
        </div>

        <div className="col-md-6 col-12">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-transparent border-0">
              <h5 className="mb-0">
                <i className="bi bi-pie-chart text-info me-2"></i>
                Attendance Overview
              </h5>
            </div>
            <div className="card-body">
              <PieChart categoryData={attendancePie} />
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default DashboardEmployeeScreen;
