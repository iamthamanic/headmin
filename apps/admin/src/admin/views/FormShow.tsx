import { Show, SimpleShowLayout, TextField, DateField, SelectField, useRecordContext } from 'react-admin';
import { Box, Typography, Paper } from '@mui/material';

function EmbedSnippet() {
  const record = useRecordContext();
  if (!record?.id) return null;
  const formId = record.id;
  const snippet = `<script src="/sdk/headmin-forms.js" data-form-id="${formId}"></script>`;
  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>Einbettung</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        Formular-ID für SDK / Runtime: <code>{formId}</code>
      </Typography>
      <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50', overflow: 'auto' }}>
        <pre style={{ margin: 0, fontSize: '0.8125rem', wordBreak: 'break-all' }}>{snippet}</pre>
      </Paper>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
        Nach dem Veröffentlichen ist das Formular unter dieser ID abrufbar. SDK-Loader und Vorschau-URL können je nach Deployment variieren.
      </Typography>
    </Box>
  );
}

export function FormShow() {
  return (
    <Show title="Formular">
      <SimpleShowLayout>
        <TextField source="id" label="ID" />
        <TextField source="name" label="Name" />
        <TextField source="projectId" label="Projekt-ID" />
        <SelectField source="status" label="Status" choices={[
          { id: 'DRAFT', name: 'Entwurf' },
          { id: 'PUBLISHED', name: 'Veröffentlicht' },
          { id: 'ARCHIVED', name: 'Archiviert' },
        ]} />
        <DateField source="createdAt" label="Erstellt" showTime />
        <DateField source="updatedAt" label="Geändert" showTime />
        <EmbedSnippet />
      </SimpleShowLayout>
    </Show>
  );
}
