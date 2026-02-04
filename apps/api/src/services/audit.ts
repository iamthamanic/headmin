export async function writeAudit(db: any, entry: {
  projectId?: string;
  actorId?: string;
  entityType: string;
  entityId: string;
  action: string;
  beforeJson?: any;
  afterJson?: any;
}) {
  return db.auditLog.create({ data: entry });
}
