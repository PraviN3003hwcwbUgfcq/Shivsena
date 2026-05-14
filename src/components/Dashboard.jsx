// import React from "react";

// export default function Dashboard() {
//   const stats = [
//     { title: "Total Users", value: "1,280" },
//     { title: "Active Projects", value: "24" },
//     { title: "Reports", value: "86" },
//     { title: "Revenue", value: "₹58,400" },
//   ];

//   const activities = [
//     "New user account created",
//     "Monthly report downloaded",
//     "Admin settings updated",
//     "Team access modified",
//   ];

//   return (
//     <div className="dashboard-page-wrap">
//       <div className="dashboard-stats-grid">
//         {stats.map((item) => (
//           <div className="dashboard-stat-card" key={item.title}>
//             <p>{item.title}</p>
//             <h3>{item.value}</h3>
//           </div>
//         ))}
//       </div>

//       <div className="dashboard-grid-two">
//         <div className="dashboard-card">
//           <div className="dashboard-card-header">
//             <h3>Recent Activity</h3>
//           </div>

//           <div className="dashboard-activity-list">
//             {activities.map((item, index) => (
//               <div key={index} className="dashboard-activity-item">
//                 {item}
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="dashboard-card">
//           <div className="dashboard-card-header">
//             <h3>Quick Summary</h3>
//           </div>

//           <div className="dashboard-summary-list">
//             <div className="dashboard-summary-row">
//               <span>Pending Tasks</span>
//               <strong>12</strong>
//             </div>
//             <div className="dashboard-summary-row">
//               <span>Notifications</span>
//               <strong>07</strong>
//             </div>
//             <div className="dashboard-summary-row">
//               <span>Team Members</span>
//               <strong>21</strong>
//             </div>
//             <div className="dashboard-summary-row">
//               <span>Completed</span>
//               <strong>148</strong>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }





















// import React from "react";

// export default function Dashboard() {
//   const stats = [
//     { title: "Total Users", value: "1,280" },
//     { title: "Active Projects", value: "24" },
//     { title: "Reports", value: "86" },
//     { title: "Revenue", value: "₹58,400" },
//   ];

//   const activities = [
//     "New user account created",
//     "Monthly report downloaded",
//     "Admin settings updated",
//     "Team access modified",
//     "New project assigned",
//   ];

//   return (
//     <div className="dashboard-page-wrap">
//       <div className="dashboard-stats-grid">
//         {stats.map((item) => (
//           <div className="dashboard-stat-card" key={item.title}>
//             <p>{item.title}</p>
//             <h3>{item.value}</h3>
//           </div>
//         ))}
//       </div>

//       <div className="dashboard-grid-two">
//         <div className="dashboard-card">
//           <div className="dashboard-card-header">
//             <h3>Recent Activity</h3>
//           </div>

//           <div className="dashboard-activity-list">
//             {activities.map((item, index) => (
//               <div key={index} className="dashboard-activity-item">
//                 {item}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* <div className="dashboard-card"> */}
//           {/* <div className="dashboard-card-header">
//             <h3>Quick Summary</h3>
//           </div> */}

//           {/* <div className="dashboard-summary-list"> */}
//             {/* <div className="dashboard-summary-row">
//               <span>Pending Tasks</span>
//               <strong>12</strong>
//             </div> */}
//             {/* <div className="dashboard-summary-row">
//               <span>Notifications</span>
//               <strong>07</strong>
//             </div> */}
//             {/* <div className="dashboard-summary-row">
//               <span>Team Members</span>
//               <strong>21</strong>
//             </div> */}
//             {/* <div className="dashboard-summary-row">
//               <span>Completed</span>
//               <strong>148</strong>
//             </div> */}
//           {/* </div> */}
//         {/* </div> */}
//       </div>
//     </div>
//   );
// }

































// import React, { useEffect, useState } from "react";

// export default function Dashboard({ token }) {
  
//   const [statsData, setStatsData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const API_BASE_URL = "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(false);
//       setError("");

//       const response = await fetch(
//         `${API_BASE_URL}/api/admin-dashboard/overall`,
//         {
//           method: "GET",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const rawText = await response.text();
//       console.log("RAW DASHBOARD RESPONSE:", rawText);

//       let result;
//       try {
//         result = JSON.parse(rawText);
//       } catch (e) {
//         throw new Error("Dashboard API ");
//       }

//       if (!response.ok) {
//         throw new Error(result.message || "Failed to fetch dashboard data");
//       }

