

// import React, { useState } from "react";
// import Login from "./components/Login";
// import Sidebar from "./components/Sidebar";
// import Dashboard from "./components/Dashboard";
// import Users from "./components/Users";
// import Reports from "./components/Reports";
// import Settings from "./components/Settings";
// import bgImage from "./assets/shivsenna-bg.png";

// export default function App() {
//   const [token, setToken] = useState(() => localStorage.getItem("adminToken") || "");
//   const [adminData, setAdminData] = useState(() => {
//     const saved = localStorage.getItem("adminData");
//     return saved ? JSON.parse(saved) : null;
//   });
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const getPageTitle = () => {
//     switch (activeTab) {
//       case "users":
//         return "Users";
//       case "reports":
//         return "Reports";
//       case "settings":
//         return "Settings";
//       default:
//         return "Dashboard";
//     }
//   };

//   const renderPage = () => {
//     switch (activeTab) {
//       case "users":
//         return <Users />;
//       case "reports":
//         return <Reports />;
//       case "settings":
//         return <Settings />;
//       default:
//         return <Dashboard />;
//     }
//   };

//   const handleLogin = (newToken, newAdminData) => {
//     setToken(newToken);
//     setAdminData(newAdminData);
//     setActiveTab("dashboard");
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("adminToken");
//     localStorage.removeItem("adminData");
//     setToken("");
//     setAdminData(null);
//     setActiveTab("dashboard");
//     setSidebarOpen(false);
//   };

//   if (!token) {
//     return <Login onLogin={handleLogin} />;
//   }

//   return (
//     <div className="dashboard-layout">
//       <div
//         className="dashboard-bg-logo"
//         style={{ backgroundImage: `url(${bgImage})` }}
//       />

//       <Sidebar
//         activeTab={activeTab}
//         setActiveTab={setActiveTab}
//         sidebarOpen={sidebarOpen}
//         setSidebarOpen={setSidebarOpen}
//         onLogout={handleLogout}
//       />

//       <div className="dashboard-main">
//         <header className="dashboard-topbar">
//           <div className="dashboard-topbar-left">
//             <button
//               type="button"
//               className="dashboard-menu-btn"
//               onClick={() => setSidebarOpen(true)}
//             >
//               ☰
//             </button>

//             <div>
//               <h1 className="dashboard-title">{getPageTitle()}</h1>
//               <p className="dashboard-subtitle">
//                 Welcome to your Shiv Sena admin dashboard
//               </p>
//             </div>
//           </div>

//           <div className="dashboard-topbar-right">
//             <div className="topbar-user">
//               <span className="topbar-avatar">🛡</span>
//               <span>{adminData?.name || adminData?.mobile || "Admin"}</span>
//             </div>
//           </div>
//         </header>

//         <main className="dashboard-content">{renderPage()}</main>
//       </div>
//     </div>
//   );
// }






















// import React, { useState } from "react";
// import Login from "./components/Login";
// import Sidebar from "./components/Sidebar";
// import Dashboard from "./components/Dashboard";
// import Users from "./components/Users";
// import Reports from "./components/Reports";
// import setting from "./components/Settings";
// import bgImage from "./assets/shivsenna-bg.png";
// import addedvoters from "./components/Addedvoters"



// export default function App() {
//   const [token, setToken] = useState(() => localStorage.getItem("adminToken") || "");
//   const [adminData, setAdminData] = useState(() => {
//     const saved = localStorage.getItem("adminData");
//     return saved ? JSON.parse(saved) : null;
//   });
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const getPageTitle = () => {
//     switch (activeTab) {
//       case "users":
//         return "Users";
//       case "reports":
//         return "Reports";
//       case "settings":
//         return "Settings";
//       case "addedVoters":
//       return "Added Voters";
//       default:
//         return "Dashboard";
//     }
//   };

//   const renderPage = () => {
//     switch (activeTab) {
//       case "users":
//         return <Users token={token} />;
//       case "reports":
//         return <Reports />;
//       case "settings":
//         return <Settings token={token}/>;
//        case "addedVoters":
//       return <AddedVoters token={token} />;
//       default:
//         return <Dashboard token={token} />;
//     }
//   };

//   const handleLogin = (newToken, newAdminData) => {
//     setToken(newToken);
//     setAdminData(newAdminData);
//     setActiveTab("dashboard");
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("adminToken");
//     localStorage.removeItem("adminData");
//     setToken("");
//     setAdminData(null);
//     setActiveTab("dashboard");
//     setSidebarOpen(false);
//   };

//   if (!token) {
//     return <Login onLogin={handleLogin} />;
//   }

//   return (
//     <div className="dashboard-layout">
//       <div
//         className="dashboard-bg-logo"
//         style={{ backgroundImage: `url(${bgImage})` }}
//       />

//       <Sidebar
//         activeTab={activeTab}
//         setActiveTab={setActiveTab}
//         sidebarOpen={sidebarOpen}
//         setSidebarOpen={setSidebarOpen}
//         onLogout={handleLogout}
//       />

//       <div className="dashboard-main">
//         <header className="dashboard-topbar">
//           <div className="dashboard-topbar-left">
//             <button
//               type="button"
//               className="dashboard-menu-btn"
//               onClick={() => setSidebarOpen(true)}
//             >
//               ☰
//             </button>

//             <div>
//               <h1 className="dashboard-title">{getPageTitle()}</h1>
//               <p className="dashboard-subtitle">
//                 Welcome to your Shiv Sena admin dashboard
//               </p>
//             </div>
//           </div>

//           <div className="dashboard-topbar-right">
//             <div className="topbar-user">
//               <span className="topbar-avatar">🛡</span>
//               <span>{adminData?.name || adminData?.mobile || "Admin"}</span>
//             </div>
//           </div>
//         </header>

//         <main className="dashboard-content">{renderPage()}</main>
//       </div>
//     </div>
//   );
// }







































import React, { useState } from "react";
import Login from "./components/Login";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Users from "./components/Users";
import Reports from "./components/Reports";
import Settings from "./components/Settings";
import AddedVoters from "./components/AddedVoters";
import bgImage from "./assets/shivsenna-bg.png";
import VoterList from "./components/VoterList";
import DropDown from "./components/DropDown";

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("adminToken") || "");
  const [adminData, setAdminData] = useState(() => {
    const saved = localStorage.getItem("adminData");
    return saved ? JSON.parse(saved) : null;
  });
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getPageTitle = () => {
  switch (activeTab) {
    case "users":
      return "Users";
    case "reports":
      return "Reports";
    case "settings":
      return "Settings";
    case "addedVoters":
      return "Added Voters";
    case "dropdown":
      return "Dropdown";
    case "voterlist":
       return "Voter List";
    default:
      return "Dashboard";
  }
};

 const renderPage = () => {
  switch (activeTab) {
    case "users":
      return <Users token={token} />;
    case "reports":
      return <Reports token={token} />;
    case "settings":
      return <Settings token={token} />;
    case "addedVoters":
      return <AddedVoters token={token} />;
    case "dropdown":
      return <DropDown token={token} />;
     case "voterlist":
     return <VoterList token={token} />;
    default:
      // return <Dashboard token={token} />;
      return <Dashboard token={token} setActiveTab={setActiveTab} />;
  }
};

  const handleLogin = (newToken, newAdminData) => {
    setToken(newToken);
    setAdminData(newAdminData);
    setActiveTab("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    setToken("");
    setAdminData(null);
    setActiveTab("dashboard");
    setSidebarOpen(false);
  };

  if (!token) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="dashboard-layout">
      <div
        className="dashboard-bg-logo"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onLogout={handleLogout}
      />

      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="dashboard-topbar-left">
            <button
              type="button"
              className="dashboard-menu-btn"
              onClick={() => setSidebarOpen(true)}
            >
              ☰
            </button>

            <div>
              <h1 className="dashboard-title">{getPageTitle()}</h1>
              <p className="dashboard-subtitle">
                Track, manage, and analyze voter information in one place
              </p>
            </div>
          </div>
{/* 
          <div className="dashboard-topbar-right">
            <div className="topbar-user">
              <span className="topbar-avatar">🛡</span>
              <span>{adminData?.name || adminData?.mobile || "Admin"}</span>
            </div>
          </div> */}
        </header>

        <main className="dashboard-content">{renderPage()}</main>
      </div>
    </div>
  );
}