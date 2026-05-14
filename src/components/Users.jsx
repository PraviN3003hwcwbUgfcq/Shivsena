


// import React, { useEffect, useState } from "react";

// export default function Users() {
//   const [users, setUsers] = useState([]);
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         `http://localhost:3000/api/admin/users?page=${page}&limit=${limit}`
//       );

//       if (!response.ok) {
//         throw new Error("Failed to fetch users");
//       }

//       const result = await response.json();
//       console.log("Users API Response:", result);

//       setUsers(Array.isArray(result.data) ? result.data : []);
//     } catch (err) {
//       console.error("Error fetching users:", err);
//       setError("Failed to load users");
//       setUsers([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [page]);

//   return (
//     <div className="dashboard-card">
//       <div className="dashboard-card-header dashboard-users-header">
//         <div>
//           <h3>Users List</h3>
//           <p className="dashboard-muted-text">Manage all users here</p>
//         </div>

//         <button className="dashboard-primary-btn">Add User</button>
//       </div>

//       <div className="dashboard-table-wrap">
//         {loading ? (
//           <p className="dashboard-muted-text">Loading users...</p>
//         ) : error ? (
//           <p className="dashboard-muted-text" style={{ color: "red" }}>
//             {error}
//           </p>
//         ) : (
//           <table className="dashboard-table">
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>Mobile No</th>
//                 <th>AC No</th>
//                 <th>Part No</th>
//               </tr>
//             </thead>

//             <tbody>
//               {users.length > 0 ? (
//                 users.map((user, index) => (
//                   <tr key={user.id || index}>
//                     <td>{user.id || "-"}</td>
//                     <td>{user.name || "-"}</td>
//                     <td>{user.mobileno || "-"}</td>
//                     <td>{user.ac_no || "-"}</td>
//                     <td>{user.part_no || "-"}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="5" style={{ textAlign: "center" }}>
//                     No users found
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

//         <span className="dashboard-muted-text">Page {page}</span>

//         <button
//           className="dashboard-primary-btn"
//           onClick={() => setPage((prev) => prev + 1)}
//           disabled={loading || users.length < limit}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }











// import React, { useEffect, useState } from "react";

// export default function Users({ token }) {
//     const [users, setUsers] = useState([]);
//     const [page, setPage] = useState(1);
//     const [limit] = useState(10);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");

//     const API_BASE_URL = "http://192.168.0.101:3000/v1";

//     const resetPassword = async (userId, newPassword, token) => {
//         try {
//             const response = await fetch(
//                 "http://192.168.0.101:3000/v1/api/admin/reset-password",
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                         Authorization: `Bearer ${token}`,
//                     },
//                     body: JSON.stringify({
//                         userId,
//                         newPassword,
//                     }),
//                 }
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.message || "Failed to reset password");
//             }

//             return data;
//         } catch (err) {
//             throw err;
//         }
//     };

//     const handleReset = async (userId) => {
//         const newPassword = prompt("Enter new password");

//         if (!newPassword) return;

//         try {
//             await resetPassword(userId, newPassword, token);
//             alert("Password reset successful");
//         } catch (err) {
//             alert(err.message || "Reset failed");
//         }
//     };

//     const fetchUsers = async () => {
//         try {
//             setLoading(true);
//             setError("");

//             const response = await fetch(
//                 `${API_BASE_URL}/api/admin/users?page=${page}&limit=${limit}`,
//                 {
//                     method: "GET",
//                     headers: {
//                         "Content-Type": "application/json",
//                         Authorization: `Bearer ${token}`,
//                     },
//                 }
//             );

//             const contentType = response.headers.get("content-type") || "";
//             const rawText = await response.text();
//             console.log("RAW USERS RESPONSE:", rawText);

//             if (!contentType.includes("application/json")) {
//                 throw new Error("Users API JSON return nahi kar rahi");
//             }

//             const result = JSON.parse(rawText);
//             console.log("Users API Response:", result);

//             if (!response.ok) {
//                 throw new Error(result.message || "Failed to fetch users");
//             }

//             setUsers(Array.isArray(result.data) ? result.data : []);
//         } catch (err) {
//             console.error("Error fetching users:", err);
//             setError(err.message || "Failed to load users");
//             setUsers([]);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         if (token) {
//             fetchUsers();
//         }
//     }, [page, token]);

