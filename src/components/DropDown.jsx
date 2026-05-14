// import React, { useEffect, useState } from "react";

// const VoterList = ({ token }) => {
//   const [voters, setVoters] = useState([]);
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [total, setTotal] = useState(0);
//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const API_BASE_URL = "http://13.235.128.134/v1";

//   const fetchVoters = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         `${API_BASE_URL}/api/voters/admin/list?page=${page}&limit=${limit}`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to fetch voters");
//       }

//       setVoters(Array.isArray(data?.data) ? data.data : []);
//       setTotal(data?.total || 0);
//       setTotalPages(data?.totalPages || 1);
//     } catch (err) {
//       console.error("Voters API Error:", err);
//       setError(err.message || "Failed to load voters");
//       setVoters([]);
//       setTotal(0);
//       setTotalPages(1);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       fetchVoters();
//     }
//   }, [page, token]);

//   return (
//     <div className="dashboard-card">
//       <div className="dashboard-card-header dashboard-users-header">
//         <div>
//           <h3>All Voters List</h3>
//           <p className="dashboard-muted-text">Manage all voters here</p>
//           <p className="dashboard-muted-text">Total Records: {total}</p>
//         </div>
//       </div>

//       <div className="dashboard-table-wrap">
//         {loading ? (
//           <p className="dashboard-muted-text">Loading voters...</p>
//         ) : error ? (
//           <p className="dashboard-muted-text" style={{ color: "red" }}>
//             {error}
//           </p>
//         ) : (
//           <table className="dashboard-table">
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Full Name</th>
//                 <th>Age</th>
//                 <th>Gender</th>
//                 <th>EPIC Number</th>
//               </tr>
//             </thead>

//             <tbody>
//               {voters.length > 0 ? (
//                 voters.map((voter, index) => (
//                   <tr key={voter.id || index}>
//                     <td>{voter.id || "-"}</td>
//                     <td>{voter.applicant_full_name || "-"}</td>
//                     <td>{voter.age || "-"}</td>
//                     <td>{voter.gender || "-"}</td>
//                     <td>{voter.epic_number || "-"}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="5" style={{ textAlign: "center" }}>
//                     No voters found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         )}
//       </div>

//       <div
//         style={{
//           display: "flex",
//           justifyContent: "flex-end",
//           alignItems: "center",
//           gap: "10px",
//           marginTop: "16px",
//         }}
//       >
//         <button
//           className="dashboard-primary-btn"
//           onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
//           disabled={page === 1 || loading}
//         >
//           Prev
//         </button>

//         <span className="dashboard-muted-text">
//           Page {page} of {totalPages}
//         </span>

//         <button
//           className="dashboard-primary-btn"
//           onClick={() => setPage((prev) => prev + 1)}
//           disabled={loading || page >= totalPages}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default VoterList;















// import React, { useEffect, useState } from "react";

// const DropDown = ({ token }) => {
//   const [dropdowns, setDropdowns] = useState([]);
//   const [activeType, setActiveType] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const API_BASE_URL = "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

//   const fetchDropdowns = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(`${API_BASE_URL}/api/dropdown/list`, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to fetch dropdowns");
//       }

//       const list = Array.isArray(data) ? data : [];
//       setDropdowns(list);
//       setActiveType(list[0]?.type || "");
//     } catch (err) {
//       console.error("Dropdown API Error:", err);
//       setError(err.message || "Failed to load dropdowns");
//       setDropdowns([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) fetchDropdowns();
//   }, [token]);

//   const activeDropdown = dropdowns.find((item) => item.type === activeType);

//   return (
//     <div className="dashboard-card">
//       <div className="dashboard-card-header dashboard-users-header">
//         <div>
//           <h3>Dropdown List</h3>
//           <p className="dashboard-muted-text">
//             Click any dropdown type to view its values
//           </p>
//         </div>
//       </div>

//       {loading ? (
//         <p className="dashboard-muted-text">Loading dropdowns...</p>
//       ) : error ? (
//         <p className="dashboard-muted-text" style={{ color: "red" }}>
//           {error}
//         </p>
//       ) : (
//         <div className="dropdown-layout">
//           <div className="dropdown-left-card">
//             {dropdowns.map((item) => (
//               <button
//                 key={item.type}
//                 type="button"
//                 onClick={() => setActiveType(item.type)}
//                 style={{
//                   width: "100%",
//                   border: "none",
//                   padding: "14px 16px",
//                   marginBottom: "10px",
//                   borderRadius: "12px",
//                   textAlign: "left",
//                   cursor: "pointer",
//                   fontWeight: "700",
//                   color: activeType === item.type ? "#fff" : "#1f2937",
//                   background:
//                     activeType === item.type
//                       ? "linear-gradient(135deg, #ff7a18, #f04b00)"
//                       : "#fff",
//                   boxShadow:
//                     activeType === item.type
//                       ? "0 10px 20px rgba(255, 106, 0, 0.25)"
//                       : "0 4px 12px rgba(0,0,0,0.04)",
//                 }}
//               >
//                 {item.type.toUpperCase()}
//               </button>
//             ))}
//           </div>

