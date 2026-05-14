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

// const VoterList = ({ token }) => {
//   const [voters, setVoters] = useState([]);
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [total, setTotal] = useState(0);
//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [detailsLoading, setDetailsLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [selectedVoter, setSelectedVoter] = useState(null);

//   const API_BASE_URL = "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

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
//       setError(err.message || "Failed to load voters");
//       setVoters([]);
//       setTotal(0);
//       setTotalPages(1);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchVoterDetails = async (id) => {
//     try {
//       setDetailsLoading(true);
//       setSelectedVoter(null);

//       const response = await fetch(`${API_BASE_URL}/api/voters/details/${id}`, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to fetch voter details");
//       }

//       setSelectedVoter(data?.data || null);
//     } catch (err) {
//       alert(err.message || "Failed to load voter details");
//     } finally {
//       setDetailsLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) fetchVoters();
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
//                 <th>Details</th>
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
//                     <td>
//                       <button
//                         type="button"
//                         onClick={() => fetchVoterDetails(voter.id)}
//                         disabled={detailsLoading}
//                         title="View Details"
//                         style={{
//                           border: "none",
//                           background: "#fff3e8",
//                           color: "#f97316",
//                           width: "34px",
//                           height: "34px",
//                           borderRadius: "50%",
//                           cursor: "pointer",
//                           fontSize: "16px",
//                         }}
//                       >
//                         👁
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="6" style={{ textAlign: "center" }}>
//                     No voters found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         )}
//       </div>

//       {detailsLoading && (
//         <p className="dashboard-muted-text" style={{ marginTop: "16px" }}>
//           Loading voter details...
//         </p>
//       )}

//       {selectedVoter && (
//         <div
//           style={{
//             marginTop: "20px",
//             padding: "18px",
//             borderRadius: "16px",
//             background: "#fffaf6",
//             border: "1px solid #f3d6c3",
//           }}
//         >
//           <h3 style={{ marginBottom: "14px" }}>Voter Details</h3>

//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//               gap: "12px",
//             }}
//           >
//             <p><b>ID:</b> {selectedVoter.id || "-"}</p>
//             <p><b>Name:</b> {selectedVoter.applicant_full_name || "-"}</p>
//             <p><b>EPIC:</b> {selectedVoter.epic_number || "-"}</p>
//             <p><b>Age:</b> {selectedVoter.age || "-"}</p>
//             <p><b>Gender:</b> {selectedVoter.gender || "-"}</p>
//             <p><b>Relation:</b> {selectedVoter.relation_full_name || "-"}</p>
//             <p><b>AC No:</b> {selectedVoter.ac_no || "-"}</p>
//             <p><b>Part No:</b> {selectedVoter.part_no || "-"}</p>
//             <p><b>Serial No:</b> {selectedVoter.slnoinpart || "-"}</p>
//             <p><b>Status:</b> {selectedVoter.display_status || "-"}</p>
//             <p><b>Mobile:</b> {selectedVoter.formData?.mobile || "-"}</p>
//             <p><b>Education:</b> {selectedVoter.formData?.education || "-"}</p>
//             <p><b>Occupation:</b> {selectedVoter.formData?.occupation || "-"}</p>
//             <p><b>Language:</b> {selectedVoter.formData?.language || "-"}</p>
//             <p><b>Religion:</b> {selectedVoter.formData?.religion || "-"}</p>
//             <p><b>Caste:</b> {selectedVoter.formData?.caste || "-"}</p>
//             <p><b>Visit Count:</b> {selectedVoter.visit_count || "0"}</p>
//           </div>

//           <button
//             className="dashboard-primary-btn"
//             style={{ marginTop: "16px" }}
//             onClick={() => setSelectedVoter(null)}
//           >
//             Close
//           </button>
//         </div>
//       )}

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

// const VoterList = ({ token }) => {
//   const [voters, setVoters] = useState([]);
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [total, setTotal] = useState(0);
//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [detailsLoading, setDetailsLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [selectedVoter, setSelectedVoter] = useState(null);

//   const [searchEpic, setSearchEpic] = useState("");
//   const [searchAcNo, setSearchAcNo] = useState("");
//   const [searchPartNo, setSearchPartNo] = useState("");