//     return (
//         <div className="dashboard-card">
//             <div className="dashboard-card-header dashboard-users-header">
//                 <div>
//                     <h3>Users List</h3>
//                     <p className="dashboard-muted-text">Manage all users here</p>
//                 </div>

//                 {/* <button className="dashboard-primary-btn">Add User</button> */}
//             </div>

//             <div className="dashboard-table-wrap">
//                 {loading ? (
//                     <p className="dashboard-muted-text">Loading users...</p>
//                 ) : error ? (
//                     <p className="dashboard-muted-text" style={{ color: "red" }}>
//                         {error}
//                     </p>
//                 ) : (
//                     <table className="dashboard-table">
//                         <thead>
//                             <tr>
//                                 <th>ID</th>
//                                 <th>Name</th>
//                                 <th>Mobile No</th>
//                                 <th>AC No</th>
//                                 <th>Part No</th>
//                                 <th>Action</th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             {users.length > 0 ? (
//                                 users.map((user, index) => (
//                                     <tr key={user.id || index}>
//                                         <td>{user.id || "-"}</td>
//                                         <td>{user.name || "-"}</td>
//                                         <td>{user.mobileno || "-"}</td>
//                                         <td>{user.ac_no || "-"}</td>
//                                         <td>{user.part_no || "-"}</td>

//                                         <td>
//                                             <button
//                                                 className="dashboard-primary-btn"
//                                                 onClick={() => handleReset(user.id)}
//                                             >
//                                                 Reset Password
//                                             </button>
//                                         </td>

//                                     </tr>
//                                 ))
//                             ) : (
//                                 <tr>
//                                     <td colSpan="5" style={{ textAlign: "center" }}>
//                                         No users found
//                                     </td>
//                                 </tr>
//                             )}
//                         </tbody>
//                     </table>
//                 )}
//             </div>

//             <div
//                 style={{
//                     display: "flex",
//                     justifyContent: "flex-end",
//                     alignItems: "center",
//                     gap: "10px",
//                     marginTop: "16px",
//                 }}
//             >
//                 <button
//                     className="dashboard-primary-btn"
//                     onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
//                     disabled={page === 1 || loading}
//                 >
//                     Prev
//                 </button>

//                 <span className="dashboard-muted-text">Page {page}</span>

//                 <button
//                     className="dashboard-primary-btn"
//                     onClick={() => setPage((prev) => prev + 1)}
//                     disabled={loading || users.length < limit}
//                 >
//                     Next
//                 </button>
//             </div>
//         </div>
//     );
// } 










































// import React, { useEffect, useState } from "react";

// export default function Users({ token }) {
//     const [users, setUsers] = useState([]);
//     const [page, setPage] = useState(1);
//     const [limit] = useState(10);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");

//     const [showResetModal, setShowResetModal] = useState(false);
//     const [selectedUserId, setSelectedUserId] = useState(null);
//     const [newPassword, setNewPassword] = useState("");
//     const [resetLoading, setResetLoading] = useState(false);
//     const [resetError, setResetError] = useState("");
//     const [totalCount, setTotalCount] = useState(0);

//     const API_BASE_URL = "http://192.168.0.101:3000/v1";

//     const resetPassword = async (userId, newPassword, token) => {
//         try {
//             const response = await fetch(
//                 "http://192.168.0.101:3000/v1/api/admin/reset-password",
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                         Authorization: `Bearer ${token}`,
//                     },
//                     body: JSON.stringify({
//                         userId,
//                         newPassword,
//                     }),
//                 }
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.message || "Failed to reset password");
//             }

//             return data;
//         } catch (err) {
//             throw err;
//         }
//     };

//     const handleReset = async (userId) => {
//         setSelectedUserId(userId);
//         setNewPassword("");
//         setResetError("");
//         setShowResetModal(true);
//     };

//     const closeResetModal = () => {
//         if (resetLoading) return;
//         setShowResetModal(false);
//         setSelectedUserId(null);
//         setNewPassword("");
//         setResetError("");
//     };

//     const handleResetSubmit = async () => {
//         if (!newPassword) {
//             setResetError("Enter new password");
//             return;
//         }

//         try {
//             setResetLoading(true);
//             setResetError("");
//             await resetPassword(selectedUserId, newPassword, token);
//             alert("Password reset successful");
//             closeResetModal();
//         } catch (err) {
//             setResetError(err.message || "Reset failed");
//         } finally {
//             setResetLoading(false);
//         }
//     };

