'use client';

import { useState } from 'react';

const views = {
  Pipeline: {
    label: 'Sales pipeline', note: 'Track opportunities from enquiry to close.',
    groups: [['New lead', 'Northline Studio', 'Website enquiry', 'Brook & Vale', 'CRM enquiry'], ['In discussion', 'Aster Works', 'Discovery booked', 'Fieldnote Co.', 'Requirements received'], ['Proposal sent', 'Juniper Digital', 'Awaiting feedback']],
  },
  Inbox: {
    label: 'Customer inbox', note: 'Keep customer conversations with the right records.',
    groups: [['New', 'Aster Works', 'Meeting availability', 'Brook & Vale', 'Workspace setup'], ['Draft', 'Northline Studio', 'Website project reply'], ['Sent', 'Juniper Digital', 'Proposal follow-up']],
  },
  Billing: {
    label: 'Quotes & invoices', note: 'See where each quote and invoice stands.',
    groups: [['Draft', 'Northline Studio', 'Website development'], ['Sent', 'Juniper Digital', 'CRM subscription', 'Aster Works', 'Custom software quote'], ['Paid', 'Fieldnote Co.', 'Workspace subscription']],
  },
};

export default function WorkspacePreview() {
  const [active, setActive] = useState('Pipeline');
  const view = views[active];
  return <figure className="workspace">
    <div className="demo-top"><span className="demo-mark" aria-hidden="true">s.</span><span>SERP Hawk CRM</span><span className="sample">Sample data</span></div>
    <div className="demo-body">
      <div className="demo-nav" role="group" aria-label="Preview CRM modules">{Object.keys(views).map(label => <button type="button" key={label} aria-pressed={active === label} onClick={() => setActive(label)}>{label}</button>)}</div>
      <div className="demo-content" aria-live="polite"><p className="demo-title">{view.label}</p><p className="demo-description">{view.note}</p>
        <div className="demo-columns">{view.groups.map(([stage, name, note, secondName, secondNote]) => <div className="demo-column" key={stage}>
          <p className="stage"><span />{stage}</p><div className="demo-card"><strong>{name}</strong><span>{note}</span></div>
          {secondName && <div className="demo-card"><strong>{secondName}</strong><span>{secondNote}</span></div>}
        </div>)}</div>
      </div>
    </div>
    <figcaption>Interactive workflow preview with illustrative records</figcaption>
  </figure>;
}
