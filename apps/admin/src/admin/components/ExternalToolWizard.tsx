/**
 * ExternalToolWizard – Externes Tool hinzufügen: Typ wählen, Name & Konfiguration, Speichern.
 * Erstellt ein IntegrationTemplate (Name, providerKey, configSchemaJson).
 */

import { useState } from 'react';
import { useCreate, useNotify, useRedirect } from 'react-admin';
import {
  Box,
  Typography,
  Button,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import ExtensionIcon from '@mui/icons-material/Extension';
import PsychologyIcon from '@mui/icons-material/Psychology';
import CodeIcon from '@mui/icons-material/Code';
import { useGetList } from 'react-admin';

const TOOL_TYPES = [
  { id: 'VWO', label: 'VWO', description: 'A/B-Tests, Personalisierung, Heatmaps', icon: <PsychologyIcon /> },
  { id: 'PAGESENSE', label: 'Zoho PageSense', description: 'A/B-Tests, Konversionstracking', icon: <ExtensionIcon /> },
  { id: 'CUSTOM', label: 'Benutzerdefiniert', description: 'Eigenes Script oder Tool', icon: <CodeIcon /> }
];

const DEFAULT_CONFIG_SCHEMA: Record<string, unknown> = {
  VWO: { accountId: { type: 'string', description: 'Account-ID' }, scriptUrl: { type: 'string', description: 'Script-URL' } },
  PAGESENSE: { accountId: { type: 'string', description: 'Account-ID' }, scriptUrl: { type: 'string', description: 'Snippet-URL' } },
  CUSTOM: { scriptUrl: { type: 'string', description: 'Script-URL' }, options: { type: 'object', description: 'Optionale Konfiguration' } }
};

export function ExternalToolWizard() {
  const [activeStep, setActiveStep] = useState(0);
  const [toolType, setToolType] = useState<string>('');
  const [name, setName] = useState('');
  const [projectId, setProjectId] = useState('');
  const [create, { isLoading }] = useCreate();
  const notify = useNotify();
  const redirect = useRedirect();
  const { data: projects = [] } = useGetList('projects', { pagination: { page: 1, perPage: 200 }, sort: { field: 'name', order: 'ASC' } });

  const handleNext = () => {
    if (activeStep === 0 && !toolType) return;
    if (activeStep === 1 && !name.trim()) return;
    if (activeStep < 2) setActiveStep((s) => s + 1);
    else handleSave();
  };

  const handleSave = () => {
    const configSchemaJson = DEFAULT_CONFIG_SCHEMA[toolType as keyof typeof DEFAULT_CONFIG_SCHEMA] ?? DEFAULT_CONFIG_SCHEMA.CUSTOM;
    create(
      'integrationTemplates',
      { data: { name: name.trim(), providerKey: toolType, configSchemaJson, ...(projectId && { projectId }) } },
      { onSuccess: () => { notify('Externes Tool angelegt', { type: 'success' }); redirect('list', 'integrationTemplates'); } }
    );
  };

  const steps = ['Tool-Typ wählen', 'Name & Projekt', 'Zusammenfassung'];
  const canNext = (activeStep === 0 && toolType) || (activeStep === 1 && name.trim()) || activeStep === 2;

  return (
    <Box sx={{ maxWidth: 640, mx: 'auto', py: 2 }}>
      <Typography variant="h5" fontWeight={600} sx={{ mb: 2 }}>Externes Tool hinzufügen</Typography>
      <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
        {steps.map((label) => (
          <Step key={label}><StepLabel>{label}</StepLabel></Step>
        ))}
      </Stepper>

      {activeStep === 0 && (
        <Card variant="outlined" sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>Wähle den Typ des externen Tools</Typography>
            <RadioGroup value={toolType} onChange={(e) => setToolType(e.target.value)}>
              {TOOL_TYPES.map((t) => (
                <FormControlLabel
                  key={t.id}
                  value={t.id}
                  control={<Radio />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {t.icon}
                      <Box>
                        <Typography fontWeight={600}>{t.label}</Typography>
                        <Typography variant="body2" color="text.secondary">{t.description}</Typography>
                      </Box>
                    </Box>
                  }
                />
              ))}
            </RadioGroup>
          </CardContent>
        </Card>
      )}

      {activeStep === 1 && (
        <Card variant="outlined" sx={{ mb: 2 }}>
          <CardContent>
            <TextField fullWidth label="Name des Tools" value={name} onChange={(e) => setName(e.target.value)} placeholder="z. B. VWO Production" sx={{ mb: 2 }} />
            <FormControl fullWidth>
              <InputLabel>Projekt (optional)</InputLabel>
              <Select value={projectId} label="Projekt (optional)" onChange={(e) => setProjectId(e.target.value)}>
                <MenuItem value="">– Keins –</MenuItem>
                {(projects as any[]).map((p) => (
                  <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </CardContent>
        </Card>
      )}

      {activeStep === 2 && (
        <Card variant="outlined" sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary">Zusammenfassung</Typography>
            <Typography sx={{ mt: 1 }}><strong>Typ:</strong> {TOOL_TYPES.find((t) => t.id === toolType)?.label ?? toolType}</Typography>
            <Typography><strong>Name:</strong> {name}</Typography>
            {projectId && <Typography><strong>Projekt:</strong> {(projects as any[]).find((p: any) => p.id === projectId)?.name ?? projectId}</Typography>}
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Nach dem Anlegen kannst du unter „Tags“ einen konkreten Tag mit Account-ID und Script-URL anlegen.
            </Typography>
          </CardContent>
        </Card>
      )}

      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
        {activeStep > 0 && (
          <Button onClick={() => setActiveStep((s) => s - 1)} disabled={isLoading}>Zurück</Button>
        )}
        <Button variant="contained" onClick={handleNext} disabled={!canNext || isLoading}>
          {activeStep === 2 ? 'Anlegen' : 'Weiter'}
        </Button>
      </Box>
    </Box>
  );
}
