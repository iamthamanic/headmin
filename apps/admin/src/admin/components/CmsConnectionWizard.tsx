/**
 * CmsConnectionWizard – CMS-Verbindung anlegen: Provider, Credentials, Test, optional Introspect.
 */

import { useState } from 'react';
import { useCreate, useNotify, useRedirect, useGetList } from 'react-admin';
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
  MenuItem,
  Alert,
  CircularProgress
} from '@mui/material';
import StorageIcon from '@mui/icons-material/Storage';
import CodeIcon from '@mui/icons-material/Code';
import ApiIcon from '@mui/icons-material/Api';

const PROVIDERS = [
  { id: 'STORYBLOK', label: 'Storyblok', description: 'Headless CMS mit Visual Editor', icon: <StorageIcon /> },
  { id: 'PAYLOAD', label: 'Payload CMS', description: 'TypeScript-first Headless CMS', icon: <ApiIcon /> },
  { id: 'STRAPI', label: 'Strapi', description: 'Open-Source Headless CMS', icon: <CodeIcon /> }
];

export function CmsConnectionWizard() {
  const [activeStep, setActiveStep] = useState(0);
  const [provider, setProvider] = useState<string>('');
  const [name, setName] = useState('');
  const [projectId, setProjectId] = useState('');
  const [credentials, setCredentials] = useState<Record<string, string>>({});
  const [testResult, setTestResult] = useState<{ ok: boolean; details?: string } | null>(null);
  const [create, { isLoading }] = useCreate();
  const notify = useNotify();
  const redirect = useRedirect();
  const { data: projects = [] } = useGetList('projects', { pagination: { page: 1, perPage: 200 }, sort: { field: 'name', order: 'ASC' } });

  const credentialFields = () => {
    if (provider === 'STORYBLOK') return [{ key: 'token', label: 'Access Token', placeholder: 'Storyblok Token' }, { key: 'spaceId', label: 'Space-ID (optional)', placeholder: '' }];
    if (provider === 'PAYLOAD') return [{ key: 'baseUrl', label: 'Base-URL', placeholder: 'https://api.example.com' }, { key: 'apiKey', label: 'API Key', placeholder: '' }];
    if (provider === 'STRAPI') return [{ key: 'baseUrl', label: 'Base-URL', placeholder: 'https://api.example.com' }, { key: 'apiToken', label: 'API Token', placeholder: '' }];
    return [];
  };

  const handleNext = async () => {
    if (activeStep === 0 && !provider) return;
    if (activeStep === 1) {
      const creds: Record<string, string> = {};
      credentialFields().forEach((f) => { const v = credentials[f.key]; if (v) creds[f.key] = v; });
      if (!name.trim()) return;
      if (!projectId) return;
      setTestResult(null);
      create(
        'cmsConnections',
        { data: { projectId, provider, name: name.trim(), credentials: creds } },
        {
          onSuccess: async (res: any) => {
            const id = res?.data?.id;
            if (id) {
              try {
                const token = typeof window !== 'undefined' ? window.localStorage.getItem('headmin_token') : null;
                const r = await fetch(`/api/cms/connections/${id}/test`, {
                  method: 'POST',
                  headers: token ? { Authorization: `Bearer ${token}` } : {}
                });
                const test = await r.json();
                setTestResult(test?.ok ? { ok: true } : { ok: false, details: test?.details || 'Unbekannter Fehler' });
              } catch (e) {
                setTestResult({ ok: false, details: (e as Error).message });
              }
            }
            setActiveStep(2);
          },
          onError: (e) => {
            setTestResult({ ok: false, details: (e as Error).message });
            setActiveStep(2);
          }
        }
      );
      return;
    }
    if (activeStep === 2) {
      notify('CMS-Verbindung angelegt', { type: 'success' });
      redirect('list', 'cmsConnections');
      return;
    }
    setActiveStep((s) => s + 1);
  };

  const steps = ['Provider wählen', 'Verbindung & Zugangsdaten', 'Test & Fertig'];
  const canNext = (activeStep === 0 && provider) || activeStep === 1 || activeStep === 2;

  return (
    <Box sx={{ maxWidth: 640, mx: 'auto', py: 2 }}>
      <Typography variant="h5" fontWeight={600} sx={{ mb: 2 }}>CMS-Verbindung anlegen</Typography>
      <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
        {steps.map((label) => (
          <Step key={label}><StepLabel>{label}</StepLabel></Step>
        ))}
      </Stepper>

      {activeStep === 0 && (
        <Card variant="outlined" sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>Wähle dein Headless CMS</Typography>
            <RadioGroup value={provider} onChange={(e) => setProvider(e.target.value)}>
              {PROVIDERS.map((p) => (
                <FormControlLabel
                  key={p.id}
                  value={p.id}
                  control={<Radio />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {p.icon}
                      <Box>
                        <Typography fontWeight={600}>{p.label}</Typography>
                        <Typography variant="body2" color="text.secondary">{p.description}</Typography>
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
            <TextField fullWidth label="Name der Verbindung" value={name} onChange={(e) => setName(e.target.value)} placeholder="z. B. Storyblok Production" sx={{ mb: 2 }} />
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Projekt *</InputLabel>
              <Select value={projectId} label="Projekt *" onChange={(e) => setProjectId(e.target.value)} required>
                <MenuItem value="">– Bitte wählen –</MenuItem>
                {(projects as any[]).map((p) => (
                  <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            {credentialFields().map((f) => (
              <TextField
                key={f.key}
                fullWidth
                label={f.label}
                type={f.key.toLowerCase().includes('token') || f.key.toLowerCase().includes('key') ? 'password' : 'text'}
                value={credentials[f.key] || ''}
                onChange={(e) => setCredentials((c) => ({ ...c, [f.key]: e.target.value }))}
                placeholder={f.placeholder}
                sx={{ mb: 2 }}
              />
            ))}
          </CardContent>
        </Card>
      )}

      {activeStep === 2 && (
        <Card variant="outlined" sx={{ mb: 2 }}>
          <CardContent>
            {testResult === null && isLoading && <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><CircularProgress size={20} /> Verbindung wird angelegt und getestet…</Box>}
            {testResult?.ok && <Alert severity="success">Verbindung OK. Du kannst jetzt unter „CMS-Mappings“ ein Mapping anlegen.</Alert>}
            {testResult && !testResult.ok && <Alert severity="warning">Test fehlgeschlagen: {testResult.details}</Alert>}
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Unter „CMS-Mappings“ kannst du ein Mapping mit Issue-Ingestion definieren und veröffentlichen.
            </Typography>
          </CardContent>
        </Card>
      )}

      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
        {activeStep > 0 && activeStep < 2 && (
          <Button onClick={() => setActiveStep((s) => s - 1)} disabled={isLoading}>Zurück</Button>
        )}
        <Button variant="contained" onClick={handleNext} disabled={!canNext || (activeStep === 1 && (!name.trim() || !projectId)) || (activeStep === 2 && isLoading)}>
          {activeStep === 1 ? 'Anlegen & testen' : activeStep === 2 ? 'Fertig' : 'Weiter'}
        </Button>
      </Box>
    </Box>
  );
}
