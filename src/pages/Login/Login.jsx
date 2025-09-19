import { Button, TextField, Box, Typography } from '@mui/material';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../store/slices/authSlice';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const [loginValue, setLoginValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loginValue === 'admin' && passwordValue === '1234') {
      console.log('Success');
      dispatch(login({ login: loginValue, password: passwordValue }));
    }
  };

  useEffect(() => {
    if (isLoggedIn === true) {
      navigate('/home');
    }
  }, [isLoggedIn]);

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          width: '300px',
          margin: '2rem auto ',
        }}>
        <Typography sx={{ mt: 2 }} variant="h4">
          Admin Panel Auth
        </Typography>
        <TextField
          label="Login"
          variant="outlined"
          value={loginValue}
          onChange={(e) => setLoginValue(e.target.value)}
          required
        />
        <TextField
          label="Password"
          variant="outlined"
          value={passwordValue}
          onChange={(e) => setPasswordValue(e.target.value)}
          required
        />
        <Button type="submit" variant="contained">
          Login
        </Button>
      </Box>
    </>
  );
}
export default Login;
