'use client';
import { useState } from 'react';
import {
  Container,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
} from '@mui/material';

// Define la interfaz para los datos del formulario
interface FormData {
  name: string;
  email: string;
}

export default function Home() {
  // Estado para almacenar los datos del formulario actual
  const [formData, setFormData] = useState<FormData>({ name: '', email: '' });
  // Estado para almacenar la lista de todas las entradas del formulario
  const [entries, setEntries] = useState<FormData[]>([]);

  // Maneja los cambios en los campos de texto del formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Maneja el envío del formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Verifica que los campos no estén vacíos
    if (formData.name && formData.email) {
      // Agrega la entrada actual a la lista de entradas
      setEntries((prev) => [...prev, formData]);
      // Resetea el formulario
      setFormData({ name: '', email: '' });
    }
  };

  return (
    <Container>
      {/* Sección del formulario */}
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Formulario de Entrada
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mb: 2 }}>
          <TextField
            fullWidth
            label="Nombre"
            name="name"
            value={formData.name}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            margin="normal"
            required
          />
          <Button type="submit" variant="contained" color="primary">
            Agregar
          </Button>
        </Box>
      </Box>

      {/* Sección de la tabla */}
      <Typography variant="h5" component="h2" gutterBottom>
        Entradas
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell>Email</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* Mapea las entradas para mostrarlas en la tabla */}
            {entries.map((entry, index) => (
              <TableRow key={index}>
                <TableCell>{entry.name}</TableCell>
                <TableCell>{entry.email}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
