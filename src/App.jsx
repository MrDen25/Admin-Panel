import './App.css';
import Login from './pages/Login/Login';
import HomePage from './pages/HomePage/HomePage';
import PrivateRoute from './routes/PrivateRoute/PrivateRoute';
import ErrorPage from './pages/ErrorPage/ErrorPage';
import CurrentUserPage from './pages/CurrentUserPage/CurrentUserPage';

import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
} from 'react-router-dom';
import { useSelector } from 'react-redux';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path="/" element={<Login />} />
      <Route
        path="/home"
        element={
          <PrivateRoute>
            <HomePage />
          </PrivateRoute>
        }
      />
      <Route
        path="/home/:usersId"
        loader={loader}
        element={
          <PrivateRoute>
            <CurrentUserPage />
          </PrivateRoute>
        }
      />
      <Route path="*" element={<ErrorPage />} />
    </Route>,
  ),
);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;

function loader({ params }) {
  return params.usersId;
}
