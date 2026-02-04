import { List, Datagrid, TextField, DateField, SelectField, EditButton, ShowButton } from 'react-admin';
import { Box, Typography } from '@mui/material';
import { EmptyState } from '../components/EmptyState';
import { ResponsiveList } from '../components/ResponsiveList';

const statusLabels: Record<string, string> = { DRAFT: 'Entwurf', PUBLISHED: 'Veröffentlicht', ARCHIVED: 'Archiviert' };

const listEmpty = (
  <EmptyState
    title="Noch keine Integration-Tags"
    description="Tags sind z. B. Analyse- oder A/B-Test-Tools (VWO, PageSense). Als Entwurf anlegen, prüfen, dann unter „Releases“ veröffentlichen."
  />
);

export function IntegrationTagList() {
  return (
    <>
      <Box sx={{ mb: 2, px: { xs: 0 }, maxWidth: '100%' }}>
        <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
          Integration-Tags (z. B. VWO, PageSense) anlegen → optional Targeting setzen → unter „Releases“ ein Release erstellen und veröffentlichen, damit der Tag auf der Website aktiv wird.
        </Typography>
      </Box>
      <List title="Integration-Tags" sort={{ field: 'name', order: 'ASC' }} empty={listEmpty}>
        <ResponsiveList
          primaryText={(r) => (r as any).name ?? '–'}
          secondaryText={(r) => statusLabels[(r as any).status] ?? (r as any).status ?? ''}
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField source="name" label="Name" />
            <TextField source="projectId" label="Projekt-ID" />
            <TextField source="templateId" label="Template-ID" />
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
