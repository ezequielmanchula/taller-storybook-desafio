import { Stack } from '@mui/material';
import CardContainer from './CardContainer';
import CardHeader from './CardHeader';
import NameForm from './NameForm';
import ActionButtons from './ActionButtons';

const RefactoredShowcase = () => (
  <CardContainer>
    <Stack spacing={3} alignItems="center">
      <CardHeader 
        title="Titulo de la Tarjeta" 
        description="Este componente fue modificado para mejorar su responsividad, estética y posición." 
      />
      <NameForm />
      <ActionButtons />
    </Stack>
  </CardContainer>
);

export default RefactoredShowcase;
