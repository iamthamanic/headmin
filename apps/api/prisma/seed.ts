import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const PERMISSIONS = [
  'project.read',
  'project.write',
  'site.read',
  'site.write',
  'environment.read',
  'environment.write',
  'cms.read',
  'cms.write',
  'cms.publish',
  'forms.read',
  'forms.write',
  'forms.publish',
  'integrations.read',
  'integrations.write',
  'integrations.publish',
  'issues.read',
  'issues.write',
  'automations.read',
  'automations.write',
  'automations.publish',
  'secrets.write'
];

const ROLE_CONFIG = {
  admin: PERMISSIONS,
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
} as const;

async function ensurePermissions() {
  for (const key of PERMISSIONS) {
    await prisma.permission.upsert({
      where: { key },
      update: {},
      create: { key }
    });
  }
}

async function ensureRoles() {
  for (const [key, permissions] of Object.entries(ROLE_CONFIG)) {
    const role = await prisma.role.upsert({
      where: { key },
      update: { name: key },
      create: { key, name: key }
    });

    await prisma.rolePermission.deleteMany({ where: { roleId: role.id } });

    const permissionIds = await prisma.permission.findMany({
      where: { key: { in: permissions } }
    });

    if (permissionIds.length > 0) {
      await prisma.rolePermission.createMany({
        data: permissionIds.map((perm) => ({
          roleId: role.id,
          permissionId: perm.id
        }))
      });
    }
  }
}

async function ensureAdminUser() {
  const email = process.env.ADMIN_EMAIL || 'admin@headmin.local';
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const passwordHash = await bcrypt.hash(password, 10);

  const admin = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      passwordHash,
      name: 'Admin'
    }
  });

  const adminRole = await prisma.role.findUnique({ where: { key: 'admin' } });
  if (adminRole) {
    await prisma.userRole.upsert({
      where: { userId_roleId: { userId: admin.id, roleId: adminRole.id } },
      update: {},
      create: { userId: admin.id, roleId: adminRole.id }
    });
  }
}

async function ensureSampleProject() {
  const project = await prisma.project.upsert({
    where: { slug: 'demo' },
    update: {},
    create: { name: 'Demo Project', slug: 'demo' }
  });

  const site = await prisma.site.upsert({
    where: { domain: 'example.com' },
    update: { projectId: project.id },
    create: { projectId: project.id, name: 'Main Site', domain: 'example.com' }
  });

  const envSlugs = ['dev', 'stage', 'prod'];
  for (const slug of envSlugs) {
    await prisma.environment.upsert({
      where: { siteId_slug: { siteId: site.id, slug } },
      update: { name: slug.toUpperCase() },
      create: { siteId: site.id, name: slug.toUpperCase(), slug }
    });
  }

  const vwo = await prisma.integrationTemplate.findFirst({ where: { providerKey: 'vwo' } });
  if (!vwo) {
    await prisma.integrationTemplate.create({
      data: {
        name: 'VWO',
        providerKey: 'vwo',
        configSchemaJson: {
          type: 'object',
          properties: {
            accountId: { type: 'string' },
            snippetUrl: { type: 'string' },
            consentCategory: { type: 'string' }
          },
          required: ['accountId', 'snippetUrl']
        }
      }
    });
  }

  const pagesense = await prisma.integrationTemplate.findFirst({ where: { providerKey: 'pagesense' } });
  if (!pagesense) {
    await prisma.integrationTemplate.create({
      data: {
        name: 'Zoho PageSense',
        providerKey: 'pagesense',
        configSchemaJson: {
          type: 'object',
          properties: {
            projectId: { type: 'string' },
            snippetUrl: { type: 'string' },
            consentCategory: { type: 'string' }
          },
          required: ['projectId', 'snippetUrl']
        }
      }
    });
  }
}

async function main() {
  await ensurePermissions();
  await ensureRoles();
  await ensureAdminUser();
  await ensureSampleProject();
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
