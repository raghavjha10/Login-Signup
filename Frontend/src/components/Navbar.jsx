import { Link, useLocation, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {

    const location = useLocation();
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (

        <nav className="navbar">

            <div className="logo">
                JWT Auth
            </div>

            <div className="nav-links">

                <Link
                    className={location.pathname === "/" ? "active" : ""}
                    to="/"
                >
                    Home
                </Link>

                {!token && (
                    <>
                        <Link
                            className={`login-btn-nav ${
                                location.pathname === "/login" ? "active" : ""
                            }`}
                            to="/login"
                        >
                            Login
                        </Link>

                        <Link
                            className={`signup-btn-nav ${
                                location.pathname === "/signup" ? "active" : ""
                            }`}
                            to="/signup"
                        >
                            Register
                        </Link>
                    </>
                )}

                {token && (
                    <>
                        <Link
                            className={location.pathname === "/dashboard" ? "active" : ""}
                            to="/dashboard"
                        >
                            Dashboard
                        </Link>

                        <button onClick={logout}>
                            Logout
                        </button>
                    </>
                )}

            </div>

        </nav>

    );

}

export default Navbar;