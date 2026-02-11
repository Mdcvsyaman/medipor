// core/drp/page.tsx

import { MockDrpAdapter } from "./mockDrpAdapter";
import { DrpEngine } from "./drpEngine";

const engine = new DrpEngine(new MockDrpAdapter());

export default async function DrpPage() {
  const plans = await engine.listPlans();

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Disaster Recovery Plans</h1>

      <ul className="space-y-4">
        {plans.map((plan) => (
          <li key={plan.id} className="border p-4 rounded-md">
            <h2 className="font-medium text-lg">{plan.name}</h2>
            <p className="text-sm text-gray-600">{plan.description}</p>

            <div className="mt-3">
              <h3 className="font-medium">Steps</h3>
              <ul className="ml-4 mt-2 list-disc">
                {plan.steps.map((s) => (
                  <li key={s.id}>
                    {s.title} — <span className="text-gray-500">{s.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
