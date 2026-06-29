import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaEnvelope, FaShieldAlt, FaSignOutAlt } from "react-icons/fa";
import API from "../services/api";
import "../styles/dashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");

  useEffect(() => {

    verifyToken();

    decodeToken();

  }, []);

  const verifyToken = async () => {

    try {

      const res = await API.get("/dashboard");

      setMessage(res.data.msg);

    }

    catch (err) {

      localStorage.removeItem("token");

      navigate("/login");

    }

  };

  const decodeToken = () => {

    const token = localStorage.getItem("token");

    if (!token) return;

    const payload = JSON.parse(atob(token.split(".")[1]));

    setEmail(payload.user);

  };

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");

  };

  return (

    <div className="dashboard-page">

      <div className="dashboard-card">

        <FaUserCircle className="avatar"/>

        <h2>Welcome 👋</h2>

        <p>{message}</p>

        <div className="info-box">

          <FaEnvelope/>

          <span>{email}</span>

        </div>

        <div className="info-box">

          <FaShieldAlt/>

          <span>JWT Verified Successfully</span>

        </div>

        <button onClick={logout}>

          <FaSignOutAlt/>

          Logout

        </button>

      </div>

    </div>

  );

}

export default Dashboard;