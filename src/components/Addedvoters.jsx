// import React, { useEffect, useState } from "react";

// const AddedVoters = ({ token }) => {
//   const [voters, setVoters] = useState([]);
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const API_BASE_URL = "http://192.168.0.101:3000/v1";

//   const fetchVoters = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         `${API_BASE_URL}/api/added-voters?page=${page}&limit=${limit}`,
//         {
//           method: "GET",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const rawText = await response.text();
//       console.log("RAW VOTERS:", rawText);

//       let result;
//       try {
//         result = JSON.parse(rawText);
//       } catch (e) {
//         throw new Error("API JSON return nahi kar rahi");
//       }

//       if (!response.ok) {
//         throw new Error(result.message || "Failed to fetch voters");
//       }

//       setVoters(Array.isArray(result.data) ? result.data : []);
//     } catch (err) {
//       console.error("Error:", err);
//       setError(err.message || "Failed to load voters");
//       setVoters([]);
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
//           <h3>Added Voters</h3>
//           <p className="dashboard-muted-text">
//             All newly added voters list
//           </p>
//         </div>
//       </div>

//       <div className="dashboard-table-wrap">
//         {loading ? (
//           <p className="dashboard-muted-text">Loading...</p>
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
//                 <th>Gender</th>
//                 <th>Age</th>
//                 <th>AC No</th>
//                 <th>Part No</th>
//               </tr>
//             </thead>

//             <tbody>
//               {voters.length > 0 ? (
//                 voters.map((voter, index) => (
//                   <tr key={voter.id || index}>
//                     <td>{voter.id || "-"}</td>
//                     <td>{voter.name || "-"}</td>
//                     <td>{voter.gender || "-"}</td>
//                     <td>{voter.age || "-"}</td>
//                     <td>{voter.ac_no || "-"}</td>
//                     <td>{voter.part_no || "-"}</td>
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

//       <div
//         style={{
//           display: "flex",
//           justifyContent: "flex-end",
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
//           disabled={loading || voters.length < limit}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AddedVoters;


























// import React, { useEffect, useState } from "react";

// const AddedVoters = ({ token }) => {
//   const [voters, setVoters] = useState([]);
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const API_BASE_URL = "http://192.168.0.101:3000/v1";

//   const fetchVoters = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       console.log("TOKEN:", token);

//       const response = await fetch(
//         `${API_BASE_URL}/api/added-voters/admin/all?page=${page}&limit=${limit}`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       console.log("STATUS:", response.status);
//       console.log("CONTENT-TYPE:", response.headers.get("content-type"));

//       const rawText = await response.text();
//       console.log("RAW RESPONSE:", rawText);

//       let result;
//       try {
//         result = JSON.parse(rawText);
//       } catch (e) {
//         throw new Error("Response JSON ");
//       }

//       console.log("PARSED RESPONSE:", result);

//       if (!response.ok) {
//         throw new Error(result.message || "Failed to fetch voters");
//       }

//       let votersArray = [];

//       if (Array.isArray(result)) {
//         votersArray = result;
//       } else if (Array.isArray(result.data)) {
//         votersArray = result.data;
//       } else if (Array.isArray(result.voters)) {
//         votersArray = result.voters;
//       } else if (Array.isArray(result.data?.voters)) {
//         votersArray = result.data.voters;
//       } else if (Array.isArray(result.results)) {
//         votersArray = result.results;
//       }

//       console.log("FINAL ARRAY:", votersArray);

//       setVoters(votersArray);
//     } catch (err) {
//       console.error("FETCH ERROR:", err);
//       setError(err.message || "Failed to load voters");
//       setVoters([]);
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
//           <h3>All newly added voters list</h3>
//           {/* <p className="dashboard-muted-text">All newly added voters list</p> */}
//         </div>
//       </div>

//       <div className="dashboard-table-wrap">
//         {loading ? (
//           <p className="dashboard-muted-text">Loading...</p>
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
//                 <th>Gender</th>
//                 <th>Age</th>
//                 <th>AC No</th>
//                 <th>Part No</th>
//               </tr>
//             </thead>

//             <tbody>
//               {voters.length > 0 ? (
//                 [...voters].reverse().map((voter, index) => (
//                   <tr key={voter.id || index}>
//                     <td>{voter.id || "-"}</td>
//                     <td>{voter.name || "-"}</td>
//                     <td>{voter.gender || "-"}</td>
//                     <td>{voter.age || "-"}</td>
//                     <td>{voter.ac_no || "-"}</td>
//                     <td>{voter.part_no || "-"}</td>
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

//       <div
//         style={{
//           display: "flex",
//           justifyContent: "flex-end",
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
//           disabled={loading || voters.length < limit}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AddedVoters;

















// import React, { useEffect, useState } from "react";

// const AddedVoters = ({ token }) => {
//   const [voters, setVoters] = useState([]);
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [totalCount, setTotalCount] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const API_BASE_URL = "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

//   const fetchVoters = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         `${API_BASE_URL}/api/added-voters/admin/all?page=${page}&limit=${limit}`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const rawText = await response.text();
//       console.log("RAW RESPONSE:", rawText);

//       let result = JSON.parse(rawText);
//       console.log("PARSED RESPONSE:", result);

//       if (!response.ok) {
//         throw new Error(result.message || "Failed to fetch voters");
//       }

//       let votersArray = [];

