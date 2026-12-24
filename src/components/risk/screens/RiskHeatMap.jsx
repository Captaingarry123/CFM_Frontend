/** Risk Heat Map: every company risk by likelihood and impact, now and before controls. */
import React from 'react';
import { Button, Card, Note, Screen, TwoColumns } from '../parts';
import { riskLevel } from '../rules';
import { useWorkspace } from '../workspaceContext';
import { RiskButtons } from './RiskButtons';

const SCALE = [1, 2, 3, 4, 5];

/** `positionOf` picks which position of a risk to plot, e.g. (risk) => risk.live. */
export function HeatMap({ caption, positionOf, goTo }) {
  const { model, focusOn } = useWorkspace();
  const openInRegister = (riskId) => {
    focusOn('risk', riskId);
    goTo('risk-register');
  };
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full table-fixed border-collapse !text-[11px]">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <td />
              {SCALE.map((impact) => (
                <th key={impact} scope="col" className="font-medium text-dx-muted">Impact {impact}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...SCALE].reverse().map((likelihood) => (
              <tr key={likelihood}>
                <th scope="row" className="!pr-2 text-right font-medium text-dx-muted">Likelihood {likelihood}</th>
                {SCALE.map((impact) => {
                  const level = riskLevel(likelihood * impact);
                  const here = model.risks.filter((risk) => {
                    const position = positionOf(risk);
                    return position.likelihood === likelihood && position.impact === impact;
                  });
                  return (
                    <td key={impact} className="h-16 border border-dx-border bg-dx-surface-2 !p-1 align-top">
                      <span className="block text-dx-muted">{level.label}</span>
                      <span className="flex flex-wrap gap-1">
                        {here.map((risk) => (
                          <Button key={risk.id} small title={risk.title} aria-label={`${risk.id} ${risk.title}`} onClick={() => openInRegister(risk.id)}>
                            {risk.id}
                          </Button>
                        ))}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Note>
        Live position = residual score after controls, raised one step when an indicator for that risk is red. Click a risk to open it.
      </Note>
    </>
  );
}

export default function RiskHeatMapScreen({ goTo }) {
  return (
    <Screen
      title="Risk Heat Map"
      subtitle="Every company risk by likelihood and impact, live from the portals."
      actions={<RiskButtons />}
    >
      <TwoColumns>
        <Card title="Live position">
          <HeatMap caption="Live position" positionOf={(risk) => risk.live} goTo={goTo} />
        </Card>
        <Card title="Before controls (inherent)">
          <HeatMap caption="Before controls" positionOf={(risk) => risk.inherent} goTo={goTo} />
        </Card>
      </TwoColumns>
    </Screen>
  );
}
