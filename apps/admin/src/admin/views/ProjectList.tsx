import { List, Datagrid, TextField, DateField, EditButton, ShowButton } from 'react-admin';
import { Box, Typography } from '@mui/material';
import { EmptyState } from '../components/EmptyState';
import { ResponsiveList } from '../components/ResponsiveList';

const listEmpty = (
  <EmptyState
    title="Noch keine Projekte"
    description="Projekte fassen Formulare, CMS und Integrationen zusammen. Lege dein erstes Projekt an, um loszulegen."
  />
);

export function ProjectList() {
  return (
    <>
      <Box sx={{ mb: 2, px: { xs: 0 }, maxWidth: '100%' }}>
        <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
          Projekte sind die oberste Ebene: Formulare, CMS-Verbindungen und Integrationen gehören jeweils zu einem Projekt.
        </Typography>
      </Box>
      <List title="Projekte" sort={{ field: 'name', order: 'ASC' }} empty={listEmpty}>
        <ResponsiveList
          primaryText={(r) => (r as any).name ?? '–'}
          secondaryText={(r) => (r as any).slug ?? ''}
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField source="name" label="Name" />
            <TextField source="slug" label="Slug" />
            <DateField source="createdAt" label="Erstellt" showTime />
            <DateField source="updatedAt" label="Geändert" showTime />
            <ShowButton />
            <EditButton />
          </Datagrid>
        </ResponsiveList>
      </List>
    </>
  );
}
