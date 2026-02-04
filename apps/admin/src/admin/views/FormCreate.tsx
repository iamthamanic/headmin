/**
 * FormCreate – Neues Formular mit Form Builder (Name, Projekt, Schema).
 */

import { useState } from 'react';
import { useCreate, useNotify, useRedirect, useGetList } from 'react-admin';
import { Box, Typography, Button, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { FormBuilder, FormSchemaJson } from '../components/FormBuilder';

export function FormCreate() {
  const [name, setName] = useState('');
  const [projectId, setProjectId] = useState('');
  const [schema, setSchema] = useState<FormSchemaJson>({ fields: [] });
  const [create, { isLoading }] = useCreate();
  const notify = useNotify();
  const redirect = useRedirect();
  const { data: projects = [] } = useGetList('projects', { pagination: { page: 1, perPage: 200 }, sort: { field: 'name', order: 'ASC' } });

  const handleSave = () => {
    if (!name.trim() || !projectId) return;
    create(
      'forms',
      { data: { projectId, name: name.trim(), schemaJson: schema } },
      { onSuccess: () => { notify('Formular angelegt', { type: 'success' }); redirect('list', 'forms'); }, onError: (e) => notify((e as Error).message, { type: 'error' }) }
    );
  };

  return (
    <Box sx={{ maxWidth: 900, py: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Formular anlegen</Typography>
      <TextField fullWidth label="Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="z. B. Kontaktformular" sx={{ mb: 2 }} />
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Projekt</InputLabel>
        <Select value={projectId} label="Projekt" onChange={(e) => setProjectId(e.target.value)}>
          <MenuItem value="">– Bitte wählen –</MenuItem>
          {(projects as any[]).map((p) => (
            <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormBuilder value={schema} onChange={setSchema} />
      <Box sx={{ mt: 3, display: 'flex', gap: 1 }}>
        <Button variant="contained" onClick={handleSave} disabled={!name.trim() || !projectId || isLoading}>Anlegen</Button>
        <Button onClick={() => redirect('list', 'forms')}>Abbrechen</Button>
      </Box>
    </Box>
  );
}
