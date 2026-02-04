export type PgmqMessage<T = any> = {
  msg_id: bigint;
  read_ct: number;
  enqueued_at: Date;
  vt: Date;
  message: T;
};

export async function ensurePgmqQueue(db: any, queueName: string) {
  try {
    await db.$executeRawUnsafe('create extension if not exists pgmq');
  } catch {
    // Extension creation might require elevated privileges; ignore here.
  }

  try {
    await db.$queryRawUnsafe('select pgmq.create($1)', queueName);
  } catch {
    // Queue may already exist; ignore.
  }
}

export async function sendPgmqMessage(db: any, queueName: string, payload: any) {
  const messageJson = JSON.stringify(payload);
  const rows = await db.$queryRawUnsafe(
    'select pgmq.send($1, $2::jsonb) as msg_id',
    queueName,
    messageJson
  );
  return rows?.[0]?.msg_id as bigint | undefined;
}

export async function readPgmqWithPoll<T = any>(
  db: any,
  queueName: string,
  vtSeconds: number,
  batchSize: number,
  maxPollSeconds: number,
  pollIntervalMs: number
) {
  const rows = await db.$queryRawUnsafe(
    'select * from pgmq.read_with_poll($1, $2, $3, $4, $5)',
    queueName,
    vtSeconds,
    batchSize,
    maxPollSeconds,
    pollIntervalMs
  );
  return rows as PgmqMessage<T>[];
}

export async function deletePgmqMessage(db: any, queueName: string, msgId: bigint | number | string) {
  await db.$queryRawUnsafe('select pgmq.delete($1, $2)', queueName, msgId);
}
