/**
 * Headmin Dashboard – Startseite nach Login.
 * Orientiert an den User Journeys: "Was möchtest du tun?" mit klaren Einstiegen.
 */

import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import DescriptionIcon from '@mui/icons-material/Description';
import StorageIcon from '@mui/icons-material/Storage';
import LabelIcon from '@mui/icons-material/Label';
import BugReportIcon from '@mui/icons-material/BugReport';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { Link } from 'react-admin';

const journeys = [
  {
    to: '/projects',
    label: 'Projekt anlegen',
    hint: 'Projekte fassen Formulare, CMS und Integrationen zusammen. Starte hier, wenn du neu einsteigst.',
    icon: <FolderIcon />,
    color: '#0f766e',
  },
  {
    to: '/forms',
    label: 'Formular erstellen',
    hint: 'Kontakt-, Anfrage- oder andere Formulare anlegen, veröffentlichen und per Formular-ID auf der Website einbinden.',
    icon: <DescriptionIcon />,
    color: '#0369a1',
  },
  {
    to: '/cmsConnections',
    label: 'CMS verbinden',
    hint: 'Verbindung zum CMS (z. B. Storyblok) einrichten, Mapping anlegen und pro Umgebung aktivieren.',
    icon: <StorageIcon />,
    color: '#7c3aed',
  },
  {
    to: '/integrationTags',
    label: 'Integration / Tag ausrollen',
    hint: 'Analyse- oder A/B-Test-Tools (z. B. VWO) einrichten, als Entwurf anlegen und per Release veröffentlichen.',
    icon: <LabelIcon />,
    color: '#b45309',
  },
  {
    to: '/issues',
    label: 'Issues prüfen',
    hint: 'Gemeldete oder aus dem CMS kommende Issues ansehen, Status setzen und bearbeiten.',
    icon: <BugReportIcon />,
    color: '#dc2626',
  },
  {
    to: '/automations',
    label: 'Automatisierung einrichten',
    hint: 'Bei Ereignissen (z. B. Release veröffentlicht) automatisch eine Aktion auslösen (z. B. Webhook).',
    icon: <AutoAwesomeIcon />,
    color: '#059669',
  },
];

export function Dashboard() {
  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, maxWidth: '100%', overflowX: 'hidden' }}>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 1, color: 'text.primary', wordBreak: 'break-word' }}>
        Was möchtest du tun?
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 560, wordBreak: 'break-word' }}>
        Wähle einen Einstieg – jede Karte führt dich zum passenden Bereich und erklärt den nächsten Schritt.
      </Typography>
      <Grid container spacing={2}>
        {journeys.map(({ to, label, hint, icon, color }) => (
          <Grid item xs={12} sm={6} md={4} key={to}>
            <Link to={to} underline="none" style={{ display: 'block', minHeight: 44 }}>
              <Card
                sx={{
                  height: '100%',
                  minHeight: 140,
                  cursor: 'pointer',
                  transition: 'box-shadow 0.2s, transform 0.2s',
                  '&:hover': {
                    boxShadow: 3,
                    transform: 'translateY(-2px)',
                  },
                  '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main' },
                }}
              >
                <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2,
                      bgcolor: `${color}18`,
                      color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 1.5,
                    }}
                  >
                    {icon}
                  </Box>
                  <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 0.5, wordBreak: 'break-word' }}>
                    {label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.4, wordBreak: 'break-word' }}>
                    {hint}
                  </Typography>
                </CardContent>
              </Card>
            </Link>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
