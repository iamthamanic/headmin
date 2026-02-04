import { Show, SimpleShowLayout, TextField, DateField, SelectField, NumberField } from 'react-admin';

export function CmsMappingShow() {
  return (
    <Show title="CMS-Mapping">
      <SimpleShowLayout>
        <TextField source="id" label="ID" />
        <TextField source="connectionId" label="Verbindung-ID" />
        <NumberField source="version" label="Version" />
        <SelectField source="status" label="Status" choices={[
          { id: 'DRAFT', name: 'Entwurf' },
          { id: 'PUBLISHED', name: 'Veröffentlicht' },
        ]} />
        <DateField source="createdAt" label="Erstellt" showTime />
        <DateField source="publishedAt" label="Veröffentlicht" showTime emptyText="–" />
      </SimpleShowLayout>
    </Show>
  );
}