//   const API_BASE_URL =
//     "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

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
//       setError(err.message || "Failed to load voters");
//       setVoters([]);
//       setTotal(0);
//       setTotalPages(1);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchVoterDetails = async (id) => {
//     try {
//       setDetailsLoading(true);
//       setSelectedVoter(null);

//       const response = await fetch(`${API_BASE_URL}/api/voters/details/${id}`, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to fetch voter details");
//       }

//       setSelectedVoter(data?.data || null);
//     } catch (err) {
//       alert(err.message || "Failed to load voter details");
//     } finally {
//       setDetailsLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) fetchVoters();
//   }, [page, token]);

//   const filteredVoters = voters.filter((voter) => {
//     const epicMatch = (voter.epic_number || "")
//       .toString()
//       .toLowerCase()
//       .includes(searchEpic.toLowerCase());

//     const acMatch = (voter.ac_no || "")
//       .toString()
//       .toLowerCase()
//       .includes(searchAcNo.toLowerCase());

//     const partMatch = (voter.part_no || "")
//       .toString()
//       .toLowerCase()
//       .includes(searchPartNo.toLowerCase());

//     return epicMatch && acMatch && partMatch;
//   });

//   return (
//     <div className="dashboard-card">
//       <div className="dashboard-card-header dashboard-users-header">
//         <div>
//           <h3>All Voters List</h3>
//           <p className="dashboard-muted-text">Manage all voters here</p>
//           <p className="dashboard-muted-text">
//             Total Records: {filteredVoters.length}
//           </p>
//         </div>

//         <div
//           style={{
//             display: "flex",
//             gap: "10px",
//             alignItems: "center",
//             flexWrap: "wrap",
//             justifyContent: "flex-end",
//           }}
//         >
//           <input
//             type="text"
//             placeholder="Search EPIC Number"
//             value={searchEpic}
//             onChange={(e) => setSearchEpic(e.target.value)}
//             style={{
//               padding: "10px 12px",
//               border: "1px solid #e5d4c3",
//               borderRadius: "10px",
//               outline: "none",
//               fontSize: "14px",
//             }}
//           />

//           <input
//             type="text"
//             placeholder="Search AC No"
//             value={searchAcNo}
//             onChange={(e) => setSearchAcNo(e.target.value)}
//             style={{
//               padding: "10px 12px",
//               border: "1px solid #e5d4c3",
//               borderRadius: "10px",
//               outline: "none",
//               fontSize: "14px",
//             }}
//           />

//           <input
//             type="text"
//             placeholder="Search Part No"
//             value={searchPartNo}
//             onChange={(e) => setSearchPartNo(e.target.value)}
//             style={{
//               padding: "10px 12px",
//               border: "1px solid #e5d4c3",
//               borderRadius: "10px",
//               outline: "none",
//               fontSize: "14px",
//             }}
//           />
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
//                 <th>Details</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filteredVoters.length > 0 ? (
//                 filteredVoters.map((voter, index) => (
//                   <tr key={voter.id || index}>
//                     <td>{voter.id || "-"}</td>
//                     <td>{voter.applicant_full_name || "-"}</td>
//                     <td>{voter.age || "-"}</td>
//                     <td>{voter.gender || "-"}</td>
//                     <td>{voter.epic_number || "-"}</td>
//                     <td>
//                       <button
//                         type="button"
//                         onClick={() => fetchVoterDetails(voter.id)}
//                         disabled={detailsLoading}
//                         title="View Details"
//                         style={{
//                           border: "none",
//                           background: "#fff3e8",
//                           color: "#f97316",
//                           width: "34px",
//                           height: "34px",
//                           borderRadius: "50%",
//                           cursor: "pointer",
//                           fontSize: "16px",
//                         }}
//                       >
//                         👁
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="6" style={{ textAlign: "center" }}>
//                     No voters found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         )}
//       </div>

//       {detailsLoading && (
//         <p className="dashboard-muted-text" style={{ marginTop: "16px" }}>
//           Loading voter details...
//         </p>
//       )}

//       {selectedVoter && (
//         <div
//           style={{
//             marginTop: "20px",
//             padding: "18px",
//             borderRadius: "16px",
//             background: "#fffaf6",
//             border: "1px solid #f3d6c3",
//           }}
//         >
//           <h3 style={{ marginBottom: "14px" }}>Voter Details</h3>

