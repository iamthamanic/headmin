/**
 * FormEdit – Formular bearbeiten mit Form Builder (Name, Schema, Veröffentlichen).
 */

import { useState, useEffect } from 'react';
import { useNotify, useRedirect, useGetOne, useUpdate, useEditContext } from 'react-admin';
import { Box, Typography, Button, TextField, CircularProgress } from '@mui/material';
import { FormBuilder, FormSchemaJson } from '../components/FormBuilder';

export function FormEdit() {
  const editContext = useEditContext();
  const id = editContext?.record?.id ?? (editContext as { id?: string })?.id;
  const [name, setName] = useState('');
  const [schema, setSchema] = useState<FormSchemaJson>({ fields: [] });
  const [update, { isLoading }] = useUpdate();
  const notify = useNotify();
  const redirect = useRedirect();
  const { data: form, isLoading: loadingForm } = useGetOne('forms', { id: id || '' });
  const [publishLoading, setPublishLoading] = useState(false);

  useEffect(() => {
    if (form) {
      setName((form as any).name || '');
      const v = (form as any).schemaJson;
      if (v && typeof v === 'object') setSchema(v);
    }
  }, [form]);

  const handleSave = () => {
    if (!id) return;
    update(
      'forms',
      { id, data: { name: name.trim(), schemaJson: schema }, previousData: form },
      { onSuccess: () => notify('Formular gespeichert', { type: 'success' }), onError: (e) => notify((e as Error).message, { type: 'error' }) }
    );
  };

  const handlePublish = async () => {
    if (!id) return;
    setPublishLoading(true);
    try {
      const token = typeof window !== 'undefined' ? window.localStorage.getItem('headmin_token') : null;
      const res = await fetch(`/api/forms/${id}/publish`, { method: 'POST', headers: token ? { Authorization: `Bearer ${token}` } : {} });
      if (!res.ok) {
        const j = await res.json();
        throw new Error(j?.error || res.statusText);
      }
      notify('Formular veröffentlicht', { type: 'success' });
    } catch (e) {
      notify((e as Error).message, { type: 'error' });
    } finally {
      setPublishLoading(false);
    }
  };

  if (loadingForm || !form) {
    return <Box sx={{ p: 2 }}><CircularProgress /></Box>;
  }

  return (
    <Box sx={{ maxWidth: 900, py: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Formular bearbeiten</Typography>
      <TextField fullWidth label="Name" value={name} onChange={(e) => setName(e.target.value)} sx={{ mb: 2 }} />
      <FormBuilder value={schema} onChange={setSchema} />
      <Box sx={{ mt: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Button variant="contained" onClick={handleSave} disabled={isLoading}>Speichern</Button>
        <Button variant="outlined" onClick={handlePublish} disabled={publishLoading}>{publishLoading ? '…' : 'Veröffentlichen'}</Button>
        <Button onClick={() => redirect('list', 'forms')}>Abbrechen</Button>
      </Box>
    </Box>
  );
}
