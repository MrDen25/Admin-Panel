import { Modal, Box, Typography, Button, TextField, Stack } from '@mui/material';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createUser } from '../../store/slices/usersSlice';

export default function ModalPage({ open, onClose }) {
  const dispatch = useDispatch();
  const [loginValue, setLoginValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [emailValue, setEmailValue] = useState('');

  const handleCreateUser = (e) => {
    e.preventDefault();
    dispatch(createUser({ username: loginValue, password: passwordValue, email: emailValue }));
    onClose();
  };
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description">
      <Box
        component="form"
        onSubmit={handleCreateUser}
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 400,
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 4,
          borderRadius: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}>
        <Typography
          id="modal-title"
          variant="h5"
          component="h2"
          sx={{ textAlign: 'center', fontWeight: 600 }}>
          Create New User
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="Login"
            variant="outlined"
            fullWidth
            required
            value={loginValue}
            onChange={(e) => setLoginValue(e.target.value)}
          />
          <TextField
            label="Password"
            variant="outlined"
            type="password"
            fullWidth
            required
            value={passwordValue}
            onChange={(e) => setPasswordValue(e.target.value)}
          />
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            required
            value={emailValue}
            onChange={(e) => setEmailValue(e.target.value)}
          />
        </Stack>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
          <Button
            variant="outlined"
            color="error"
            onClick={onClose}
            sx={{ px: 3, '&:hover': { backgroundColor: '#fce4e4' } }}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" color="primary" sx={{ px: 3 }}>
            Create
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