//       setStatsData(result);
//     } catch (err) {
//       console.error("Error fetching dashboard data:", err);
//       setError(err.message || "Failed to load dashboard data");
//       setStatsData(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       fetchDashboardData();
//     }
//   }, [token]);

//   const stats = statsData
//     ? [
//         { title: "Total", value: statsData.total ?? 0 },
//         { title: "Visited", value: statsData.visited ?? 0 },
//         { title: "Not Visited", value: statsData.notVisited ?? 0 },
//         { title: "Mapped", value: statsData.mapped ?? 0 },
//       ]
//     : [];

//   const activities = statsData
//     ? [
//         `New Added: ${statsData.newAdded ?? 0}`,
//         `Dead: ${statsData.dead ?? 0}`,
//         `Absent: ${statsData.absent ?? 0}`,
//         `Shifted: ${statsData.shifted ?? 0}`,
//         `Duplicate: ${statsData.duplicate ?? 0}`,
//         `Unmapped: ${statsData.unmapped ?? 0}`,
//         `Percentage: ${statsData.percentage ?? "0.00"}%`,
//       ]
//     : [];

//   return (
//     <div className="dashboard-page-wrap">
//       {loading ? (
//         <p className="dashboard-muted-text">Loading dashboard...</p>
//       ) : error ? (
//         <p className="dashboard-muted-text" style={{ color: "red" }}>
//           {error}
//         </p>
//       ) : (
//         <>
//           <div className="dashboard-stats-grid">
//             {stats.map((item) => (
//               <div className="dashboard-stat-card" key={item.title}>
//                 <p>{item.title}</p>
//                 <h3>{item.value}</h3>
//               </div>
//             ))}
//           </div>

//           <div className="dashboard-grid-two">
//             <div className="dashboard-card">
//               <div className="dashboard-card-header">
//                 <h3>Recent Activity</h3>
//               </div>

//               <div className="dashboard-activity-list">
//                 {activities.map((item, index) => (
//                   <div key={index} className="dashboard-activity-item">
//                     {item}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }







// import React, { useEffect, useState } from "react";

// export default function Dashboard({ token }) {
//   const [statsData, setStatsData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const API_BASE_URL =
//     "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         `${API_BASE_URL}/api/admin-dashboard/overall`,
//         {
//           method: "GET",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const rawText = await response.text();
//       console.log("RAW DASHBOARD RESPONSE:", rawText);

//       let result;
//       try {
//         result = JSON.parse(rawText);
//       } catch (e) {
//         throw new Error("Dashboard API ");
//       }

//       if (!response.ok) {
//         throw new Error(result.message || "Failed to fetch dashboard data");
//       }

//       setStatsData(result);
//     } catch (err) {
//       console.error("Error fetching dashboard data:", err);
//       setError(err.message || "Failed to load dashboard data");
//       setStatsData(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       fetchDashboardData();
//     }
//   }, [token]);

//   const stats = statsData
//     ? [
//         { title: "Total", value: statsData.total ?? 0 },
//         { title: "Visited", value: statsData.visited ?? 0 },
//         { title: "Not Visited", value: statsData.notVisited ?? 0 },
//         { title: "Mapped", value: statsData.mapped ?? 0 },
//       ]
//     : [];

//   const activities = statsData
//     ? [
//         { label: "New Added", value: statsData.newAdded ?? 0 },
//         { label: "Dead", value: statsData.dead ?? 0 },
//         { label: "Absent", value: statsData.absent ?? 0, darkRed: true },
//         { label: "Shifted", value: statsData.shifted ?? 0, darkRed: true },
//         { label: "Duplicate", value: statsData.duplicate ?? 0, darkRed: true },
//         { label: "Unmapped", value: statsData.unmapped ?? 0 },
//         { label: "Percentage", value: `${statsData.percentage ?? "0.00"}%` },
//       ]
//     : [];

//   return (
//     <div className="dashboard-page-wrap">
//       {loading ? (
//         <p className="dashboard-muted-text">Loading dashboard...</p>
//       ) : error ? (
//         <p className="dashboard-muted-text" style={{ color: "red" }}>
//           {error}
//         </p>
//       ) : (
//         <>
//           <div className="dashboard-stats-grid">
//             {stats.map((item) => (
//               <div className="dashboard-stat-card" key={item.title}>
//                 <p>{item.title}</p>
//                 <h3>{item.value}</h3>
//               </div>
//             ))}
//           </div>

//           <div className="dashboard-grid-two">
//             <div className="dashboard-card">
//               <div className="dashboard-card-header">
//                 <h3>Recent Activity</h3>
//               </div>

