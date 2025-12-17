import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const PrivateRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <p>Checking authenticatio...</p>; // show while checking auth
    }

    return user ? children : <Navigate to="/" replace />;
};

export default PrivateRoute;
