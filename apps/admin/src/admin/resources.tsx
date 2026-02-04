/**
 * Headmin Resources – alle Ressourcen mit expliziten List/Show/Edit-Views.
 * Keine Guessers mehr, damit in allen Tabs sichtbar Inhalt angezeigt wird.
 */

import { Resource } from 'react-admin';
import { ProjectList } from './views/ProjectList';
import { ProjectShow } from './views/ProjectShow';
import { FormList } from './views/FormList';
import { FormShow } from './views/FormShow';
import { FormCreate } from './views/FormCreate';
import { FormEdit } from './views/FormEdit';
import { IssueList } from './views/IssueList';
import { IssueShow } from './views/IssueShow';
import { IssueEdit } from './views/IssueEdit';
import { AutomationList } from './views/AutomationList';
import { AutomationShow } from './views/AutomationShow';
import { CmsConnectionList } from './views/CmsConnectionList';
import { CmsConnectionShow } from './views/CmsConnectionShow';
import { CmsMappingList } from './views/CmsMappingList';
import { CmsMappingShow } from './views/CmsMappingShow';
import { CmsMappingCreate } from './views/CmsMappingCreate';
import { IntegrationTemplateList } from './views/IntegrationTemplateList';
import { IntegrationTemplateShow } from './views/IntegrationTemplateShow';
import { IntegrationTagList } from './views/IntegrationTagList';
import { IntegrationTagShow } from './views/IntegrationTagShow';
import { TagReleaseList } from './views/TagReleaseList';
import { TagReleaseShow } from './views/TagReleaseShow';
import { ExternalToolWizard } from './components/ExternalToolWizard';
import { CmsConnectionWizard } from './components/CmsConnectionWizard';
import { Create, Edit, SimpleForm, TextInput } from 'react-admin';

const DefaultCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" label="Name" fullWidth />
    </SimpleForm>
  </Create>
);

const ProjectCreate = () => (
  <Create title="Neues Projekt">
    <SimpleForm>
      <TextInput source="name" label="Name" fullWidth helperText="z. B. Meine Website" />
      <TextInput source="slug" label="Slug" fullWidth helperText="z. B. meine-website (klein, ohne Leerzeichen, für URLs)" />
    </SimpleForm>
  </Create>
);

const DefaultEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="name" label="Name" fullWidth />
    </SimpleForm>
  </Edit>
);

const ProjectEdit = () => (
  <Edit title="Projekt bearbeiten">
    <SimpleForm>
      <TextInput source="name" label="Name" fullWidth />
      <TextInput source="slug" label="Slug" fullWidth />
    </SimpleForm>
  </Edit>
);

export const resources = [
  <Resource name="projects" list={ProjectList} show={ProjectShow} edit={ProjectEdit} create={ProjectCreate} key="projects" options={{ label: 'Projekte' }} />,
  <Resource name="forms" list={FormList} show={FormShow} edit={FormEdit} create={FormCreate} key="forms" options={{ label: 'Formulare' }} />,
  <Resource name="issues" list={IssueList} show={IssueShow} edit={IssueEdit} create={DefaultCreate} key="issues" options={{ label: 'Issues' }} />,
  <Resource name="automations" list={AutomationList} show={AutomationShow} create={DefaultCreate} key="automations" options={{ label: 'Automations' }} />,
  <Resource name="cmsConnections" list={CmsConnectionList} show={CmsConnectionShow} create={CmsConnectionWizard} key="cmsConnections" options={{ label: 'CMS-Verbindungen' }} />,
  <Resource name="cmsMappings" list={CmsMappingList} show={CmsMappingShow} create={CmsMappingCreate} key="cmsMappings" options={{ label: 'CMS-Mappings' }} />,
  <Resource name="integrationTemplates" list={IntegrationTemplateList} show={IntegrationTemplateShow} create={ExternalToolWizard} key="integrationTemplates" options={{ label: 'Externe Tools' }} />,
  <Resource name="integrationTags" list={IntegrationTagList} show={IntegrationTagShow} edit={DefaultEdit} create={DefaultCreate} key="integrationTags" options={{ label: 'Integration-Tags' }} />,
  <Resource name="tagReleases" list={TagReleaseList} show={TagReleaseShow} create={DefaultCreate} key="tagReleases" options={{ label: 'Tag-Releases' }} />,
];