//               <div
//                 className="dashboard-activity-list"
//                 style={{
//                   display: "grid",
//                   gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
//                   gap: "14px",
//                 }}
//               >
//                 {activities.map((item, index) => (
//                   <div
//                     key={index}
//                     className="dashboard-activity-item"
//                     style={{
//                       padding: "18px",
//                       borderRadius: "16px",
//                       background: "#fff",
//                       border: item.darkRed
//                         ? "1px solid #7f1d1d"
//                         : "1px solid #fed7aa",
//                       boxShadow: "0 8px 22px rgba(0,0,0,0.05)",
//                     }}
//                   >
//                     <p
//                       style={{
//                         margin: "0 0 8px",
//                         fontSize: "14px",
//                         fontWeight: "600",
//                         color: item.darkRed ? "#7f1d1d" : "#64748b",
//                       }}
//                     >
//                       {item.label}
//                     </p>

//                     <h3
//                       style={{
//                         margin: 0,
//                         fontSize: "26px",
//                         fontWeight: "800",
//                         color: item.darkRed ? "#7f1d1d" : "#ea580c",
//                       }}
//                     >
//                       {item.value}
//                     </h3>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }











// import React, { useEffect, useState } from "react";

// export default function Dashboard({ token }) {
//   const [statsData, setStatsData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const API_BASE_URL =
//     "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         `${API_BASE_URL}/api/admin-dashboard/overall`,
//         {
//           method: "GET",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const rawText = await response.text();

//       let result;
//       try {
//         result = JSON.parse(rawText);
//       } catch (e) {
//         throw new Error("Dashboard API error");
//       }

//       if (!response.ok) {
//         throw new Error(result.message || "Failed to fetch dashboard data");
//       }

//       setStatsData(result);
//     } catch (err) {
//       console.error("Error fetching dashboard data:", err);
//       setError(err.message || "Failed to load dashboard data");
//       setStatsData(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       fetchDashboardData();
//     }
//   }, [token]);

//   const stats = statsData
//     ? [
//         { title: "Total", value: statsData.total ?? 0 },
//         { title: "Visited", value: statsData.visited ?? 0 },
//         { title: "Not Visited", value: statsData.notVisited ?? 0 },
//         { title: "Mapped", value: statsData.mapped ?? 0 },
//       ]
//     : [];

//   const activities = statsData
//     ? [
//         { label: "New Added", value: statsData.newAdded ?? 0 },
//         { label: "Dead", value: statsData.dead ?? 0 },
//         { label: "Absent", value: statsData.absent ?? 0, danger: true },
//         { label: "Shifted", value: statsData.shifted ?? 0, danger: true },
//         { label: "Duplicate", value: statsData.duplicate ?? 0, danger: true },
//         { label: "Unmapped", value: statsData.unmapped ?? 0 },
//         { label: "Percentage", value: `${statsData.percentage ?? "0.00"}%` },
//       ]
//     : [];

//   return (
//     <div className="dashboard-page-wrap">
//       {loading ? (
//         <p className="dashboard-muted-text">Loading dashboard...</p>
//       ) : error ? (
//         <p className="dashboard-muted-text" style={{ color: "red" }}>
//           {error}
//         </p>
//       ) : (
//         <>
//           <div className="dashboard-stats-grid">
//             {stats.map((item) => (
//               <div className="dashboard-stat-card" key={item.title}>
//                 <p>{item.title}</p>
//                 <h3>{item.value}</h3>
//               </div>
//             ))}
//           </div>

//           <div className="dashboard-grid-two">
//             <div className="dashboard-card">
//               <div className="dashboard-card-header">
//                 <h3>Recent Activity</h3>
//               </div>

//               {/* FULL WIDTH GRID */}
//               <div
//                 style={{
//                   display: "grid",
//                   gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//                   gap: "16px",
//                   width: "100%",
//                 }}
//               >
//                 {activities.map((item, index) => (
//                   <div
//                     key={index}
//                     style={{
//                       padding: "20px",
//                       borderRadius: "16px",

//                       // 🔥 RED ITEMS STYLE
//                       background: item.danger
//                         ? "linear-gradient(135deg, #ffe4e6, #fecdd3)"
//                         : "linear-gradient(135deg, #fff7ed, #ffedd5)",

//                       border: item.danger
//                         ? "1px solid #fca5a5"
//                         : "1px solid #fed7aa",

//                       boxShadow: item.danger
//                         ? "0 8px 20px rgba(255, 0, 0, 0.08)"
//                         : "0 8px 20px rgba(255, 106, 0, 0.08)",

