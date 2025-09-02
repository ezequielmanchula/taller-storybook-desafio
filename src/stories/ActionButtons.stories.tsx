import ActionButtons from '../components/ActionButtons';
import { Stack, Typography } from '@mui/material';

export default {
  title: 'Components/ActionButtons',
  component: ActionButtons,
};

export const Botones = () => (
  <Stack spacing={4} alignItems="center">
    <Typography variant="h6">Predeterminado</Typography>
    <ActionButtons sx={{ mt: 4, gap: 4 }} buttonProps={{ sx: { background: '#1976d2', color: '#fff' } }} />

    <Typography variant="h6">En columna</Typography>
    <ActionButtons sx={{ flexDirection: 'column' }} />

    <Typography variant="h6">En fila</Typography>
    <ActionButtons sx={{ flexDirection: 'row' }} />
  </Stack>
);