//     const fetchUsers = async () => {
//         try {
//             setLoading(true);
//             setError("");

//             const response = await fetch(
//                 `${API_BASE_URL}/api/admin/users?page=${page}&limit=${limit}`,
//                 {
//                     method: "GET",
//                     headers: {
//                         "Content-Type": "application/json",
//                         Authorization: `Bearer ${token}`,
//                     },
//                 }
//             );

//             const contentType = response.headers.get("content-type") || "";
//             const rawText = await response.text();
//             console.log("RAW USERS RESPONSE:", rawText);

//             if (!contentType.includes("application/json")) {
//                 throw new Error("Users API JSON return nahi kar rahi");
//             }

//             const result = JSON.parse(rawText);
//             console.log("Users API Response:", result);

//             if (!response.ok) {
//                 throw new Error(result.message || "Failed to fetch users");
//             }

//             setUsers(Array.isArray(result.data) ? result.data : []);
//         } catch (err) {
//             console.error("Error fetching users:", err);
//             setError(err.message || "Failed to load users");
//             setUsers([]);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         if (token) {
//             fetchUsers();
//         }
//     }, [page, token]);

//     return (
//         <>
//             <div className="dashboard-card">
//                 <div className="dashboard-card-header dashboard-users-header">
//                     <div>
//                         <h3>Users List</h3>
//                         <p className="dashboard-muted-text">Manage all users here</p>
//                     </div>

//                     {/* <button className="dashboard-primary-btn">Add User</button> */}
//                 </div>

//                 <div className="dashboard-table-wrap">
//                     {loading ? (
//                         <p className="dashboard-muted-text">Loading users...</p>
//                     ) : error ? (
//                         <p className="dashboard-muted-text" style={{ color: "red" }}>
//                             {error}
//                         </p>
//                     ) : (
//                         <table className="dashboard-table">
//                             <thead>
//                                 <tr>
//                                     <th>ID</th>
//                                     <th>Name</th>
//                                     <th>Mobile No</th>
//                                     <th>AC No</th>
//                                     <th>Part No</th>
//                                     <th>Action</th>
//                                 </tr>
//                             </thead>

//                             <tbody>
//                                 {users.length > 0 ? (
//                                     users.map((user, index) => (
//                                         <tr key={user.id || index}>
//                                             <td>{user.id || "-"}</td>
//                                             <td>{user.name || "-"}</td>
//                                             <td>{user.mobileno || "-"}</td>
//                                             <td>{user.ac_no || "-"}</td>
//                                             <td>{user.part_no || "-"}</td>

//                                             <td>
//                                                 <button
//                                                     className="dashboard-primary-btn"
//                                                     onClick={() => handleReset(user.id)}
//                                                 >
//                                                     Reset Password
//                                                 </button>
//                                             </td>
//                                         </tr>
//                                     ))
//                                 ) : (
//                                     <tr>
//                                         <td colSpan="6" style={{ textAlign: "center" }}>
//                                             No users found
//                                         </td>
//                                     </tr>
//                                 )}
//                             </tbody>
//                         </table>
//                     )}
//                 </div>

//                 <div
//                     style={{
//                         display: "flex",
//                         justifyContent: "flex-end",
//                         alignItems: "center",
//                         gap: "10px",
//                         marginTop: "16px",
//                     }}
//                 >
//                     <button
//                         className="dashboard-primary-btn"
//                         onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
//                         disabled={page === 1 || loading}
//                     >
//                         Prev
//                     </button>

//                     <span className="dashboard-muted-text">Page {page}</span>

//                     <button
//                         className="dashboard-primary-btn"
//                         onClick={() => setPage((prev) => prev + 1)}
//                         disabled={loading || users.length < limit}
//                     >
//                         Next
//                     </button>
//                 </div>
//             </div>

//             {showResetModal && (
//                 <div
//                     style={{
//                         position: "fixed",
//                         inset: 0,
//                         background: "rgba(0, 0, 0, 0.35)",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         zIndex: 9999,
//                         padding: "20px",
//                     }}
//                 >
//                     <div
//                         className="dashboard-card"
//                         style={{
//                             width: "100%",
//                             maxWidth: "420px",
//                             borderRadius: "20px",
//                             padding: "24px",
//                             boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
//                         }}
//                     >
//                         <div style={{ marginBottom: "18px" }}>
//                             <h3 style={{ marginBottom: "6px" }}>Reset Password</h3>
//                             <p className="dashboard-muted-text" style={{ margin: 0 }}>
//                                 Enter a new password for user ID {selectedUserId}
//                             </p>
//                         </div>

