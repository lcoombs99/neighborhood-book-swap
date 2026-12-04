import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function ProtectedRoute({ children }) {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return <p>Checking authentication...</p>;
    }

    if (!user) {
        return <Navigate to="/authentication?mode=login" replace/>
    }

    return children;

}

export default ProtectedRoute;