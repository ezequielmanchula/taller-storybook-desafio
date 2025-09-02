import { TextField } from '@mui/material';
import type { TextFieldProps } from '@mui/material';

const NameForm = (props: TextFieldProps) => (
  <TextField
    label="Nombre completo"
    variant="outlined"
    fullWidth
    helperText="Por favor, ingresa el nombre completo"
    sx={{
      maxWidth: {xs: 600, sm: 600, md: 700},
      backgroundColor: '#fff',
      input: {
        color: '#595643',
        fontWeight: 600,
        fontSize: { xs: 20, sm: 24 },
        textAlign: 'center',
      },
      label: {
        color: '#ebcc6e',
        fontSize: { xs: 16, sm: 18 },
      },
    }}
    {...props}
  />
);

export default NameForm;