//                         <div style={{ marginBottom: "16px" }}>
//                             <label
//                                 style={{
//                                     display: "block",
//                                     marginBottom: "8px",
//                                     fontWeight: 600,
//                                     color: "#1f2a44",
//                                 }}
//                             >
//                                 New Password
//                             </label>

//                             <input
//                                 type="password"
//                                 value={newPassword}
//                                 onChange={(e) => setNewPassword(e.target.value)}
//                                 placeholder="Enter new password"
//                                 style={{
//                                     width: "100%",
//                                     padding: "12px 14px",
//                                     border: "1px solid #e5d4c3",
//                                     borderRadius: "12px",
//                                     outline: "none",
//                                     fontSize: "14px",
//                                     background: "#fff",
//                                     boxSizing: "border-box",
//                                 }}
//                             />
//                         </div>

//                         {resetError ? (
//                             <p
//                                 style={{
//                                     color: "red",
//                                     fontSize: "14px",
//                                     marginTop: "-4px",
//                                     marginBottom: "14px",
//                                 }}
//                             >
//                                 {resetError}
//                             </p>
//                         ) : null}

//                         <div
//                             style={{
//                                 display: "flex",
//                                 justifyContent: "flex-end",
//                                 gap: "10px",
//                                 marginTop: "8px",
//                             }}
//                         >
//                             <button
//                                 onClick={closeResetModal}
//                                 disabled={resetLoading}
//                                 style={{
//                                     background: "#fff",
//                                     color: "#ff7a12",
//                                     border: "1px solid #ff7a12",
//                                     borderRadius: "12px",
//                                     padding: "10px 18px",
//                                     fontWeight: 600,
//                                     cursor: "pointer",
//                                 }}
//                             >
//                                 Cancel
//                             </button>

//                             <button
//                                 className="dashboard-primary-btn"
//                                 onClick={handleResetSubmit}
//                                 disabled={resetLoading}
//                                 style={{
//                                     minWidth: "140px",
//                                 }}
//                             >
//                                 {resetLoading ? "Updating..." : "Reset Password"}
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// }































// import React, { useEffect, useState } from "react";

// export default function Users({ token }) {
//     const [users, setUsers] = useState([]);
//     const [page, setPage] = useState(1);
//     const [limit] = useState(10);
//     const [totalCount, setTotalCount] = useState(0);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");

//     const [showResetModal, setShowResetModal] = useState(false);
//     const [selectedUserId, setSelectedUserId] = useState(null);
//     const [newPassword, setNewPassword] = useState("");
//     const [resetLoading, setResetLoading] = useState(false);
//     const [resetError, setResetError] = useState("");

//     const API_BASE_URL = "http://192.168.0.105:3000/v1";

//     const resetPassword = async (userId, newPassword, token) => {
//         try {
//             const response = await fetch(
//                 "http://192.168.0.105:3000/v1/api/admin/reset-password",
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                         Authorization: `Bearer ${token}`,
//                     },
//                     body: JSON.stringify({
//                         userId,
//                         newPassword,
//                     }),
//                 }
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.message || "Failed to reset password");
//             }

//             return data;
//         } catch (err) {
//             throw err;
//         }
//     };

//     const handleReset = async (userId) => {
//         setSelectedUserId(userId);
//         setNewPassword("");
//         setResetError("");
//         setShowResetModal(true);
//     };

//     const closeResetModal = () => {
//         if (resetLoading) return;
//         setShowResetModal(false);
//         setSelectedUserId(null);
//         setNewPassword("");
//         setResetError("");
//     };

//     const handleResetSubmit = async () => {
//         if (!newPassword) {
//             setResetError("Enter new password");
//             return;
//         }

//         try {
//             setResetLoading(true);
//             setResetError("");
//             await resetPassword(selectedUserId, newPassword, token);
//             alert("Password reset successful");
//             closeResetModal();
//         } catch (err) {
//             setResetError(err.message || "Reset failed");
//         } finally {
//             setResetLoading(false);
//         }
//     };

