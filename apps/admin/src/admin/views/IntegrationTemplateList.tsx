import { List, Datagrid, TextField, DateField, ShowButton } from 'react-admin';
import { Box, Typography } from '@mui/material';
import { EmptyState } from '../components/EmptyState';
import { ResponsiveList } from '../components/ResponsiveList';

const listEmpty = (
  <EmptyState
    title="Keine externen Tools"
    description="Externe Tools (z. B. VWO, Zoho PageSense) hinzufügen. Über „Externes Tool hinzufügen“ startest du den Assistenten. Anschließend unter „Tags“ konkrete Instanzen mit Account-ID und Script-URL anlegen."
  />
);

export function IntegrationTemplateList() {
  return (
    <>
      <Box sx={{ mb: 2, px: { xs: 0 }, maxWidth: '100%' }}>
        <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
          Externe Tools sind vordefinierte Integrationen (z. B. VWO, Zoho PageSense). Über den Assistenten legst du einen Tool-Typ an; unter „Tags“ erstellst du konkrete Tags mit Konfiguration.
        </Typography>
      </Box>
      <List title="Externe Tools" sort={{ field: 'name', order: 'ASC' }} empty={listEmpty}>
        <ResponsiveList
          primaryText={(r) => (r as any).name ?? '–'}
          secondaryText={(r) => (r as any).providerKey ?? ''}
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField source="name" label="Name" />
            <TextField source="providerKey" label="Provider" />
            <TextField source="projectId" label="Projekt-ID" emptyText="–" />
            <DateField source="createdAt" label="Erstellt" showTime />
            <ShowButton />
          </Datagrid>
        </ResponsiveList>
      </List>
    </>
  );
}
