export const ROLE_PERMISSIONS: Record<string, string[]> = {
  admin: ['*'],
  publisher: [
    'project.read',
    'site.read',
    'environment.read',
    'cms.read',
    'forms.read',
    'integrations.read',
    'issues.read',
    'automations.read',
    'cms.publish',
    'forms.publish',
    'integrations.publish'
  ],
  editor: [
    'project.read',
    'site.read',
    'environment.read',
    'cms.read',
    'cms.write',
    'forms.read',
    'forms.write',
    'integrations.read',
    'integrations.write',
    'issues.read',
    'issues.write',
    'automations.read'
  ],
  viewer: [
    'project.read',
    'site.read',
    'environment.read',
    'cms.read',
    'forms.read',
    'integrations.read',
    'issues.read',
    'automations.read'
  ]
};

export function can(roleKeys: string[] | undefined, permission: string): boolean {
  if (!roleKeys || roleKeys.length == 0) {
    return false;
  }

  if (roleKeys.includes('admin')) {
    return true;
  }

  for (const key of roleKeys) {
    const perms = ROLE_PERMISSIONS[key] || [];
    if (perms.includes('*') || perms.includes(permission)) {
      return true;
    }
  }

  return false;
}
