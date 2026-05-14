// import React from "react";

// export default function Reports() {
//   const reports = [
//     { title: "Sales Summary", date: "12 Apr 2026" },
//     { title: "Traffic Analysis", date: "14 Apr 2026" },
//     { title: "User Growth", date: "17 Apr 2026" },
//     { title: "Performance Report", date: "20 Apr 2026" },
//   ];

//   return (
//     <div className="dashboard-card">
//       <div className="dashboard-card-header dashboard-users-header">
//         <div>
//           <h3>Reports</h3>
//           <p className="dashboard-muted-text">Recent generated reports</p>
//         </div>

//         <button className="dashboard-primary-btn">Create Report</button>
//       </div>

//       <div className="dashboard-report-grid">
//         {reports.map((item) => (
//           <div className="dashboard-report-card" key={item.title}>
//             <span className="dashboard-report-tag">Report</span>
//             <h4>{item.title}</h4>
//             <p>{item.date}</p>

//             <div className="dashboard-report-actions">
//               <button className="dashboard-secondary-btn">View</button>
//               <button className="dashboard-primary-btn">Download</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


















import React from "react";

export default function Reports() {
  const reports = [
    { title: "Sales Summary", date: "12 Apr 2026" },
    { title: "Traffic Analysis", date: "14 Apr 2026" },
    { title: "User Growth", date: "17 Apr 2026" },
    { title: "Performance Report", date: "20 Apr 2026" },
  ];

  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header dashboard-users-header">
        <div>
          <h3>Reports</h3>
          <p className="dashboard-muted-text">Recent generated reports</p>
        </div>

        <button className="dashboard-primary-btn">Create Report</button>
      </div>

      <div className="dashboard-report-grid">
        {reports.map((item) => (
          <div className="dashboard-report-card" key={item.title}>
            <span className="dashboard-report-tag">Report</span>
            <h4>{item.title}</h4>
            <p>{item.date}</p>

            <div className="dashboard-report-actions">
              <button className="dashboard-secondary-btn">View</button>
              <button className="dashboard-primary-btn">Download</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}









