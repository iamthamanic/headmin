import { List, Datagrid, TextField, DateField, SelectField, EditButton, ShowButton } from 'react-admin';
import { Box, Typography } from '@mui/material';
import { EmptyState } from '../components/EmptyState';
import { ResponsiveList } from '../components/ResponsiveList';

const statusLabels: Record<string, string> = { DRAFT: 'Entwurf', PUBLISHED: 'Veröffentlicht', ARCHIVED: 'Archiviert' };

const listEmpty = (
  <EmptyState
    title="Noch keine Formulare"
    description="Formulare (z. B. Kontakt) anlegen, veröffentlichen und per Formular-ID auf der Website einbinden."
  />
);

export function FormList() {
  return (
    <>
      <Box sx={{ mb: 2, px: { xs: 0 }, maxWidth: '100%' }}>
        <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
          Formulare sind erst nach dem Veröffentlichen auf der Website nutzbar. Die Formular-ID wird beim Einbinden benötigt.
        </Typography>
      </Box>
      <List title="Formulare" sort={{ field: 'name', order: 'ASC' }} empty={listEmpty}>
        <ResponsiveList
          primaryText={(r) => (r as any).name ?? '–'}
          secondaryText={(r) => statusLabels[(r as any).status] ?? (r as any).status ?? ''}
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField source="name" label="Name" />
            <TextField source="projectId" label="Projekt-ID" />
            <SelectField source="status" label="Status" choices={[
              { id: 'DRAFT', name: 'Entwurf' },
              { id: 'PUBLISHED', name: 'Veröffentlicht' },
              { id: 'ARCHIVED', name: 'Archiviert' },
            ]} />
            <DateField source="createdAt" label="Erstellt" showTime />
            <ShowButton />
            <EditButton />
          </Datagrid>
        </ResponsiveList>
      </List>
    </>
  );
}
