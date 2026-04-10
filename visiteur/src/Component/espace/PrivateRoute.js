import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const PrivateRoute = ({ children, roles }) => {
  const { isAuthenticated, user, loading } = useContext(AuthContext);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/se_connecter" />; // Redirect to login page if not authenticated
  }

  // Check if the user's role is allowed (if roles are specified)
  if (roles && !roles.includes(user?.role)) {
    return <Navigate to="/unauthorized" />; // Redirect if the role is not allowed
  }

  return children; // Render the child components if authenticated and has proper role
};

export default PrivateRoute;