//     const fetchUsers = async () => {
//         try {
//             setLoading(true);
//             setError("");

//             const response = await fetch(
//                 `${API_BASE_URL}/api/admin/users?page=${page}&limit=${limit}`,
//                 {
//                     method: "GET",
//                     headers: {
//                         "Content-Type": "application/json",
//                         Authorization: `Bearer ${token}`,
//                     },
//                 }
//             );

//             const contentType = response.headers.get("content-type") || "";
//             const rawText = await response.text();
//             console.log("RAW USERS RESPONSE:", rawText);

//             if (!contentType.includes("application/json")) {
//                 throw new Error("Users API JSON return nahi kar rahi");
//             }

//             const result = JSON.parse(rawText);
//             console.log("Users API Response:", result);

//             if (!response.ok) {
//                 throw new Error(result.message || "Failed to fetch users");
//             }

//             const usersData =
//                 Array.isArray(result?.data) ? result.data :
//                 Array.isArray(result?.users) ? result.users :
//                 Array.isArray(result?.data?.users) ? result.data.users :
//                 Array.isArray(result?.data?.data) ? result.data.data :
//                 [];

//             const dynamicCount =
//                 result?.count ??
//                 result?.totalCount ??
//                 result?.total ??
//                 result?.pagination?.total ??
//                 result?.data?.count ??
//                 result?.data?.totalCount ??
//                 result?.data?.total ??
//                 result?.data?.pagination?.total ??
//                 0;

//             setUsers(usersData);
//             setTotalCount(dynamicCount);
//         } catch (err) {
//             console.error("Error fetching users:", err);
//             setError(err.message || "Failed to load users");
//             setUsers([]);
//             setTotalCount(0);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         if (token) {
//             fetchUsers();
//         }
//     }, [page, token]);

//     const hasNextPage =
//         totalCount > 0 ? page * limit < totalCount : users.length === limit;

//     return (
//         <>
//             <div className="dashboard-card">
//                 <div className="dashboard-card-header dashboard-users-header">
//                     <div>
//                         <h3>Users List</h3>
//                         <p className="dashboard-muted-text">Manage all users here</p>
//                         <p className="dashboard-muted-text">
//                             Total Records: {totalCount > 0 ? totalCount : users.length}
//                         </p>
//                     </div>
//                 </div>

//                 <div className="dashboard-table-wrap">
//                     {loading ? (
//                         <p className="dashboard-muted-text">Loading users...</p>
//                     ) : error ? (
//                         <p className="dashboard-muted-text" style={{ color: "red" }}>
//                             {error}
//                         </p>
//                     ) : (
//                         <table className="dashboard-table">
//                             <thead>
//                                 <tr>
//                                     <th>ID</th>
//                                     <th>Name</th>
//                                     <th>Mobile No</th>
//                                     <th>AC No</th>
//                                     <th>Part No</th>
//                                     <th>Action</th>
//                                 </tr>
//                             </thead>

//                             <tbody>
//                                 {users.length > 0 ? (
//                                     users.map((user, index) => (
//                                         <tr key={user.id || index}>
//                                             <td>{user.id || "-"}</td>
//                                             <td>{user.name || "-"}</td>
//                                             <td>{user.mobileno || "-"}</td>
//                                             <td>{user.ac_no || "-"}</td>
//                                             <td>{user.part_no || "-"}</td>
//                                             <td>
//                                                 <button
//                                                     className="dashboard-primary-btn"
//                                                     onClick={() => handleReset(user.id)}
//                                                 >
//                                                     Reset Password
//                                                 </button>
//                                             </td>
//                                         </tr>
//                                     ))
//                                 ) : (
//                                     <tr>
//                                         <td colSpan="6" style={{ textAlign: "center" }}>
//                                             No users found
//                                         </td>
//                                     </tr>
//                                 )}
//                             </tbody>
//                         </table>
//                     )}
//                 </div>

//                 <div
//                     style={{
//                         display: "flex",
//                         justifyContent: "flex-end",
//                         alignItems: "center",
//                         gap: "10px",
//                         marginTop: "16px",
//                     }}
//                 >
//                     <button
//                         className="dashboard-primary-btn"
//                         onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
//                         disabled={page === 1 || loading}
//                     >
//                         Prev
//                     </button>

//                     <span className="dashboard-muted-text">Page {page}</span>

