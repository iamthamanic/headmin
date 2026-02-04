import { List, Datagrid, TextField, DateField, SelectField, ShowButton } from 'react-admin';
import { Box, Typography } from '@mui/material';
import { EmptyState } from '../components/EmptyState';
import { ResponsiveList } from '../components/ResponsiveList';

const statusLabels: Record<string, string> = { DISABLED: 'Deaktiviert', ENABLED: 'Aktiv' };

const listEmpty = (
  <EmptyState
    title="Noch keine Automatisierungen"
    description="Bei Ereignissen (z. B. Release veröffentlicht) automatisch eine Aktion auslösen – z. B. Webhook für Cache-Reload. Erst testen, dann aktivieren."
  />
);

export function AutomationList() {
  return (
    <>
      <Box sx={{ mb: 2, px: { xs: 0 }, maxWidth: '100%' }}>
        <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
          Automatisierungen reagieren auf Ereignisse (z. B. tag.release.published) und führen eine Aktion aus (z. B. Webhook-URL aufrufen). Zuerst Testlauf, dann aktivieren.
        </Typography>
      </Box>
      <List title="Automations" sort={{ field: 'name', order: 'ASC' }} empty={listEmpty}>
        <ResponsiveList
          primaryText={(r) => (r as any).name ?? '–'}
          secondaryText={(r) => statusLabels[(r as any).status] ?? (r as any).status ?? ''}
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField source="name" label="Name" />
            <TextField source="projectId" label="Projekt-ID" />
            <TextField source="triggerEvent" label="Trigger" />
            <TextField source="actionType" label="Aktion" />
            <SelectField source="status" label="Status" choices={[
              { id: 'DISABLED', name: 'Deaktiviert' },
              { id: 'ENABLED', name: 'Aktiv' },
            ]} />
            <DateField source="createdAt" label="Erstellt" showTime />
            <ShowButton />
          </Datagrid>
        </ResponsiveList>
      </List>
    </>
  );
}
