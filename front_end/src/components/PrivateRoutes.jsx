
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
// 🌸 Props: children (the protected component), allowedRoles (array of roles allowed to access)
const PrivateRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  // 🌸 If no token, redirect to login
  if (!token) {
    return <Navigate to="/login" />;
  }

  // Support hardcoded demo tokens
  if (token === 'demo-admin-token' || token === 'demo-relative-token') {
    if (allowedRoles.includes(role)) {
      return children;
    } else {
      return <Navigate to="/unauthorized" />;
    }
  }

  try {
    const decoded = jwtDecode(token);
    const userRole = decoded.role;

    // 🌸 Check if user's role is allowed
    if (allowedRoles.includes(userRole)) {
      return children;
    } else {
      return <Navigate to="/unauthorized" />;
    }
  } catch (error) {
    console.error('Invalid token:', error);
    return <Navigate to="/login" />;
  }
};

export default PrivateRoute;
