/**
 * FormBuilder – Schema-basierter Formular-Editor mit Live-Vorschau.
 * Speichert schemaJson als { fields: [{ type, key, label, required, placeholder }] }.
 */

import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Paper,
  Switch,
  FormControlLabel,
  Divider
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

const FIELD_TYPES = [
  { id: 'text', label: 'Text' },
  { id: 'email', label: 'E-Mail' },
  { id: 'textarea', label: 'Mehrzeilig' },
  { id: 'number', label: 'Zahl' },
  { id: 'checkbox', label: 'Checkbox' },
  { id: 'select', label: 'Auswahl' },
  { id: 'date', label: 'Datum' }
];

export interface FormFieldSchema {
  type: string;
  key: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

export interface FormSchemaJson {
  fields?: FormFieldSchema[];
}

const defaultSchema: FormSchemaJson = { fields: [] };

export function FormBuilder({
  value,
  onChange,
  readOnly
}: {
  value: FormSchemaJson | null | undefined;
  onChange: (schema: FormSchemaJson) => void;
  readOnly?: boolean;
}) {
  const [schema, setSchema] = useState<FormSchemaJson>(() => value && typeof value === 'object' ? { ...defaultSchema, ...value } : defaultSchema);
  const fields = Array.isArray(schema.fields) ? schema.fields : [];

  useEffect(() => {
    if (value && typeof value === 'object' && JSON.stringify(value) !== JSON.stringify(schema)) {
      setSchema({ ...defaultSchema, ...value });
    }
  }, [value]);

  const updateSchema = (next: FormSchemaJson) => {
    setSchema(next);
    onChange(next);
  };

  const addField = () => {
    const next = { ...schema, fields: [...fields, { type: 'text', key: `field_${fields.length + 1}`, label: 'Neues Feld', required: false }] };
    updateSchema(next);
  };

  const updateField = (index: number, patch: Partial<FormFieldSchema>) => {
    const nextFields = [...fields];
    nextFields[index] = { ...nextFields[index], ...patch };
    updateSchema({ ...schema, fields: nextFields });
  };

  const removeField = (index: number) => {
    const nextFields = fields.filter((_, i) => i !== index);
    updateSchema({ ...schema, fields: nextFields });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, flexWrap: 'wrap' }}>
      <Paper variant="outlined" sx={{ flex: '1 1 400px', p: 2, minWidth: 0 }}>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>Felder</Typography>
        {fields.map((field, index) => (
          <Box key={index} sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 1, mb: 2, pb: 2, borderBottom: 1, borderColor: 'divider' }}>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Typ</InputLabel>
              <Select
                value={field.type}
                label="Typ"
                onChange={(e) => updateField(index, { type: e.target.value })}
                disabled={readOnly}
              >
                {FIELD_TYPES.map((t) => (
                  <MenuItem key={t.id} value={t.id}>{t.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField size="small" label="Key" value={field.key} onChange={(e) => updateField(index, { key: e.target.value })} placeholder="z. B. email" disabled={readOnly} sx={{ minWidth: 120 }} />
            <TextField size="small" label="Label" value={field.label} onChange={(e) => updateField(index, { label: e.target.value })} disabled={readOnly} sx={{ flex: 1, minWidth: 140 }} />
            <TextField size="small" label="Platzhalter" value={field.placeholder || ''} onChange={(e) => updateField(index, { placeholder: e.target.value })} disabled={readOnly} sx={{ minWidth: 120 }} />
            <FormControlLabel control={<Switch checked={!!field.required} onChange={(e) => updateField(index, { required: e.target.checked })} disabled={readOnly} />} label="Pflicht" />
            {!readOnly && (
              <IconButton size="small" onClick={() => removeField(index)} aria-label="Feld entfernen"><DeleteIcon /></IconButton>
            )}
          </Box>
        ))}
        {!readOnly && (
          <Button startIcon={<AddIcon />} onClick={addField} size="small">Feld hinzufügen</Button>
        )}
      </Paper>
      <Paper variant="outlined" sx={{ flex: '1 1 320px', p: 2, minWidth: 0, bgcolor: 'grey.50' }}>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>Vorschau</Typography>
        <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {fields.length === 0 ? (
            <Typography variant="body2" color="text.secondary">Keine Felder. Füge Felder hinzu.</Typography>
          ) : (
            fields.map((f, i) => (
              <Box key={i}>
                <Typography variant="caption" sx={{ display: 'block', mb: 0.5 }}>{f.label}{f.required ? ' *' : ''}</Typography>
                {f.type === 'textarea' && <TextField fullWidth multiline rows={2} placeholder={f.placeholder} size="small" disabled />}
                {f.type === 'checkbox' && <Switch disabled />}
                {f.type !== 'textarea' && f.type !== 'checkbox' && (
                  <TextField fullWidth type={f.type === 'number' ? 'number' : f.type === 'email' ? 'email' : 'text'} placeholder={f.placeholder} size="small" disabled />
                )}
              </Box>
            ))
          )}
        </Box>
      </Paper>
    </Box>
  );
}
