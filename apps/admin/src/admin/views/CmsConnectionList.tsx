import { List, Datagrid, TextField, DateField, SelectField, ShowButton } from 'react-admin';
import { Box, Typography } from '@mui/material';
import { EmptyState } from '../components/EmptyState';
import { ResponsiveList } from '../components/ResponsiveList';

const statusLabels: Record<string, string> = { ACTIVE: 'Aktiv', DISABLED: 'Deaktiviert' };

const listEmpty = (
  <EmptyState
    title="Noch keine CMS-Verbindungen"
    description="Zuerst Verbindung zum CMS (z. B. Storyblok) anlegen und testen. Danach unter CMS-Mappings ein Mapping erstellen und pro Umgebung aktivieren."
  />
);

export function CmsConnectionList() {
  return (
    <>
      <Box sx={{ mb: 2, px: { xs: 0 }, maxWidth: '100%' }}>
        <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
          Verbindung zum CMS einrichten → Verbindung testen → unter „CMS-Mappings“ Mapping anlegen und veröffentlichen → pro Umgebung (z. B. Live) aktivieren.
        </Typography>
      </Box>
      <List title="CMS-Verbindungen" sort={{ field: 'name', order: 'ASC' }} empty={listEmpty}>
        <ResponsiveList
          primaryText={(r) => (r as any).name ?? '–'}
          secondaryText={(r) => statusLabels[(r as any).status] ?? (r as any).status ?? ''}
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField source="name" label="Name" />
            <TextField source="projectId" label="Projekt-ID" />
            <SelectField source="provider" label="Provider" choices={[
              { id: 'STORYBLOK', name: 'Storyblok' },
              { id: 'PAYLOAD', name: 'Payload CMS' },
              { id: 'STRAPI', name: 'Strapi' },
            ]} />
            <SelectField source="status" label="Status" choices={[
              { id: 'ACTIVE', name: 'Aktiv' },
              { id: 'DISABLED', name: 'Deaktiviert' },
            ]} />
            <DateField source="createdAt" label="Erstellt" showTime />
            <ShowButton />
          </Datagrid>
        </ResponsiveList>
      </List>
    </>
  );
}
