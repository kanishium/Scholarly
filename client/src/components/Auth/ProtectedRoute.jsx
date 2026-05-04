import { Navigate, useLocation } from "react-router-dom";
import { isLoggedIn } from "../../utils/auth";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();

  if (!isLoggedIn()) {
    return (
      <Navigate
        to="/login"
        state={{
          redirectTo: location.pathname,
          college: location.state || null,
        }}
        replace
      />
    );
  }

  return children;
};

export default ProtectedRoute;
