import { Modal, Box, Typography, Stack, Button, TextField } from '@mui/material';
import { useDispatch } from 'react-redux';
import { deleteUser } from '../../store/slices/usersSlice';

function ModalDeleteConfirm({ open, onClose, userId }) {
  const dispatch = useDispatch();
  const handleDelete = () => {
    dispatch(deleteUser(userId));
    onClose();
  };
  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        aria-labelledby="modal-title"
        aria-describedby="modal-description">
        <Box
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
            Ви точно хочете видалити користувача?
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button
              variant="outlined"
              color="error"
              onClick={onClose}
              sx={{ px: 3, '&:hover': { backgroundColor: '#fce4e4' } }}>
              Cancel
            </Button>
            <Button onClick={handleDelete} variant="contained" color="primary" sx={{ px: 3 }}>
              Yes
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
}

export default ModalDeleteConfirm;
