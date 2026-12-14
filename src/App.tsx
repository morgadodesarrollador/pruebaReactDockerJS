import { useState } from 'react';
import { AppBar, Toolbar, Typography, Container, Box, Grid, Card, CardContent, Button, Chip, TextField, Stack, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import CloudIcon from '@mui/icons-material/Cloud';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

const theme = createTheme({ palette: { primary: { main: '#2448b7' }, background: { default: '#f2f5fb' } }, shape: { borderRadius: 16 } });
const tecnologias = [
  { titulo: 'React 18', descripcion: 'Componentes, estado y eventos para crear interfaces interactivas.', Icono: CodeIcon, color: '#2563eb' },
  { titulo: 'TypeScript', descripcion: 'Tipado estático para desarrollar código más seguro y mantenible.', Icono: StorageIcon, color: '#087f8c' },
  { titulo: 'Docker y Nginx', descripcion: 'Compila la aplicación y publica los archivos estáticos en tu servidor.', Icono: CloudIcon, color: '#7546bd' }
];

export default function App() {
  const [nombre, setNombre] = useState('');
  const [contador, setContador] = useState(0);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#18243d' }}>
        <Toolbar><CodeIcon sx={{ mr: 1.5 }} /><Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>PruebaReact</Typography><Chip label="React 18" sx={{ bgcolor: '#344563', color: 'white' }} /></Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Box component="header" className="hero" sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="overline" sx={{ color: '#b8d5ff', letterSpacing: 2 }}>LABORATORIO DEVOPS</Typography>
          <Typography component="h1" variant="h3" sx={{ fontWeight: 700, fontSize: { xs: '2rem', md: '3rem' }, my: 1 }}>Tu primera página React</Typography>
          <Typography sx={{ color: '#e1eaff', maxWidth: 650 }}>Una aplicación de ejemplo con Material UI, TypeScript y componentes interactivos. Lista para probar en tu entorno de desarrollo.</Typography>
        </Box>
        <Typography variant="h5" component="h2" fontWeight={700} mb={2}>Tecnologías del proyecto</Typography>
        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          {tecnologias.map(({ titulo, descripcion, Icono, color }) => <Grid item xs={12} sm={4} key={titulo}><Card variant="outlined" sx={{ height: '100%' }}><CardContent sx={{ p: 3 }}><Icono sx={{ fontSize: 38, color, mb: 1 }} /><Typography variant="h6" fontWeight={700}>{titulo}</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>{descripcion}</Typography></CardContent></Card></Grid>)}
        </Grid>
        <Card variant="outlined"><CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
          <Typography variant="h5" component="h2" fontWeight={700} mb={1}>Prueba de interactividad</Typography>
          <Typography color="text.secondary" mb={3}>Comprueba cómo React actualiza la pantalla al cambiar el estado.</Typography>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}><TextField fullWidth label="Escribe tu nombre" value={nombre} onChange={e => setNombre(e.target.value)} /><Typography aria-live="polite" variant="h6" sx={{ mt: 2 }}>¡Hola, {nombre.trim() || 'desarrollador'}!</Typography></Grid>
            <Grid item xs={12} md={6}><Typography color="text.secondary">Contador de pruebas</Typography><Typography aria-live="polite" variant="h2" fontWeight={700} color="primary">{contador}</Typography><Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap><Button variant="contained" onClick={() => setContador(c => c + 1)} startIcon={<AddIcon />}>Sumar</Button><Button variant="outlined" onClick={() => setContador(c => c - 1)} startIcon={<RemoveIcon />}>Restar</Button><Button onClick={() => setContador(0)} startIcon={<RestartAltIcon />}>Reiniciar</Button></Stack></Grid>
          </Grid>
        </CardContent></Card>
        <Typography component="footer" textAlign="center" color="text.secondary" variant="body2" sx={{ mt: 4 }}>PruebaReact · React + Material UI + TypeScript</Typography>
      </Container>
    </ThemeProvider>
  );
}
