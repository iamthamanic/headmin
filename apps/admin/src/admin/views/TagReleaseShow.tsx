import { Show, SimpleShowLayout, TextField, DateField, SelectField } from 'react-admin';

export function TagReleaseShow() {
  return (
    <Show title="Tag-Release">
      <SimpleShowLayout>
        <TextField source="id" label="ID" />
        <TextField source="name" label="Name" />
        <TextField source="projectId" label="Projekt-ID" />
        <SelectField source="status" label="Status" choices={[
          { id: 'DRAFT', name: 'Entwurf' },
          { id: 'PUBLISHED', name: 'Veröffentlicht' },
          { id: 'ROLLED_BACK', name: 'Zurückgerollt' },
        ]} />
        <DateField source="createdAt" label="Erstellt" showTime />
        <DateField source="publishedAt" label="Veröffentlicht" showTime emptyText="–" />
      </SimpleShowLayout>
    </Show>
  );
}