//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//               gap: "12px",
//             }}
//           >
//             <p><b>ID:</b> {selectedVoter.id || "-"}</p>
//             <p><b>Name:</b> {selectedVoter.applicant_full_name || "-"}</p>
//             <p><b>EPIC:</b> {selectedVoter.epic_number || "-"}</p>
//             <p><b>Age:</b> {selectedVoter.age || "-"}</p>
//             <p><b>Gender:</b> {selectedVoter.gender || "-"}</p>
//             <p><b>Relation:</b> {selectedVoter.relation_full_name || "-"}</p>
//             <p><b>AC No:</b> {selectedVoter.ac_no || "-"}</p>
//             <p><b>Part No:</b> {selectedVoter.part_no || "-"}</p>
//             <p><b>Serial No:</b> {selectedVoter.slnoinpart || "-"}</p>
//             <p><b>Status:</b> {selectedVoter.display_status || "-"}</p>
//             <p><b>Mobile:</b> {selectedVoter.formData?.mobile || "-"}</p>
//             <p><b>Education:</b> {selectedVoter.formData?.education || "-"}</p>
//             <p><b>Occupation:</b> {selectedVoter.formData?.occupation || "-"}</p>
//             <p><b>Language:</b> {selectedVoter.formData?.language || "-"}</p>
//             <p><b>Religion:</b> {selectedVoter.formData?.religion || "-"}</p>
//             <p><b>Caste:</b> {selectedVoter.formData?.caste || "-"}</p>
//             <p><b>Visit Count:</b> {selectedVoter.visit_count || "0"}</p>
//           </div>

//           <button
//             className="dashboard-primary-btn"
//             style={{ marginTop: "16px" }}
//             onClick={() => setSelectedVoter(null)}
//           >
//             Close
//           </button>
//         </div>
//       )}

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


























import React, { useEffect, useState } from "react";

