import { List, Datagrid, TextField, DateField, SelectField, ShowButton } from 'react-admin';
import { Box, Typography } from '@mui/material';
import { EmptyState } from '../components/EmptyState';
import { ResponsiveList } from '../components/ResponsiveList';

const statusLabels: Record<string, string> = { DRAFT: 'Entwurf', PUBLISHED: 'Veröffentlicht', ROLLED_BACK: 'Zurückgerollt' };

const listEmpty = (
  <EmptyState
    title="Noch keine Tag-Releases"
    description="Releases bündeln Integration-Tags. Tags als Entwurf anlegen, dann hier ein Release erstellen und veröffentlichen – dann sind die Tags auf der Website aktiv."
  />
);

export function TagReleaseList() {
  return (
    <>
      <Box sx={{ mb: 2, px: { xs: 0 }, maxWidth: '100%' }}>
        <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
          Release erstellen → gewünschte Tags zum Release hinzufügen → Release veröffentlichen. Erst danach sind die Tags auf der Website aktiv.
        </Typography>
      </Box>
      <List title="Tag-Releases" sort={{ field: 'createdAt', order: 'DESC' }} empty={listEmpty}>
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
              { id: 'ROLLED_BACK', name: 'Zurückgerollt' },
            ]} />
            <DateField source="createdAt" label="Erstellt" showTime />
            <DateField source="publishedAt" label="Veröffentlicht" showTime emptyText="–" />
            <ShowButton />
          </Datagrid>
        </ResponsiveList>
      </List>
    </>
  );
}