//           <div className="dropdown-right-card">
//             <h3 style={{ marginBottom: "14px", textTransform: "capitalize" }}>
//               {activeType || "No Type Selected"}
//             </h3>

//             <table className="dashboard-table">
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Value</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {activeDropdown?.values?.length > 0 ? (
//                   activeDropdown.values.map((val) => (
//                     <tr key={val.id}>
//                       <td>{val.id}</td>
//                       <td>{val.value}</td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="2" style={{ textAlign: "center" }}>
//                       No values found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DropDown;








// import React, { useEffect, useState } from "react";

// const DropDown = ({ token }) => {
//   const [dropdowns, setDropdowns] = useState([]);
//   const [activeType, setActiveType] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [newValue, setNewValue] = useState("");
//   const [searchText, setSearchText] = useState("");

//   const API_BASE_URL =
//     "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

//   const fetchDropdowns = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(`${API_BASE_URL}/api/dropdown/list`, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to fetch dropdowns");
//       }

//       const list = Array.isArray(data) ? data : [];
//       setDropdowns(list);
//       setActiveType(list[0]?.type || "");
//     } catch (err) {
//       console.error("Dropdown API Error:", err);
//       setError(err.message || "Failed to load dropdowns");
//       setDropdowns([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) fetchDropdowns();
//   }, [token]);

//   const activeDropdown = dropdowns.find((item) => item.type === activeType);

//   const filteredValues =
//     activeDropdown?.values?.filter((val) =>
//       val.value.toLowerCase().includes(searchText.toLowerCase())
//     ) || [];

//   const handleAdd = async () => {
//     if (!newValue.trim()) {
//       alert("Please enter value");
//       return;
//     }

//     if (!activeType) {
//       alert("Please select dropdown type");
//       return;
//     }

//     try {
//       const response = await fetch(`${API_BASE_URL}/api/dropdown/add`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           type: activeType,
//           value: newValue.trim(),
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to add value");
//       }

//       setNewValue("");
//       fetchDropdowns();
//     } catch (err) {
//       console.error("Add Dropdown Error:", err);
//       alert(err.message || "Failed to add value");
//     }
//   };

//   const handleDelete = async (id) => {
//     const confirmDelete = window.confirm(
//       "Do you really want to remove this value?"
//     );

//     if (!confirmDelete) return;

//     try {
//       const response = await fetch(`${API_BASE_URL}/api/dropdown/delete`, {
//         method: "DELETE",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           id: id,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to delete value");
//       }

//       fetchDropdowns();
//     } catch (err) {
//       console.error("Delete Error:", err);
//       alert(err.message || "Delete failed");
//     }
//   };

//   return (
//     <div className="dashboard-card">
//       <div className="dashboard-card-header dashboard-users-header">
//         <div>
//           <h3>Dropdown List</h3>
//           <p className="dashboard-muted-text">
//             Click any dropdown type to view its values
//           </p>
//         </div>
//       </div>

//       {loading ? (
//         <p className="dashboard-muted-text">Loading dropdowns...</p>
//       ) : error ? (
//         <p className="dashboard-muted-text" style={{ color: "red" }}>
//           {error}
//         </p>
//       ) : (
//         <div className="dropdown-layout">
//           <div className="dropdown-left-card">
//             {dropdowns.map((item) => (
//               <button
//                 key={item.type}
//                 type="button"
//                 onClick={() => {
//                   setActiveType(item.type);
//                   setSearchText("");
//                 }}
//                 style={{
//                   width: "100%",
//                   border: "none",
//                   padding: "14px 16px",
//                   marginBottom: "10px",
//                   borderRadius: "12px",
//                   textAlign: "left",
//                   cursor: "pointer",
//                   fontWeight: "700",
//                   color: activeType === item.type ? "#fff" : "#1f2937",
//                   background:
//                     activeType === item.type
//                       ? "linear-gradient(135deg, #ff7a18, #f04b00)"
//                       : "#fff",
//                   boxShadow:
//                     activeType === item.type
//                       ? "0 10px 20px rgba(255, 106, 0, 0.25)"
//                       : "0 4px 12px rgba(0,0,0,0.04)",
//                 }}
//               >
//                 {item.type.toUpperCase()}
//               </button>
//             ))}
//           </div>

//           <div className="dropdown-right-card">
//             <h3 style={{ marginBottom: "14px", textTransform: "capitalize" }}>
//               {activeType || "No Type Selected"}
//             </h3>

//             <input
//               type="text"
//               value={searchText}
//               onChange={(e) => setSearchText(e.target.value)}
//               placeholder="Search value..."
//               style={{
//                 width: "260px",
//                 padding: "12px 14px",
//                 borderRadius: "10px",
//                 border: "1px solid #ddd",
//                 outline: "none",
//                 marginBottom: "12px",
//                 display: "block",
//               }}
//             />

//             <div
//               style={{
//                 display: "flex",
//                 gap: "10px",
//                 marginBottom: "16px",
//                 maxWidth: "420px",
//               }}
//             >
//               <input
//                 type="text"
//                 value={newValue}
//                 onChange={(e) => setNewValue(e.target.value)}
//                 placeholder="Enter value"
//                 style={{
//                   width: "260px",
//                   padding: "12px 14px",
//                   borderRadius: "10px",
//                   border: "1px solid #ddd",
//                   outline: "none",
//                 }}
//               />

//               <button
//                 type="button"
//                 onClick={handleAdd}
//                 style={{
//                   whiteSpace: "nowrap",
//                   border: "none",
//                   padding: "12px 18px",
//                   borderRadius: "10px",
//                   cursor: "pointer",
//                   fontWeight: "700",
//                   color: "#fff",
//                   background: "linear-gradient(135deg, #ff7a18, #f04b00)",
//                 }}
//               >
//                 Add
//               </button>
//             </div>

//             <table className="dashboard-table">
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Value</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredValues.length > 0 ? (
//                   filteredValues.map((val) => (
//                     <tr key={val.id}>
//                       <td>{val.id}</td>
//                       <td>{val.value}</td>
//                       <td>
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(val.id)}
//                           style={{
//                             padding: "7px 12px",
//                             borderRadius: "8px",
//                             border: "none",
//                             background: "#dc2626",
//                             color: "#fff",
//                             cursor: "pointer",
//                             fontWeight: "600",
//                           }}
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="3" style={{ textAlign: "center" }}>
//                       No values found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DropDown;








































import React, { useEffect, useState } from "react";

const DropDown = ({ token }) => {
  const [dropdowns, setDropdowns] = useState([]);
  const [activeType, setActiveType] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [searchText, setSearchText] = useState("");
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [newValue, setNewValue] = useState("");

  const API_BASE_URL =
    "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

  const fetchDropdowns = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_BASE_URL}/api/dropdown/list`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch dropdowns");
      }

      const list = Array.isArray(data) ? data : [];
      setDropdowns(list);
      setActiveType(list[0]?.type || "");
    } catch (err) {
      console.error("Dropdown API Error:", err);
      setError(err.message || "Failed to load dropdowns");
      setDropdowns([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchDropdowns();
  }, [token]);

  const activeDropdown = dropdowns.find((item) => item.type === activeType);

  const filteredValues =
    activeDropdown?.values?.filter((val) =>
      val.value.toLowerCase().includes(searchText.toLowerCase())
    ) || [];

  const handleAdd = async () => {
    if (!newValue.trim()) {
      alert("Please enter value");
      return;
    }

    if (!activeType) {
      alert("Please select dropdown type");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/dropdown/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          type: activeType,
          value: newValue.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add value");
      }

      setNewValue("");
      setShowAddPopup(false);
      fetchDropdowns();
    } catch (err) {
      console.error("Add Dropdown Error:", err);
      alert(err.message || "Failed to add value");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Do you really want to remove this value?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/dropdown/delete`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete value");
      }

      fetchDropdowns();
    } catch (err) {
      console.error("Delete Error:", err);
      alert(err.message || "Delete failed");
    }
  };

  return (
    <div className="dashboard-card dropdown-main-card">
      <div className="dashboard-card-header dashboard-users-header">
        <div>
          <h3>Dropdown List</h3>
          <p className="dashboard-muted-text">
            Click any dropdown type to view its values
          </p>
        </div>
      </div>

      {loading ? (
        <p className="dashboard-muted-text">Loading dropdowns...</p>
      ) : error ? (
        <p className="dashboard-muted-text" style={{ color: "red" }}>
          {error}
        </p>
      ) : (
        <div className="dropdown-layout dropdown-responsive-layout">
          <div className="dropdown-left-card dropdown-responsive-left">
            {dropdowns.map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() => {
                  setActiveType(item.type);
                  setSearchText("");
                }}
                style={{
                  width: "100%",
                  border: "none",
                  padding: "14px 16px",
                  marginBottom: "10px",
                  borderRadius: "12px",
                  textAlign: "left",
                  cursor: "pointer",
                  fontWeight: "700",
                  color: activeType === item.type ? "#fff" : "#1f2937",
                  background:
                    activeType === item.type
                      ? "linear-gradient(135deg, #ff7a18, #f04b00)"
                      : "#fff",
                  boxShadow:
                    activeType === item.type
                      ? "0 10px 20px rgba(255, 106, 0, 0.25)"
                      : "0 4px 12px rgba(0,0,0,0.04)",
                }}
              >
                {item.type.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="dropdown-right-card dropdown-responsive-right">
            <div
              className="dropdown-top-actions"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "14px",
                gap: "12px",
              }}
            >
              <h3 style={{ margin: 0, textTransform: "capitalize" }}>
                {activeType || "No Type Selected"}
              </h3>

              <button
                type="button"
                onClick={() => setShowAddPopup(true)}
                style={{
                  whiteSpace: "nowrap",
                  border: "none",
                  padding: "11px 18px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "700",
                  color: "#fff",
                  background: "linear-gradient(135deg, #ff7a18, #f04b00)",
                  boxShadow: "0 10px 20px rgba(255, 106, 0, 0.25)",
                }}
              >
                + Add Value
              </button>
            </div>

            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search value..."
              style={{
                width: "260px",
                maxWidth: "100%",
                padding: "12px 14px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                outline: "none",
                marginBottom: "12px",
                display: "block",
                boxSizing: "border-box",
              }}
            />

            <div style={{ width: "100%", overflowX: "auto" }}>
              <table className="dashboard-table" style={{ minWidth: "520px" }}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Value</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredValues.length > 0 ? (
                    filteredValues.map((val) => (
                      <tr key={val.id}>
                        <td>{val.id}</td>
                        <td>{val.value}</td>
                        <td>
                          <button
                            type="button"
                            onClick={() => handleDelete(val.id)}
                            style={{
                              padding: "7px 12px",
                              borderRadius: "8px",
                              border: "none",
                              background: "#dc2626",
                              color: "#fff",
                              cursor: "pointer",
                              fontWeight: "600",
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" style={{ textAlign: "center" }}>
                        No values found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {showAddPopup && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "transparent",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
            padding: "16px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: "360px",
              maxWidth: "100%",
              background: "#fff",
              borderRadius: "18px",
              padding: "22px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
            }}
          >
            <h3 style={{ marginBottom: "8px", color: "#1f2937" }}>
              Add New Value
            </h3>

            <p
              style={{
                marginBottom: "16px",
                color: "#6b7280",
                fontSize: "14px",
              }}
            >
              Add value in {activeType}
            </p>

            <input
              type="text"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="Enter value"
              autoFocus
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                outline: "none",
                marginBottom: "18px",
                boxSizing: "border-box",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setShowAddPopup(false);
                  setNewValue("");
                }}
                style={{
                  border: "none",
                  padding: "10px 16px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "700",
                  background: "#e5e7eb",
                  color: "#1f2937",
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleAdd}
                style={{
                  border: "none",
                  padding: "10px 16px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "700",
                  color: "#fff",
                  background: "linear-gradient(135deg, #ff7a18, #f04b00)",
                }}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      <style>
        {`
          .dropdown-responsive-layout {
            width: 100%;
            max-width: 100%;
            box-sizing: border-box;
          }

          .dropdown-responsive-left,
          .dropdown-responsive-right {
            box-sizing: border-box;
            min-width: 0;
          }

          @media (max-width: 768px) {
            .dropdown-main-card {
              padding: 14px !important;
              overflow: hidden;
            }

            .dropdown-responsive-layout {
              display: flex !important;
              flex-direction: column !important;
              gap: 16px !important;
            }

            .dropdown-responsive-left,
            .dropdown-responsive-right {
              width: 100% !important;
              max-width: 100% !important;
            }

            .dropdown-responsive-left {
              max-height: 360px;
              overflow-y: auto;
            }

            .dropdown-top-actions {
              align-items: flex-start !important;
              flex-direction: column !important;
            }

            .dropdown-top-actions button {
              width: 100% !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default DropDown;