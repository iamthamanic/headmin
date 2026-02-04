/**
 * IssueEdit – Status, Titel, Komponente, Feld, Konfidenz bearbeiten.
 */

import { Edit, SimpleForm, TextInput, SelectInput, NumberInput } from 'react-admin';

export function IssueEdit() {
  return (
    <Edit title="Issue bearbeiten">
      <SimpleForm>
        <TextInput source="title" label="Bug-Beschreibung" fullWidth />
        <SelectInput
          source="status"
          label="Status"
          choices={[
            { id: 'OPEN', name: 'Offen' },
            { id: 'IN_PROGRESS', name: 'Analysiert' },
            { id: 'RESOLVED', name: 'Erledigt' },
          ]}
        />
        <TextInput source="component" label="Komponente" fullWidth />
        <TextInput source="field" label="Feld" fullWidth />
        <NumberInput source="confidence" label="Konfidenz (0–1)" min={0} max={1} step={0.01} />
      </SimpleForm>
    </Edit>
  );
}
