import { Typography, Stack } from '@mui/material';
import type { SxProps } from '@mui/material';

interface CardHeaderProps {
  title: string;
  description: string;
  sxHeader?: SxProps;
  sxDescription?: SxProps;
}

const CardHeader = ({ title, description, sxHeader, sxDescription }: CardHeaderProps) => {
  return (
    <Stack spacing={2} alignItems="center">
      <Typography
        variant="h3"
        sx={{
          color: '#595643',
          fontWeight: 800,
          letterSpacing: 1,
          textAlign: 'center',
          fontSize: { xs: 32, sm: 48, md: 64 },
          ...sxHeader,
        }}
      >
        {title}
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: '#595643',
          backgroundColor: '#ebcc6e',
          padding: 2,
          border: '2px dashed #ed834e',
          borderRadius: 2,
          fontStyle: 'italic',
          fontSize: { xs: 14, sm: 18, md: 20 },
          textAlign: 'center',
          maxWidth: { xs: 340, sm: 560, md: 660 },
          ...sxDescription,
        }}
      >
        {description}
      </Typography>
    </Stack>
  );
};

export default CardHeader;
