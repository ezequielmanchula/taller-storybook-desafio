import { Paper } from '@mui/material';
import type { ReactNode } from 'react';

interface CardContainerProps extends React.ComponentProps<typeof Paper> {
  children: ReactNode;
}

const CardContainer = ({ children, ...props }: CardContainerProps) => (
  <Paper
    elevation={2}
    sx={{
      width: '90%',
      maxWidth: 900,
      backgroundColor: '#f5ecd6',
      padding: { xs: 2, sm: 3, md: 4 },
      margin: 'auto',
      borderRadius: 3,
      boxShadow: '0 1px 1px rgba(0, 0, 0, 1)',
    }}
    {...props}
  >
    {children}
  </Paper>
);

export default CardContainer;