//                     <button
//                         className="dashboard-primary-btn"
//                         onClick={() => setPage((prev) => prev + 1)}
//                         disabled={loading || !hasNextPage}
//                     >
//                         Next
//                     </button>
//                 </div>
//             </div>

//             {showResetModal && (
//                 <div
//                     style={{
//                         position: "fixed",
//                         inset: 0,
//                         background: "rgba(0, 0, 0, 0.35)",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         zIndex: 9999,
//                         padding: "20px",
//                     }}
//                 >
//                     <div
//                         className="dashboard-card"
//                         style={{
//                             width: "100%",
//                             maxWidth: "420px",
//                             borderRadius: "20px",
//                             padding: "24px",
//                             boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
//                         }}
//                     >
//                         <div style={{ marginBottom: "18px" }}>
//                             <h3 style={{ marginBottom: "6px" }}>Reset Password</h3>
//                             <p className="dashboard-muted-text" style={{ margin: 0 }}>
//                                 Enter a new password for user ID {selectedUserId}
//                             </p>
//                         </div>

//                         <div style={{ marginBottom: "16px" }}>
//                             <label
//                                 style={{
//                                     display: "block",
//                                     marginBottom: "8px",
//                                     fontWeight: 600,
//                                     color: "#1f2a44",
//                                 }}
//                             >
//                                 New Password
//                             </label>

//                             <input
//                                 type="password"
//                                 value={newPassword}
//                                 onChange={(e) => setNewPassword(e.target.value)}
//                                 placeholder="Enter new password"
//                                 style={{
//                                     width: "100%",
//                                     padding: "12px 14px",
//                                     border: "1px solid #e5d4c3",
//                                     borderRadius: "12px",
//                                     outline: "none",
//                                     fontSize: "14px",
//                                     background: "#fff",
//                                     boxSizing: "border-box",
//                                 }}
//                             />
//                         </div>

//                         {resetError ? (
//                             <p
//                                 style={{
//                                     color: "red",
//                                     fontSize: "14px",
//                                     marginTop: "-4px",
//                                     marginBottom: "14px",
//                                 }}
//                             >
//                                 {resetError}
//                             </p>
//                         ) : null}

//                         <div
//                             style={{
//                                 display: "flex",
//                                 justifyContent: "flex-end",
//                                 gap: "10px",
//                                 marginTop: "8px",
//                             }}
//                         >
//                             <button
//                                 onClick={closeResetModal}
//                                 disabled={resetLoading}
//                                 style={{
//                                     background: "#fff",
//                                     color: "#ff7a12",
//                                     border: "1px solid #ff7a12",
//                                     borderRadius: "12px",
//                                     padding: "10px 18px",
//                                     fontWeight: 600,
//                                     cursor: "pointer",
//                                 }}
//                             >
//                                 Cancel
//                             </button>

//                             <button
//                                 className="dashboard-primary-btn"
//                                 onClick={handleResetSubmit}
//                                 disabled={resetLoading}
//                                 style={{
//                                     minWidth: "140px",
//                                 }}
//                             >
//                                 {resetLoading ? "Updating..." : "Reset Password"}
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// }

























































import React, { useEffect, useState } from "react";