const VoterList = ({ token }) => {
  const [voters, setVoters] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedVoter, setSelectedVoter] = useState(null);

  const [searchEpic, setSearchEpic] = useState("");
  const [searchAcNo, setSearchAcNo] = useState("");
  const [searchPartNo, setSearchPartNo] = useState("");

  const API_BASE_URL =
    "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

  const fetchVoters = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/api/voters/admin/list?page=${page}&limit=${limit}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch voters");
      }

      setVoters(Array.isArray(data?.data) ? data.data : []);
      setTotal(data?.total || 0);
      setTotalPages(data?.totalPages || 1);
    } catch (err) {
      setError(err.message || "Failed to load voters");
      setVoters([]);
      setTotal(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  const fetchVoterDetails = async (id) => {
    try {
      setDetailsLoading(true);
      setSelectedVoter(null);

      const response = await fetch(`${API_BASE_URL}/api/voters/details/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch voter details");
      }

      setSelectedVoter(data?.data || null);
    } catch (err) {
      alert(err.message || "Failed to load voter details");
    } finally {
      setDetailsLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchVoters();
  }, [page, token]);

  const filteredVoters = voters.filter((voter) => {
    const epicMatch = (voter.epic_number || "")
      .toString()
      .toLowerCase()
      .includes(searchEpic.toLowerCase());

    const acMatch = (voter.ac_no || "")
      .toString()
      .toLowerCase()
      .includes(searchAcNo.toLowerCase());

    const partMatch = (voter.part_no || "")
      .toString()
      .toLowerCase()
      .includes(searchPartNo.toLowerCase());

    return epicMatch && acMatch && partMatch;
  });

  const exportFilteredVoters = () => {
    if (filteredVoters.length === 0) {
      alert("No data to export");
      return;
    }

    const headers = [
      "ID",
      "Full Name",
      "Age",
      "Gender",
      "EPIC Number",
      "AC No",
      "Part No",
    ];

    const rows = filteredVoters.map((voter) => [
      voter.id || "",
      voter.applicant_full_name || "",
      voter.age || "",
      voter.gender || "",
      voter.epic_number || "",
      voter.ac_no || "",
      voter.part_no || "",
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "filtered-voters.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="dashboard-card">
        <div className="dashboard-card-header dashboard-users-header">
          <div>
            <h3>All Voters List</h3>
            <p className="dashboard-muted-text">Manage all voters here</p>
            <p className="dashboard-muted-text">
              Total Records: {filteredVoters.length}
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
              placeholder="Search EPIC Number"
              value={searchEpic}
              onChange={(e) => setSearchEpic(e.target.value)}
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
              onClick={exportFilteredVoters}
            >
              Export
            </button>
          </div>
        </div>

        <div className="dashboard-table-wrap">
          {loading ? (
            <p className="dashboard-muted-text">Loading voters...</p>
          ) : error ? (
            <p className="dashboard-muted-text" style={{ color: "red" }}>
              {error}
            </p>
          ) : (
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Full Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>EPIC Number</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>
                {filteredVoters.length > 0 ? (
                  filteredVoters.map((voter, index) => (
                    <tr key={voter.id || index}>
                      <td>{voter.id || "-"}</td>
                      <td>{voter.applicant_full_name || "-"}</td>
                      <td>{voter.age || "-"}</td>
                      <td>{voter.gender || "-"}</td>
                      <td>{voter.epic_number || "-"}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => fetchVoterDetails(voter.id)}
                          disabled={detailsLoading}
                          title="View Details"
                          style={{
                            border: "none",
                            background: "#fff3e8",
                            color: "#f97316",
                            width: "34px",
                            height: "34px",
                            borderRadius: "50%",
                            cursor: "pointer",
                            fontSize: "16px",
                          }}
                        >
                          👁
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={{ textAlign: "center" }}>
                      No voters found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>

        {detailsLoading && (
          <p className="dashboard-muted-text" style={{ marginTop: "16px" }}>
            Loading voter details...
          </p>
        )}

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

          <span className="dashboard-muted-text">
            Page {page} of {totalPages}
          </span>

          <button
            className="dashboard-primary-btn"
            onClick={() => setPage((prev) => prev + 1)}
            disabled={loading || page >= totalPages}
          >
            Next
          </button>
        </div>
      </div>

      {selectedVoter && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.35)",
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
              maxWidth: "760px",
              maxHeight: "85vh",
              overflowY: "auto",
              borderRadius: "20px",
              padding: "24px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
                gap: "12px",
              }}
            >
              <h3 style={{ margin: 0 }}>Voter Details</h3>

              <button
                type="button"
                onClick={() => setSelectedVoter(null)}
                style={{
                  border: "none",
                  background: "#fff3e8",
                  color: "#f97316",
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  fontSize: "18px",
                  fontWeight: "700",
                }}
              >
                ×
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "12px",
              }}
            >
              <p><b>ID:</b> {selectedVoter.id || "-"}</p>
              <p><b>Name:</b> {selectedVoter.applicant_full_name || "-"}</p>
              <p><b>EPIC:</b> {selectedVoter.epic_number || "-"}</p>
              <p><b>Age:</b> {selectedVoter.age || "-"}</p>
              <p><b>Gender:</b> {selectedVoter.gender || "-"}</p>
              <p><b>Relation:</b> {selectedVoter.relation_full_name || "-"}</p>
              <p><b>AC No:</b> {selectedVoter.ac_no || "-"}</p>
              <p><b>Part No:</b> {selectedVoter.part_no || "-"}</p>
              <p><b>Serial No:</b> {selectedVoter.slnoinpart || "-"}</p>
              <p><b>Status:</b> {selectedVoter.display_status || "-"}</p>
              <p><b>Mobile:</b> {selectedVoter.formData?.mobile || "-"}</p>
              <p><b>Education:</b> {selectedVoter.formData?.education || "-"}</p>
              <p><b>Occupation:</b> {selectedVoter.formData?.occupation || "-"}</p>
              <p><b>Language:</b> {selectedVoter.formData?.language || "-"}</p>
              <p><b>Religion:</b> {selectedVoter.formData?.religion || "-"}</p>
              <p><b>Caste:</b> {selectedVoter.formData?.caste || "-"}</p>
              <p><b>Visit Count:</b> {selectedVoter.visit_count || "0"}</p>
            </div>

            {/* <button
              className="dashboard-primary-btn"
              style={{ marginTop: "18px" }}
              onClick={() => setSelectedVoter(null)}
            >
              Close
            </button> */}
          </div>
        </div>
      )}
    </>
  );
};

export default VoterList;