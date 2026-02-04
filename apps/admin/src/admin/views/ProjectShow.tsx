import { Show, SimpleShowLayout, TextField, DateField } from 'react-admin';

export function ProjectShow() {
  return (
    <Show title="Projekt">
      <SimpleShowLayout>
        <TextField source="id" label="ID" />
        <TextField source="name" label="Name" />
        <TextField source="slug" label="Slug" />
        <DateField source="createdAt" label="Erstellt" showTime />
        <DateField source="updatedAt" label="Geändert" showTime />
      </SimpleShowLayout>
    </Show>
  );
}
