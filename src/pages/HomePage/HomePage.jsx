import {
  Box,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../store/slices/authSlice';
import { deleteUser } from '../../store/slices/usersSlice';
import ModalPage from '../ModalPage/ModalPage';
import { useState } from 'react';
import ModalDeleteConfirm from '../ModalPage/ModalDeleteConfirm';
function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };
  const { users } = useSelector((state) => state.users);
  const [modal, setModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [userId, setUserId] = useState(null);

  return (
    <>
      <Button onClick={handleLogout} variant="contained">
        Logout
      </Button>

      <Typography sx={{ mt: 2 }} variant="h4">
        Home Page
      </Typography>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 400 }} size="small" aria-label="a dense table">
          <TableHead>
            <TableRow>
              <TableCell>Id</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Password</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Profile</TableCell>
              <TableCell>Destroy</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.id}</TableCell>
                <TableCell>{u.username}</TableCell>
                <TableCell>{u.username + '123'}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>
                  <Button variant="text" onClick={() => navigate(`/home/${u.id}`)}>
                    View Profile
                  </Button>
                </TableCell>
                <TableCell>
                  <Button
                    onClick={() => {
                      setDeleteModal(true);
                      setUserId(u.id);
                    }}
                    variant="contained"
                    color="error">
                    X
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ textAlign: 'right' }}>
        <Button sx={{ mt: 2 }} variant="contained" onClick={() => setModal(true)}>
          Create New User
        </Button>
      </Box>
      <ModalPage open={modal} onClose={() => setModal(false)} />
      <ModalDeleteConfirm
        open={deleteModal}
        onClose={() => setDeleteModal(false)}
        userId={userId}
      />
    </>
  );
}

export default HomePage;
