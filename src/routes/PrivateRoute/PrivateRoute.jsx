import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

function PrivateRoute({ children }) {
  const { isLoggedIn } = useSelector((state) => state.auth);
  if (isLoggedIn === true) return children;
  else {
    return <Navigate to="/" replace />;
  }
}

export default PrivateRoute;
