const BoxSizesTemplate = () => (
  <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 4 }}>
    <Box sx={{ maxWidth: 340, mx: 'auto', border: '1px dashed #ccc', p: 2 }}>
      <CardHeader
        title="Box XS (340px)"
        description="Este box tiene el tamaño para móviles (maxWidth: 340px)."
      />
    </Box>
    <Box sx={{ maxWidth: 600, mx: 'auto', border: '1px dashed #ccc', p: 2 }}>
      <CardHeader
        title="Box SM (600px)"
        description="Este box tiene el tamaño para tablets (maxWidth: 600px)."
      />
    </Box>
    <Box sx={{ maxWidth: 900, mx: 'auto', border: '1px dashed #ccc', p: 2 }}>
      <CardHeader
        title="Box MD (900px)"
        description="Este box tiene el tamaño para desktop (maxWidth: 900px)."
      />
    </Box>
  </Box>
);

export const ComparacionTamaños = {
  render: BoxSizesTemplate,
  storyName: 'Comparación de tamaños de box',
};

import type { Meta } from '@storybook/react-vite';
import CardHeader from '../components/CardHeader';
import { Box } from '@mui/material';

const meta: Meta<typeof CardHeader> = {
  title: 'Components/CardHeader',
  component: CardHeader,
  tags: ['autodocs'],
};

export default meta;