//                       transition: "0.3s",
//                     }}
//                   >
//                     <p
//                       style={{
//                         marginBottom: "8px",
//                         fontWeight: "600",
//                         fontSize: "14px",
//                         color: item.danger ? "#991b1b" : "#9a3412",
//                       }}
//                     >
//                       {item.label}
//                     </p>

//                     <h3
//                       style={{
//                         margin: 0,
//                         fontSize: "28px",
//                         fontWeight: "800",
//                         color: item.danger ? "#b91c1c" : "#ea580c",
//                       }}
//                     >
//                       {item.value}
//                     </h3>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }


















// import React, { useEffect, useState } from "react";

// export default function Dashboard({ token, setActiveTab }) {
//   const [statsData, setStatsData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const API_BASE_URL =
//     "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         `${API_BASE_URL}/api/admin-dashboard/overall`,
//         {
//           method: "GET",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const rawText = await response.text();

//       let result;
//       try {
//         result = JSON.parse(rawText);
//       } catch (e) {
//         throw new Error("Dashboard API error");
//       }

//       if (!response.ok) {
//         throw new Error(result.message || "Failed to fetch dashboard data");
//       }

//       setStatsData(result);
//     } catch (err) {
//       console.error("Error fetching dashboard data:", err);
//       setError(err.message || "Failed to load dashboard data");
//       setStatsData(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       fetchDashboardData();
//     }
//   }, [token]);

//   const d = statsData || {};

//   const openNewAdded = () => {
//     setActiveTab("addedVoters");
//   };

//   return (
//     <div className="dashboard-page-wrap">
//       {loading ? (
//         <p className="dashboard-muted-text">Loading dashboard...</p>
//       ) : error ? (
//         <p className="dashboard-muted-text" style={{ color: "red" }}>
//           {error}
//         </p>
//       ) : (
//         <>
//           <div className="dashboard-stats-grid">
//             {[
//               { title: "Total", value: d.total ?? 0 },
//               { title: "Visited", value: d.visited ?? 0 },
//               { title: "Not Visited", value: d.notVisited ?? 0 },
//               { title: "Mapped", value: d.mapped ?? 0 },
//             ].map((item) => (
//               <div className="dashboard-stat-card" key={item.title}>
//                 <p>{item.title}</p>
//                 <h3>{item.value}</h3>
//               </div>
//             ))}
//           </div>

//           <div className="dashboard-card" style={{ width: "100%" }}>
//             <div className="dashboard-card-header">
//               <h3>Recent Activity</h3>
//             </div>

//             <div
//               style={{
//                 display: "grid",
//                 gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//                 gap: "16px",
//                 width: "100%",
//                 marginBottom: "16px",
//               }}
//             >
//               <div
//                 onClick={openNewAdded}
//                 style={{
//                   padding: "20px",
//                   borderRadius: "16px",
//                   background: "linear-gradient(135deg,#fff7ed,#ffedd5)",
//                   border: "1px solid #fed7aa",
//                   cursor: "pointer",
//                 }}
//               >
//                 <p style={{ color: "#9a3412", fontWeight: 700 }}>
//                   New Added
//                 </p>
//                 <h2 style={{ color: "#ea580c" }}>{d.newAdded ?? 0}</h2>
//               </div>

//               {[
//                 { label: "Dead", value: d.dead ?? 0 },
//                 { label: "Unmapped", value: d.unmapped ?? 0 },
//                 { label: "Percentage", value: `${d.percentage ?? "0.00"}%` },
//               ].map((item) => (
//                 <div
//                   key={item.label}
//                   style={{
//                     padding: "20px",
//                     borderRadius: "16px",
//                     background: "linear-gradient(135deg,#fff7ed,#ffedd5)",
//                     border: "1px solid #fed7aa",
//                   }}
//                 >
//                   <p style={{ color: "#9a3412", fontWeight: 700 }}>
//                     {item.label}
//                   </p>
//                   <h2 style={{ color: "#ea580c" }}>{item.value}</h2>
//                 </div>
//               ))}
//             </div>

//             <div
//               style={{
//                 display: "grid",
//                 gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
//                 gap: "16px",
//                 width: "100%",
//               }}
//             >
//               {[
//                 { label: "Absent", value: d.absent ?? 0 },
//                 { label: "Shifted", value: d.shifted ?? 0 },
//                 { label: "Duplicate", value: d.duplicate ?? 0 },
//               ].map((item) => (
//                 <div
//                   key={item.label}
//                   style={{
//                     padding: "22px",
//                     borderRadius: "18px",
//                     background: "linear-gradient(135deg,#ffe4e6,#fecdd3)",
//                     border: "1px solid #fca5a5",
//                   }}
//                 >
//                   <p style={{ color: "#991b1b", fontWeight: 700 }}>
//                     {item.label}
//                   </p>
//                   <h2 style={{ color: "#b91c1c" }}>{item.value}</h2>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }













import React, { useEffect, useState } from "react";

export default function Dashboard({ token, setActiveTab }) {
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_BASE_URL =
    "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/api/admin-dashboard/overall`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const rawText = await response.text();

      let result;
      try {
        result = JSON.parse(rawText);
      } catch (e) {
        throw new Error("Dashboard API error");
      }

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch dashboard data");
      }

      setStatsData(result);
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
      setError(err.message || "Failed to load dashboard data");
      setStatsData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token]);

  const d = statsData || {};

  const handleNewAddedClick = () => {
    if (setActiveTab) {
      setActiveTab("addedVoters");
    }
  };

  const redCards = [
    { label: "Absent", value: d.absent ?? 0 },
    { label: "Shifted", value: d.shifted ?? 0 },
    { label: "Duplicate", value: d.duplicate ?? 0 },
  ];

  const normalCards = [
    { label: "New Added", value: d.newAdded ?? 0, clickable: true },
    { label: "Dead", value: d.dead ?? 0 },
    { label: "Unmapped", value: d.unmapped ?? 0 },
    { label: "Percentage", value: `${d.percentage ?? "0.00"}%` },
  ];

  return (
    <div className="dashboard-page-wrap">
      {loading ? (
        <p className="dashboard-muted-text">Loading dashboard...</p>
      ) : error ? (
        <p className="dashboard-muted-text" style={{ color: "red" }}>
          {error}
        </p>
      ) : (
        <>
          <div className="dashboard-stats-grid">
            {[
              { title: "Total", value: d.total ?? 0 },
              { title: "Visited", value: d.visited ?? 0 },
              { title: "Not Visited", value: d.notVisited ?? 0 },
              { title: "Mapped", value: d.mapped ?? 0 },
            ].map((item) => (
              <div className="dashboard-stat-card" key={item.title}>
                <p>{item.title}</p>
                <h3>{item.value}</h3>
              </div>
            ))}
          </div>

          <div className="dashboard-card" style={{ width: "100%" }}>
            <div className="dashboard-card-header">
              <h3>Recent Activity</h3>
            </div>

            {/* RED CARDS - 3 IN ONE LINE */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "16px",
                width: "100%",
                marginBottom: "16px",
              }}
            >
              {redCards.map((item) => (
                <div
                  key={item.label}
                  style={{
                    padding: "22px",
                    borderRadius: "18px",
                    background: "linear-gradient(135deg, #ffe4e6, #fecdd3)",
                    border: "1px solid #fca5a5",
                    boxShadow: "0 8px 20px rgba(185, 28, 28, 0.08)",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 8px",
                      color: "#991b1b",
                      fontWeight: "700",
                    }}
                  >
                    {item.label}
                  </p>
                  <h2
                    style={{
                      margin: 0,
                      color: "#b91c1c",
                      fontSize: "28px",
                      fontWeight: "800",
                    }}
                  >
                    {item.value}
                  </h2>
                </div>
              ))}
            </div>

            {/* NORMAL CARDS */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "16px",
                width: "100%",
              }}
            >
              {normalCards.map((item) => (
                <div
                  key={item.label}
                  onClick={item.clickable ? handleNewAddedClick : undefined}
                  style={{
                    padding: "20px",
                    borderRadius: "16px",
                    background: "linear-gradient(135deg, #fff7ed, #ffedd5)",
                    border: "1px solid #fed7aa",
                    boxShadow: "0 8px 20px rgba(255, 106, 0, 0.08)",
                    cursor: item.clickable ? "pointer" : "default",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 8px",
                      color: "#9a3412",
                      fontWeight: "700",
                    }}
                  >
                    {item.label}
                  </p>
                  <h2
                    style={{
                      margin: 0,
                      color: "#ea580c",
                      fontSize: "28px",
                      fontWeight: "800",
                    }}
                  >
                    {item.value}
                  </h2>
                </div>
              ))}
            </div>
          </div>

          <style>
            {`
              @media (max-width: 900px) {
                .dashboard-card > div:nth-child(2),
                .dashboard-card > div:nth-child(3) {
                  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
                }
              }

              @media (max-width: 600px) {
                .dashboard-card > div:nth-child(2),
                .dashboard-card > div:nth-child(3) {
                  grid-template-columns: 1fr !important;
                }
              }
            `}
          </style>
        </>
      )}
    </div>
  );
}