export default function Users({ token }) {
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [totalCount, setTotalCount] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [searchNameMobile, setSearchNameMobile] = useState("");
    const [searchAcNo, setSearchAcNo] = useState("");
    const [searchPartNo, setSearchPartNo] = useState("");

    const [showResetModal, setShowResetModal] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [newPassword, setNewPassword] = useState("");
    const [resetLoading, setResetLoading] = useState(false);
    const [resetError, setResetError] = useState("");

    const API_BASE_URL = "http://13.235.128.134/v1";

    const resetPassword = async (userId, newPassword, token) => {
        const response = await fetch(
            "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1/api/admin/reset-password",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ userId, newPassword }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to reset password");
        }

        return data;
    };

    const handleReset = async (userId) => {
        setSelectedUserId(userId);
        setNewPassword("");
        setResetError("");
        setShowResetModal(true);
    };

    const closeResetModal = () => {
        if (resetLoading) return;
        setShowResetModal(false);
        setSelectedUserId(null);
        setNewPassword("");
        setResetError("");
    };

    const handleResetSubmit = async () => {
        if (!newPassword) {
            setResetError("Enter new password");
            return;
        }

        try {
            setResetLoading(true);
            setResetError("");
            await resetPassword(selectedUserId, newPassword, token);
            alert("Password reset successful");
            closeResetModal();
        } catch (err) {
            setResetError(err.message || "Reset failed");
        } finally {
            setResetLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `${API_BASE_URL}/api/admin/users?page=${page}&limit=${limit}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const contentType = response.headers.get("content-type") || "";
            const rawText = await response.text();
            console.log("RAW USERS RESPONSE:", rawText);

            if (!contentType.includes("application/json")) {
                throw new Error("Users API JSON return nahi kar rahi");
            }

            const result = JSON.parse(rawText);
            console.log("Users API Response:", result);

            if (!response.ok) {
                throw new Error(result.message || "Failed to fetch users");
            }

            const usersData =
                Array.isArray(result?.data) ? result.data :
                Array.isArray(result?.users) ? result.users :
                Array.isArray(result?.data?.users) ? result.data.users :
                Array.isArray(result?.data?.data) ? result.data.data :
                [];

            const dynamicCount =
                result?.count ??
                result?.totalCount ??
                result?.total ??
                result?.pagination?.total ??
                result?.data?.count ??
                result?.data?.totalCount ??
                result?.data?.total ??
                result?.data?.pagination?.total ??
                0;

            setUsers(usersData);
            setTotalCount(dynamicCount);
        } catch (err) {
            console.error("Error fetching users:", err);
            setError(err.message || "Failed to load users");
            setUsers([]);
            setTotalCount(0);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            fetchUsers();
        }
    }, [page, token]);

    const filteredUsers = users.filter((user) => {
        const nameMobileValue = searchNameMobile.toLowerCase();

        const nameMatch = (user.name || "")
            .toString()
            .toLowerCase()
            .includes(nameMobileValue);

        const mobileMatch = (user.mobileno || "")
            .toString()
            .toLowerCase()
            .includes(nameMobileValue);

        const acMatch = (user.ac_no || "")
            .toString()
            .toLowerCase()
            .includes(searchAcNo.toLowerCase());

        const partMatch = (user.part_no || "")
            .toString()
            .toLowerCase()
            .includes(searchPartNo.toLowerCase());

        return (nameMatch || mobileMatch) && acMatch && partMatch;
    });

    const exportFilteredUsers = () => {
        if (filteredUsers.length === 0) {
            alert("No data to export");
            return;
        }

        const headers = ["ID", "Name", "Mobile No", "AC No", "Part No"];

        const rows = filteredUsers.map((user) => [
            user.id || "",
            user.name || "",
            user.mobileno || "",
            user.ac_no || "",
            user.part_no || "",
        ]);

        const csvContent = [headers, ...rows]
            .map((row) =>
                row
                    .map((value) => `"${String(value).replace(/"/g, '""')}"`)
                    .join(",")
            )
            .join("\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "filtered-users.csv";
        link.click();
        URL.revokeObjectURL(url);
    };

    const hasNextPage =
        totalCount > 0 ? page * limit < totalCount : users.length === limit;

    return (
        <>
            <div className="dashboard-card">
                <div className="dashboard-card-header dashboard-users-header">
                    <div>
                        <h3>Users List</h3>
                        <p className="dashboard-muted-text">Manage all users here</p>
                        <p className="dashboard-muted-text">
                            Total Records: {filteredUsers.length}
                        </p>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                            alignItems: "center",
                            flexWrap: "wrap",
                            justifyContent: "flex-end",
                        }}
                    >
                        <input
                            type="text"
                            placeholder="Search Name / Mobile"
                            value={searchNameMobile}
                            onChange={(e) => setSearchNameMobile(e.target.value)}
                            style={{
                                padding: "10px 12px",
                                border: "1px solid #e5d4c3",
                                borderRadius: "10px",
                                outline: "none",
                                fontSize: "14px",
                            }}
                        />

                        <input
                            type="text"
                            placeholder="Search AC No"
                            value={searchAcNo}
                            onChange={(e) => setSearchAcNo(e.target.value)}
                            style={{
                                padding: "10px 12px",
                                border: "1px solid #e5d4c3",
                                borderRadius: "10px",
                                outline: "none",
                                fontSize: "14px",
                            }}
                        />

                        <input
                            type="text"
                            placeholder="Search Part No"
                            value={searchPartNo}
                            onChange={(e) => setSearchPartNo(e.target.value)}
                            style={{
                                padding: "10px 12px",
                                border: "1px solid #e5d4c3",
                                borderRadius: "10px",
                                outline: "none",
                                fontSize: "14px",
                            }}
                        />

                        <button
                            className="dashboard-primary-btn"
                            onClick={exportFilteredUsers}
                        >
                            Export
                        </button>
                    </div>
                </div>

                <div className="dashboard-table-wrap">
                    {loading ? (
                        <p className="dashboard-muted-text">Loading users...</p>
                    ) : error ? (
                        <p className="dashboard-muted-text" style={{ color: "red" }}>
                            {error}
                        </p>
                    ) : (
                        <table className="dashboard-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Mobile No</th>
                                    <th>AC No</th>
                                    <th>Part No</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredUsers.length > 0 ? (
                                    filteredUsers.map((user, index) => (
                                        <tr key={user.id || index}>
                                            <td>{user.id || "-"}</td>
                                            <td>{user.name || "-"}</td>
                                            <td>{user.mobileno || "-"}</td>
                                            <td>{user.ac_no || "-"}</td>
                                            <td>{user.part_no || "-"}</td>
                                            <td>
                                                <button
                                                    className="dashboard-primary-btn"
                                                    onClick={() => handleReset(user.id)}
                                                >
                                                    Reset Password
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" style={{ textAlign: "center" }}>
                                            No users found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    )}
                </div>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "flex-end",
                        alignItems: "center",
                        gap: "10px",
                        marginTop: "16px",
                    }}
                >
                    <button
                        className="dashboard-primary-btn"
                        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                        disabled={page === 1 || loading}
                    >
                        Prev
                    </button>

                    <span className="dashboard-muted-text">Page {page}</span>

                    <button
                        className="dashboard-primary-btn"
                        onClick={() => setPage((prev) => prev + 1)}
                        disabled={loading || !hasNextPage}
                    >
                        Next
                    </button>
                </div>
            </div>

            {showResetModal && (
                <div
                    style={{
                        position: "fixed",
                        inset: 0,
                        background: "rgba(0, 0, 0, 0.35)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 9999,
                        padding: "20px",
                    }}
                >
                    <div
                        className="dashboard-card"
                        style={{
                            width: "100%",
                            maxWidth: "420px",
                            borderRadius: "20px",
                            padding: "24px",
                            boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
                        }}
                    >
                        <div style={{ marginBottom: "18px" }}>
                            <h3 style={{ marginBottom: "6px" }}>Reset Password</h3>
                            <p className="dashboard-muted-text" style={{ margin: 0 }}>
                                Enter a new password for user ID {selectedUserId}
                            </p>
                        </div>

                        <div style={{ marginBottom: "16px" }}>
                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "8px",
                                    fontWeight: 600,
                                    color: "#1f2a44",
                                }}
                            >
                                New Password
                            </label>

                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="Enter new password"
                                style={{
                                    width: "100%",
                                    padding: "12px 14px",
                                    border: "1px solid #e5d4c3",
                                    borderRadius: "12px",
                                    outline: "none",
                                    fontSize: "14px",
                                    background: "#fff",
                                    boxSizing: "border-box",
                                }}
                            />
                        </div>

                        {resetError ? (
                            <p
                                style={{
                                    color: "red",
                                    fontSize: "14px",
                                    marginTop: "-4px",
                                    marginBottom: "14px",
                                }}
                            >
                                {resetError}
                            </p>
                        ) : null}

                        <div
                            style={{
                                display: "flex",
                                justifyContent: "flex-end",
                                gap: "10px",
                                marginTop: "8px",
                            }}
                        >
                            <button
                                onClick={closeResetModal}
                                disabled={resetLoading}
                                style={{
                                    background: "#fff",
                                    color: "#ff7a12",
                                    border: "1px solid #ff7a12",
                                    borderRadius: "12px",
                                    padding: "10px 18px",
                                    fontWeight: 600,
                                    cursor: "pointer",
                                }}
                            >
                                Cancel
                            </button>

                            <button
                                className="dashboard-primary-btn"
                                onClick={handleResetSubmit}
                                disabled={resetLoading}
                                style={{ minWidth: "140px" }}
                            >
                                {resetLoading ? "Updating..." : "Reset Password"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}