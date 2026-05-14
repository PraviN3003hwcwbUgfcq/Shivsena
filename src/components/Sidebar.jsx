// import React from "react";
// import logo from "../assets/shivsenna-bg.png";

// export default function Sidebar({
//   activeTab,
//   setActiveTab,
//   sidebarOpen,
//   setSidebarOpen,
//   onLogout,
// }) {
//   const items = [
//     { id: "dashboard", label: "Dashboard" },
//     { id: "users", label: "Users" },
//     { id: "reports", label: "Reports" },
//     { id: "settings", label: "Settings" },
//      { id: "AddedVoters", label: "AddedVoters" },
//   ];

//   return (
//     <>
//       {sidebarOpen && (
//         <div
//           className="dashboard-sidebar-overlay"
//           onClick={() => setSidebarOpen(false)}
//         ></div>
//       )}

//       <aside className={`dashboard-sidebar ${sidebarOpen ? "show-sidebar" : ""}`}>
//         <div className="dashboard-sidebar-header">
//           <div className="sidebar-logo-box">
//             <img src={logo} alt="Shiv Sena Logo" />
//             <h2>Shiv Sena</h2>
//             <p>Admin Panel</p>
//           </div>

//           <button
//             type="button"
//             className="dashboard-sidebar-close"
//             onClick={() => setSidebarOpen(false)}
//           >
//             ✕
//           </button>
//         </div>

//         <div className="dashboard-profile-card">
//           <div className="dashboard-profile-avatar">A</div>
//           <div>
//             <h3>Admin User</h3>
//             <p>System Administrator</p>
//           </div>
//         </div>

//         <nav className="dashboard-nav">
//           {items.map((item) => (
//             <button
//               type="button"
//               key={item.id}
//               className={`dashboard-nav-btn ${
//                 activeTab === item.id ? "active-dashboard-nav" : ""
//               }`}
//               onClick={() => {
//                 setActiveTab(item.id);
//                 setSidebarOpen(false);
//               }}
//             >
//               {item.label}
//             </button>
//           ))}
//         </nav>

//         <button
//           type="button"
//           className="dashboard-logout-btn"
//           onClick={onLogout}
//         >
//           Logout
//         </button>
//       </aside>
//     </>
//   );
// }





























import React from "react";
import logo from "../assets/shivsenna1-bg.png";

export default function Sidebar({
  activeTab,
  setActiveTab,
  sidebarOpen,
  setSidebarOpen,
  onLogout,
}) {
  const items = [
    { id: "dashboard", label: "Dashboard" },
    { id: "users", label: "Users" },
    // { id: "reports", label: "Reports" },
    // { id: "settings", label: "Settings" },
    {id:"voterlist", label:"Voter List"},
    { id: "addedVoters", label: "New Added" },
     {id:"dropdown", label:"Drop Down"},
  ];

  return (
    <>
      {sidebarOpen && (
        <div
          className="dashboard-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      <aside className={`dashboard-sidebar ${sidebarOpen ? "show-sidebar" : ""}`}>
        <div className="dashboard-sidebar-header">
          <div className="sidebar-logo-box">
            <img src={logo} alt="Shiv Sena Logo" />
            <h2>Shiv Sena</h2>
            <p>Admin Panel</p>
          </div>

          <button
            type="button"
            className="dashboard-sidebar-close"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className="dashboard-profile-card">
          <div className="dashboard-profile-avatar">A</div>
          <div>
            <h3>Admin User</h3>
            <p>System Administrator</p>
          </div>
        </div>

        <nav className="dashboard-nav">
          {items.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`dashboard-nav-btn ${
                activeTab === item.id ? "active-dashboard-nav" : ""
              }`}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="dashboard-logout-btn"
          onClick={onLogout}
        >
          Logout
        </button>
      </aside>
    </>
  );
}