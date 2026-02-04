import { createDb, ensurePgmqQueue, readPgmqWithPoll, deletePgmqMessage } from '@headmin/kernel';
import { config } from './config';
import { handleEvent } from './jobs/automation';

const db = createDb();
let running = true;

async function processMessage(message: any) {
  const payload = message?.message || message || {};
  const event = payload.event || payload;
  const eventId = payload.eventId;
  const readCount = Number(message?.read_ct || 0);

  if (!event?.type) {
    return true;
  }

  if (eventId) {
    await db.eventOutbox.update({
      where: { id: eventId },
      data: { status: 'PROCESSING' }
    });
  }

  try {
    await handleEvent(db, event);
    if (eventId) {
      await db.eventOutbox.update({
        where: { id: eventId },
        data: { status: 'DONE', processedAt: new Date() }
      });
    }
    return true;
  } catch (err) {
    if (eventId) {
      await db.eventOutbox.update({
        where: { id: eventId },
        data: { status: 'FAILED', processedAt: new Date() }
      });
    }

    if (readCount >= config.PGMQ_MAX_RETRIES) {
      return true;
    }

    return false;
  }
}

async function run() {
  await ensurePgmqQueue(db, config.PGMQ_QUEUE);

  while (running) {
    const messages = await readPgmqWithPoll(
      db,
      config.PGMQ_QUEUE,
      config.PGMQ_VT_SECONDS,
      config.PGMQ_BATCH_SIZE,
      config.PGMQ_POLL_SECONDS,
      config.PGMQ_POLL_INTERVAL_MS
    );

    if (!messages || messages.length === 0) {
      continue;
    }

    for (const message of messages) {
      const ok = await processMessage(message);
      if (ok) {
        await deletePgmqMessage(db, config.PGMQ_QUEUE, message.msg_id);
      }
    }
  }
}

run().catch((err) => {
  console.error('worker failed', err);
  process.exit(1);
});

async function shutdown() {
  running = false;
  await db.$disconnect();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
