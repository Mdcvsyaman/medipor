// src/core/drip/dripEngine.ts
import { eventBus } from '../events/eventBus';
import { mockCrmAdapter } from '../crm/mockCrmAdapter';

eventBus.subscribe(async (event) => {
  if (event.type === 'APPOINTMENT_SLA_BREACHED') {
    const { id } = event.payload;

    const lead = await mockCrmAdapter.createLead({
      name: `SLA breach for appointment ${id}`,
      email: 'ops@medipor.local',
      source: 'SLA_ENGINE',
    });

    await mockCrmAdapter.addNote(
      lead.id,
      `Appointment ${id} breached SLA and requires follow-up.`,
    );
  }
});
