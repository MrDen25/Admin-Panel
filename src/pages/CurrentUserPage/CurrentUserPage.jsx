import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  TextField,
} from '@mui/material';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLoaderData, useNavigate } from 'react-router-dom';
import { editCurrentUser } from '../../store/slices/usersSlice';
import ModalDeleteConfirm from '../ModalPage/ModalDeleteConfirm';

function CurrentUserPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userId = Number(useLoaderData());
  const { users } = useSelector((state) => state.users);

  const currentUser = users.find((u) => u.id === userId);

  const [modalDelete, setModalDelete] = useState(false);
  const [editUser, setEditUser] = useState(false);
  const [formData, setFormData] = useState({
    username: currentUser?.username || '',
    password: currentUser?.password || '',
    email: currentUser?.email || '',
  });

  useEffect(() => {
    if (!currentUser) {
      navigate('/home');
    }
  }, [currentUser, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    dispatch(editCurrentUser({ ...formData, id: currentUser.id }));
    setEditUser(false);
  };

  if (!currentUser) return null;

  return (
    <>
      <Typography variant="h3" sx={{ mb: 2 }}>
        <Button onClick={() => navigate('/home')}>Back</Button>
      </Typography>

      <Typography variant="h3" sx={{ mb: 2 }}>
        {currentUser.username.toUpperCase()} profile
      </Typography>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 400 }} size="small">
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
            <TableRow>
              <TableCell>{currentUser.id}</TableCell>

              <TableCell>
                {editUser ? (
                  <TextField
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    size="small"
                  />
                ) : (
                  currentUser.username
                )}
              </TableCell>

              <TableCell>
                {editUser ? (
                  <TextField
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    size="small"
                  />
                ) : (
                  currentUser.password
                )}
              </TableCell>

              <TableCell>
                {editUser ? (
                  <TextField
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    size="small"
                  />
                ) : (
                  currentUser.email
                )}
              </TableCell>

              <TableCell>
                {editUser ? (
                  <Button variant="contained" onClick={handleSave}>
                    Save
                  </Button>
                ) : (
                  <Button variant="outlined" onClick={() => setEditUser(true)}>
                    Edit Profile
                  </Button>
                )}
              </TableCell>

              <TableCell>
                <Button color="error" variant="contained" onClick={() => setModalDelete(true)}>
                  X
                </Button>

                <ModalDeleteConfirm
                  open={modalDelete}
                  onClose={() => setModalDelete(false)}
                  userId={currentUser.id}
                />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}

export default CurrentUserPage;
