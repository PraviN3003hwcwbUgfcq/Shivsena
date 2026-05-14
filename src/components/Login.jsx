// import React, { useState } from "react";
// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import bgImage from "../assets/shivsenna-bg.png";

// export default function Login({ onLogin }) {
//     const [mobile, setMobile] = useState("9999999999");
//     const [password, setPassword] = useState("admin123");
//     const [showPassword, setShowPassword] = useState(false);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError("");

//         try {
//             const response = await fetch(
//                 "http://192.168.0.105:3000/v1/api/admin/login",
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                     },
//                     body: JSON.stringify({
//                         mobile,
//                         password,
//                     }),
//                 }
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data?.message || "Login failed");
//             }

//             const token =
//                 data?.token || data?.data?.token || data?.accessToken || "";

//             const adminData =
//                 data?.admin || data?.data?.admin || data?.user || { mobile };

//             if (!token) {
//                 throw new Error("Token not found in response");
//             }

//             localStorage.setItem("adminToken", token);
//             localStorage.setItem("adminData", JSON.stringify(adminData));

//             onLogin(token, adminData);
//         } catch (err) {
//             setError(err.message || "Something went wrong");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="login-page">


//             <div className="top-moving-banner mg-4">
//                 <div className="moving-content mg-4">
//                     {/* <img src={leaderPhoto} alt="Leader" className="leader-img" /> */}
//                     <span>
//                         🚩 SHIVSENA ADMIN DASHBOARD 🚩 शिवसेना Admin Dashboard 🚩
//                     </span>
//                 </div>
//             </div>




//             <div
//                 className="login-watermark"
//             // style={{ backgroundImage: `url(${bgImage})` }}
//             // <img src=""/>

//             />

//             {/* <div className="login-dots login-dots-top" /> */}
//             {/* <div className="login-dots login-dots-bottom" /> */}
//             <img src={bgImage} alt="flag" className="img-login" />
//             <div className="login-card-modern ">
//                 {/* <div className="login-logo-wrap">
//           <img src={bgImage} alt="Logo" className="login-logo-small" />
//         </div> */}

//                 <h1 className="login-title">LOGIN</h1>
//                 {/* <p className="login-subtitle">Sign in to continue to your account</p> */}

//                 <form onSubmit={handleSubmit} className="login-form-modern">
//                     <div className="form-group-modern">
//                         <label>Mobile Number</label>
//                         <div className="input-box">
//                             <span className="input-icon"> 📞 </span>
//                             <input
//                                 type="text"
//                                 placeholder="Enter mobile number"
//                                 value={mobile}
//                                 onChange={(e) => setMobile(e.target.value)}
//                             />
//                         </div>
//                     </div>

//                     <div className="form-group-modern">
//                         <label>Password</label>
//                         <div className="input-box">
//                             <span className="input-icon">🛡️</span>

//                             <input
//                                 type={showPassword ? "text" : "password"}
//                                 placeholder="Enter password"
//                                 value={password}
//                                 onChange={(e) => setPassword(e.target.value)}
//                             />

//                             <span
//                                 className="input-icon right-icon"
//                                 onClick={() => setShowPassword(!showPassword)}
//                                 style={{ cursor: "pointer" }}
//                             >
//                                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//                             </span>
//                         </div>
//                     </div>

//                     {/* <div className="login-row">
//             <label className="remember-me">
//               <input type="checkbox" />
//               <span>Remember me</span>
//             </label>
//           </div> */}

//                     {error ? <p className="login-error">{error}</p> : null}

//                     <button
//                         type="submit"
//                         className="login-btn-modern"
//                         disabled={loading}
//                     >
//                         {loading ? "Logging in..." : "Login"}
//                     </button>
//                 </form>

//                 {/* <p className="login-footer-text">
//           © 2026 Admin Dashboard. All rights reserved.
//         </p> */}
//             </div>
//         </div>
//     );
// }

////










import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import bgImage from "../assets/shivsenna-bg.png";
import flagBg from "../assets/flag-bg.png";

export default function Login({ onLogin }) {
    const [mobile, setMobile] = useState("9999999999");
    const [password, setPassword] = useState("admin123");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                "http://shivshena-alb-415522420.ap-south-1.elb.amazonaws.com/v1/api/admin/login",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ mobile, password }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data?.message || "Login failed");
            }

            const token =
                data?.token || data?.data?.token || data?.accessToken || "";

            const adminData =
                data?.admin || data?.data?.admin || data?.user || { mobile };

            if (!token) {
                throw new Error("Token not found in response");
            }

            localStorage.setItem("adminToken", token);
            localStorage.setItem("adminData", JSON.stringify(adminData));

            onLogin(token, adminData);
        } catch (err) {
            setError(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* TOP MOVING BANNER */}
            <div className="top-moving-banner">
                <div className="moving-content">
                    <span>
                        🚩 SHIVSENA ADMIN DASHBOARD 🚩 शिवसेना Admin Dashboard 🚩
                    </span>
                </div>
            </div>

            {/* LEFT SIDE */}
            <div
                className="login-left"
                style={{ backgroundImage: `linear-gradient(rgba(255, 94, 0, 0.65), rgba(255, 94, 0, 0.65)), url(${flagBg})` }}
            >
                <img src={bgImage} alt="logo" className="login-logo-center" />
            </div>

            {/* RIGHT SIDE */}
            <div className="login-right">
                <div className="login-card-modern">

                    <h1 className="login-title">LOGIN</h1>

                    <form onSubmit={handleSubmit} className="login-form-modern">

                        <div className="form-group-modern">
                            <label>User ID</label>
                            <div className="input-box">
                                <span className="input-icon">📞</span>
                                <input
                                    type="text"
                                    placeholder="Enter mobile number"
                                    value={mobile}
                                    onChange={(e) => setMobile(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="form-group-modern">
                            <label>Password</label>
                            <div className="input-box">
                                <span className="input-icon">🛡️</span>

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />

                                <span
                                    className="input-icon right-icon"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </span>
                            </div>
                        </div>

                        {error ? <p className="login-error">{error}</p> : null}

                        <button
                            type="submit"
                            className="login-btn-modern"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>
                </div>
            </div>

        </div>
    );
}









// import React, { useState } from "react";
// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import bgImage from "../assets/shivsenna-bg.png";

// export default function Login({ onLogin }) {
//   const [mobile, setMobile] = useState("9999999999");
//   const [password, setPassword] = useState("admin123");
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <div className="login-page">
//       <div className="login-container">

//         {/* LEFT FLAG */}
//         <div className="login-flag">
//           <img src={bgImage} alt="flag" />
//           <div className="flag-overlay" />
//         </div>

//         {/* RIGHT LOGIN */}
//         <div className="login-card-modern">

//           <h1 className="login-title">LOGIN</h1>

//           <div className="form-group-modern">
//             <label>Mobile Number</label>
//             <div className="input-box">
//               <span className="input-icon">📱</span>
//               <input
//                 type="text"
//                 value={mobile}
//                 onChange={(e) => setMobile(e.target.value)}
//               />
//             </div>
//           </div>

//           <div className="form-group-modern">
//             <label>Password</label>
//             <div className="input-box">
//               <span className="input-icon">🔒</span>

//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />

//               <span
//                 className="input-icon right-icon"
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </span>
//             </div>
//           </div>

//           <button className="login-btn-modern">Login</button>
//         </div>

//       </div>
//     </div>
//   );
// }