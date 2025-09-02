import { Button, Box } from '@mui/material';
import type { SxProps } from '@mui/material';

interface ActionButtonsProps {
  labels?: {
    primary: string;
    secondary: string;
  };
  sx?: SxProps;
  buttonProps?: any;
}

const ActionButtons = ({
  labels = { primary: 'Guardar', secondary: 'Eliminar' },
  sx,
  buttonProps = {},
}: ActionButtonsProps) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: {xs: 'column', sm: 'row', md: 'row'},
        gap: 2,
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        mt: 2,
        ...sx,
      }}
    >
      <Button
        variant="contained"
        color="primary"
        sx={{
          fontSize: { xs: 16, sm: 18 },
          background: '#4e6b66',
          padding: '8px 24px',
          borderRadius: 2,
          textTransform: 'none',
          ...(buttonProps?.sx || {}),
        }}
        {...buttonProps}
      >
        {labels.primary}
      </Button>
      <Button
        variant="outlined"
        color="secondary"
        sx={{
          fontSize: { xs: 16, sm: 18 },
          padding: '8px 24px',
          borderRadius: 2,
          textTransform: 'none',
          color: '#4e6b66',
          borderColor: '#4e6b66',
          ...(buttonProps?.sx || {}),
        }}
        {...buttonProps}
      >
        {labels.secondary}
      </Button>
    </Box>
  );
};

export default ActionButtons;
