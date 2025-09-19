import { Box, Button, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function ErrorPage() {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleBack = () => {
    isLoggedIn ? navigate('/home') : navigate('/');
  };
  return (
    <>
      <Box>
        <Typography sx={{ mb: 2 }} variant="h3">
          Сторінка не знайдена
        </Typography>
        <Button onClick={handleBack} variant="contained">
          Повернутись назад
        </Button>
      </Box>
    </>
  );
}

export default ErrorPage;
