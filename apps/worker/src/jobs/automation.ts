import { httpPostJson } from '@headmin/kernel';
import type { EventEnvelope } from '@headmin/contracts';

export async function handleEvent(db: any, event: EventEnvelope) {
  const automations = await db.automation.findMany({
    where: {
      triggerEvent: event.type,
      status: 'ENABLED'
    }
  });

  for (const automation of automations) {
    const run = await db.automationRun.create({
      data: {
        automationId: automation.id,
        status: 'RUNNING',
        startedAt: new Date()
      }
    });

    try {
      if (automation.actionType === 'WEBHOOK') {
        const url = automation.actionConfigJson?.url;
        const headers = automation.actionConfigJson?.headers || {};
        if (!url) {
          throw new Error('Missing webhook URL in actionConfigJson');
        }
        const response = await httpPostJson(url, { event }, headers);
        await db.automationRun.update({
          where: { id: run.id },
          data: {
            status: response.ok ? 'COMPLETED' : 'FAILED',
            finishedAt: new Date(),
            outputJson: response
          }
        });
      } else {
        // TODO: implement NOTIFY, REVALIDATE, PURGE once provider details exist.
        await db.automationRun.update({
          where: { id: run.id },
          data: {
            status: 'COMPLETED',
            finishedAt: new Date(),
            outputJson: { note: 'placeholder action executed' }
          }
        });
      }
    } catch (err: any) {
      await db.automationRun.update({
        where: { id: run.id },
        data: {
          status: 'FAILED',
          finishedAt: new Date(),
          errorMessage: err?.message || 'unknown error'
        }
      });
    }
  }
}