//       if (Array.isArray(result)) {
//         votersArray = result;
//       } else if (Array.isArray(result.data)) {
//         votersArray = result.data;
//       } else if (Array.isArray(result.voters)) {
//         votersArray = result.voters;
//       } else if (Array.isArray(result.data?.voters)) {
//         votersArray = result.data.voters;
//       } else if (Array.isArray(result.results)) {
//         votersArray = result.results;
//       } else if (Array.isArray(result.data?.data)) {
//         votersArray = result.data.data;
//       }

//       // 🔥 IMPORTANT: count fallback fix
//       const dynamicCount =
//         result?.count ??
//         result?.totalCount ??
//         result?.total ??
//         result?.pagination?.total ??
//         result?.data?.count ??
//         result?.data?.totalCount ??
//         result?.data?.total ??
//         result?.data?.pagination?.total ??
//         votersArray.length; // 👈 fallback

//       setVoters(votersArray);
//       setTotalCount(dynamicCount);

//       console.log("FINAL COUNT:", dynamicCount);
//     } catch (err) {
//       console.error("FETCH ERROR:", err);
//       setError(err.message || "Failed to load voters");
//       setVoters([]);
//       setTotalCount(0);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       fetchVoters();
//     }
//   }, [page, token]);

//   // 🔥 NEXT button logic fix
//   const hasNextPage =
//     totalCount > 0 ? page * limit < totalCount : voters.length === limit;

//   return (
//     <div className="dashboard-card">
//       <div className="dashboard-card-header dashboard-users-header">
//         <div>
//           <h3>All newly added voters list</h3>

//           {/* ✅ COUNT ALWAYS VISIBLE */}
//           <p className="dashboard-muted-text" style={{ marginTop: "6px" }}>
//             Total Records: {totalCount || voters.length}
//           </p>
//         </div>
//       </div>

//       <div className="dashboard-table-wrap">
//         {loading ? (
//           <p className="dashboard-muted-text">Loading...</p>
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
//                 <th>Gender</th>
//                 <th>Age</th>
//                 <th>AC No</th>
//                 <th>Part No</th>
//               </tr>
//             </thead>

//             <tbody>
//               {voters.length > 0 ? (
//                 [...voters].reverse().map((voter, index) => (
//                   <tr key={voter.id || index}>
//                     <td>{voter.id || "-"}</td>
//                     <td>{voter.name || "-"}</td>
//                     <td>{voter.gender || "-"}</td>
//                     <td>{voter.age || "-"}</td>
//                     <td>{voter.ac_no || "-"}</td>
//                     <td>{voter.part_no || "-"}</td>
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

//       <div
//         style={{
//           display: "flex",
//           justifyContent: "flex-end",
//           gap: "10px",
//           marginTop: "16px",
//           alignItems: "center",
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
//           disabled={loading || !hasNextPage}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AddedVoters;






































import React, { useEffect, useState } from "react";

const AddedVoters = ({ token }) => {
  const [voters, setVoters] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_BASE_URL = "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1";

  const fetchVoters = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/api/added-voters/admin/all?page=${page}&limit=${limit}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const rawText = await response.text();
      console.log("RAW RESPONSE:", rawText);

      let result = JSON.parse(rawText);
      console.log("PARSED RESPONSE:", result);

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch voters");
      }

      let votersArray = [];

      if (Array.isArray(result)) {
        votersArray = result;
      } else if (Array.isArray(result.data)) {
        votersArray = result.data;
      } else if (Array.isArray(result.voters)) {
        votersArray = result.voters;
      } else if (Array.isArray(result.data?.voters)) {
        votersArray = result.data.voters;
      } else if (Array.isArray(result.results)) {
        votersArray = result.results;
      } else if (Array.isArray(result.data?.data)) {
        votersArray = result.data.data;
      }

      // 🔥 IMPORTANT: count fallback fix
      const dynamicCount =
        result?.count ??
        result?.totalCount ??
        result?.total ??
        result?.pagination?.total ??
        result?.data?.count ??
        result?.data?.totalCount ??
        result?.data?.total ??
        result?.data?.pagination?.total ??
        votersArray.length; // 👈 fallback

      setVoters(votersArray);
      setTotalCount(dynamicCount);

      console.log("FINAL COUNT:", dynamicCount);
    } catch (err) {
      console.error("FETCH ERROR:", err);
      setError(err.message || "Failed to load voters");
      setVoters([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchVoters();
    }
  }, [page, token]);

  // 🔥 NEXT button logic fix
  const hasNextPage =
    totalCount > 0 ? page * limit < totalCount : voters.length === limit;

  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header dashboard-users-header">
        <div>
          <h3>All newly added voters list</h3>

          {/* ✅ COUNT ALWAYS VISIBLE */}
          <p className="dashboard-muted-text" style={{ marginTop: "6px" }}>
            Total Records: {totalCount || voters.length}
          </p>
        </div>
      </div>

      <div className="dashboard-table-wrap">
        {loading ? (
          <p className="dashboard-muted-text">Loading...</p>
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
                <th>Gender</th>
                <th>Age</th>
                <th>AC No</th>
                <th>Part No</th>
              </tr>
            </thead>

            <tbody>
              {voters.length > 0 ? (
                [...voters].reverse().map((voter, index) => (
                  <tr key={voter.id || index}>
                    <td>{voter.id || "-"}</td>
                    <td>{voter.name || "-"}</td>
                    <td>{voter.gender || "-"}</td>
                    <td>{voter.age || "-"}</td>
                    <td>{voter.ac_no || "-"}</td>
                    <td>{voter.part_no || "-"}</td>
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

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "10px",
          marginTop: "16px",
          alignItems: "center",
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
  );
};

export default AddedVoters;























