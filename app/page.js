'use client';

import { useMemo, useState } from 'react';

const stageOrder = ['Lead Review', 'Qualified', 'Underwriting', 'Offer Drafting', 'Negotiation', 'Under Contract'];

const scenarioConfig = {
  balanced: {
    label: 'Balanced Week',
    sublabel: 'Best pitch baseline',
    summary: 'Steady volume, a few urgent deals, and a realistic need for better follow-up discipline.',
    metrics: [
      { label: 'Active seller leads', value: '126', delta: '+34 this week', tone: 'blue' },
      { label: 'Capital at risk', value: '$1.82M', delta: 'Across 9 live opportunities', tone: 'violet' },
      { label: 'Touches auto-captured', value: '87%', delta: 'Calls, texts, notes, mail responses', tone: 'green' },
      { label: 'Tasks due today', value: '14', delta: '6 are offer-critical', tone: 'amber' },
    ],
    alerts: [
      '3 deals will stall today without a next action.',
      'Accounting has 9 receipts ready for review.',
      'Direct mail is outperforming PPC on qualified conversations.',
    ],
  },
  surge: {
    label: 'Inbound Surge',
    sublabel: 'Stress test mode',
    summary: 'Mail and PPC both spike. Great top-of-funnel week unless the team drops context and follow-up.',
    metrics: [
      { label: 'Active seller leads', value: '184', delta: '+71 this week', tone: 'blue' },
      { label: 'Capital at risk', value: '$2.44M', delta: 'Across 13 live opportunities', tone: 'violet' },
      { label: 'Touches auto-captured', value: '91%', delta: 'Context saved before it gets lost', tone: 'green' },
      { label: 'Tasks due today', value: '29', delta: '10 are offer-critical', tone: 'amber' },
    ],
    alerts: [
      'Call summaries are preventing the team from drowning in inbound.',
      '4 deals moved into offer drafting in the last 24 hours.',
      'Mail campaign volume is up 34% with better list quality.',
    ],
  },
  lean: {
    label: 'Lean Operator',
    sublabel: 'High focus mode',
    summary: 'Smaller pipeline, tighter operator attention, and cleaner decision-making on pursue vs pass.',
    metrics: [
      { label: 'Active seller leads', value: '82', delta: '+11 this week', tone: 'blue' },
      { label: 'Capital at risk', value: '$1.14M', delta: 'Across 6 live opportunities', tone: 'violet' },
      { label: 'Touches auto-captured', value: '94%', delta: 'Fewer leads, tighter execution', tone: 'green' },
      { label: 'Tasks due today', value: '8', delta: '3 are offer-critical', tone: 'amber' },
    ],
    alerts: [
      'No high-value lead is missing a next action.',
      'Accounting review is caught up within 24 hours.',
      'Direct mail attribution is cleaner than the team has ever had.',
    ],
  },
};

const dealSeeds = [
  {
    id: 'oak',
    title: '123 Oak St',
    city: 'Tampa, FL',
    seller: 'John Ramirez',
    source: 'Direct Mail · Absentee Owners',
    stage: 'Negotiation',
    priority: 'Hot',
    score: 91,
    target: '$221k',
    arv: '$318k',
    spread: '$38k projected margin',
    insight: 'Seller wants certainty, not top-dollar listing drama.',
    memory: [
      'Inherited property with visible deferred maintenance.',
      'Brother is pressuring him to shop the deal around.',
      'Seller repeatedly prioritizes “easy and quick” over squeezing every last dollar.',
    ],
    transcript: [
      '"I just don’t want to fix anything before selling."',
      '"If it’s simple and done fast, that matters to me."',
      '"My brother thinks I should wait and see."',
    ],
    tasks: [
      { label: 'Written offer prepared', done: false },
      { label: 'Follow-up scheduled for 10:00 AM', done: true },
      { label: 'Comp set reviewed', done: true },
      { label: 'Seller objections summarized', done: true },
    ],
    timeline: [
      ['Mar 20', 'Lead captured from direct mail response'],
      ['Mar 23', 'Seller call summarized and tagged'],
      ['Mar 24', 'Underwriting assumptions saved to workspace'],
      ['Mar 25', 'Negotiation call added brother objection to memory'],
    ],
    underwriting: [
      ['Exit strategy', 'Wholetail / light rehab'],
      ['Rehab budget', '$42,000'],
      ['Timeline', '30-day close'],
      ['Confidence', 'High'],
    ],
  },
  {
    id: 'pine',
    title: '8841 Pine Ave',
    city: 'Orlando, FL',
    seller: 'Lisa Turner',
    source: 'Google Seller Form',
    stage: 'Offer Drafting',
    priority: 'Warm',
    score: 82,
    target: '$274k',
    arv: '$352k',
    spread: '$31.5k projected margin',
    insight: 'Relocation seller who cares about low-friction process more than bidding theatrics.',
    memory: [
      'New job starts in May; wants certainty around move timing.',
      'Cosmetic work only, property likely financeable for retail buyer.',
      'Would respond well to a clean soft range with minimal back-and-forth.',
    ],
    transcript: [
      '"I don’t want a parade of strangers through the house."',
      '"If the process stays simple, I’m ready to move."',
    ],
    tasks: [
      { label: 'Soft range sent', done: false },
      { label: 'Walkthrough requested', done: false },
      { label: 'Initial comps generated', done: true },
      { label: 'Move timeline captured', done: true },
    ],
    timeline: [
      ['Mar 24', 'Inbound form lead created'],
      ['Mar 25', 'Call transcript summarized'],
      ['Mar 25', 'Comps generated and attached'],
      ['Mar 26', 'Soft offer due today'],
    ],
    underwriting: [
      ['Exit strategy', 'Novate / wholetail'],
      ['Rehab budget', '$18,000'],
      ['Timeline', '6-week move'],
      ['Confidence', 'Medium-high'],
    ],
  },
  {
    id: 'bayview',
    title: '910 Bayview Dr',
    city: 'St. Pete, FL',
    seller: 'Theresa Coleman',
    source: 'Cold Call · High Equity Seniors',
    stage: 'Underwriting',
    priority: 'Cooling',
    score: 68,
    target: '$318k',
    arv: '$486k',
    spread: '$44k projected margin',
    insight: 'Good upside, but only if rehab scope gets nailed down immediately.',
    memory: [
      'Long-time landlord exiting after tenant damage.',
      'Waterfront upside creates price sensitivity.',
      'Lead is cooling because the team has stayed in “maybe” mode too long.',
    ],
    transcript: [
      '"I’m done dealing with renters."',
      '"If the number is fair, I’d rather be out before summer."',
    ],
    tasks: [
      { label: 'Rehab scope finalized', done: false },
      { label: 'Go / no-go decision made', done: false },
      { label: 'Seller timeline captured', done: true },
      { label: 'Comp set reviewed', done: true },
    ],
    timeline: [
      ['Mar 19', 'Initial outbound conversation captured'],
      ['Mar 22', 'Follow-up call summarized'],
      ['Mar 25', 'Preliminary comps attached'],
      ['Mar 26', 'Decision deadline'],
    ],
    underwriting: [
      ['Exit strategy', 'Full flip'],
      ['Rehab budget', '$67,000'],
      ['Timeline', 'Before summer'],
      ['Confidence', 'Medium'],
    ],
  },
  {
    id: 'cypress',
    title: '44 Cypress Ln',
    city: 'Lakeland, FL',
    seller: 'Eric Vaughn',
    source: 'Text / Referral',
    stage: 'Qualified',
    priority: 'Warm',
    score: 74,
    target: '$189k',
    arv: '$274k',
    spread: '$29k projected margin',
    insight: 'Fast-moving referral deal. Needs quick underwriting before interest cools.',
    memory: [
      'Seller is responsive by text, not phone.',
      'Property has tenant turnover but limited heavy rehab.',
      'Referral source expects quick professionalism.',
    ],
    transcript: [
      '"Text me the basics and I’ll send photos."',
      '"I want to know how quickly this can close."',
    ],
    tasks: [
      { label: 'Photo review complete', done: false },
      { label: 'Quick range sent', done: false },
      { label: 'Lead source tagged', done: true },
      { label: 'Contact preference saved', done: true },
    ],
    timeline: [
      ['Mar 25', 'Referral lead created'],
      ['Mar 25', 'Text thread summarized'],
      ['Mar 26', 'Photos expected'],
    ],
    underwriting: [
      ['Exit strategy', 'Wholesale'],
      ['Rehab budget', '$24,000'],
      ['Timeline', '2-week close'],
      ['Confidence', 'Medium-high'],
    ],
  },
];

const marketingSeed = [
  { id: 1, name: 'March Absentee Owners', channel: 'Direct Mail', spend: '$3,200', inbound: 62, qualified: 17, offers: 5, contracts: 1, roi: '2.8x' },
  { id: 2, name: 'High Equity Seniors', channel: 'Direct Mail', spend: '$2,100', inbound: 38, qualified: 13, offers: 4, contracts: 2, roi: '4.1x' },
  { id: 3, name: 'Google Seller Form', channel: 'PPC', spend: '$1,420', inbound: 19, qualified: 7, offers: 3, contracts: 1, roi: '2.3x' },
];

const accountingSeed = [
  { id: 1, vendor: "Lowe's", property: '123 Oak St', amount: '$1,284.12', status: 'Ready for review', source: 'Invoice email' },
  { id: 2, vendor: 'ABC Roofing', property: '910 Bayview Dr', amount: '$4,950.00', status: 'Needs coding', source: 'Forwarded PDF + notes' },
  { id: 3, vendor: 'City Permits', property: '44 Cypress Ln', amount: '$612.00', status: 'Auto-matched', source: 'PDF receipt' },
];

const walkthrough = [
  { title: 'Start with the executive view', body: 'Show the investor the business at a glance: active deals, tasks at risk, and where money gets stuck.' },
  { title: 'Drop into one live deal', body: 'Open Oak Street to show transcript-backed memory, underwriting context, and follow-up all in one surface.' },
  { title: 'Show the ops layer', body: 'Switch to marketing and accounting to prove this is a system, not a shiny one-screen dashboard.' },
];

function cx(...parts) {
  return parts.filter(Boolean).join(' ');
}

export default function HomePage() {
  const [view, setView] = useState('overview');
  const [scenario, setScenario] = useState('balanced');
  const [selectedDealId, setSelectedDealId] = useState('oak');
  const [deals, setDeals] = useState(dealSeeds);
  const [accounting, setAccounting] = useState(accountingSeed);
  const [campaigns, setCampaigns] = useState(marketingSeed);
  const [demoStep, setDemoStep] = useState(0);
  const [activity, setActivity] = useState('Demo loaded. The product story here is visibility + execution, not backend complexity.');

  const selectedDeal = useMemo(() => deals.find((deal) => deal.id === selectedDealId) || deals[0], [deals, selectedDealId]);
  const scenarioData = scenarioConfig[scenario];

  const pipelineData = useMemo(() => {
    const counts = stageOrder.map((stage) => ({ stage, items: deals.filter((deal) => deal.stage === stage) }));
    return counts;
  }, [deals]);

  const actionQueue = useMemo(() => {
    return deals
      .map((deal) => ({
        id: deal.id,
        seller: deal.seller,
        property: `${deal.title}, ${deal.city}`,
        stage: deal.stage,
        summary: deal.insight,
        action: deal.tasks.find((task) => !task.done)?.label || 'No urgent action left',
      }))
      .sort((a, b) => stageOrder.indexOf(a.stage) - stageOrder.indexOf(b.stage));
  }, [deals]);

  function flash(message) {
    setActivity(message);
  }

  function selectDeal(id, nextView = 'deal') {
    setSelectedDealId(id);
    setView(nextView);
    flash('Deal workspace opened. This is where transcript memory turns into usable action.');
  }

  function toggleTask(dealId, taskIndex) {
    setDeals((current) => current.map((deal) => deal.id === dealId
      ? { ...deal, tasks: deal.tasks.map((task, index) => index === taskIndex ? { ...task, done: !task.done } : task) }
      : deal));
    flash('Checklist updated. The point is that the product feels operational, not static.');
  }

  function moveDeal(dealId, direction) {
    setDeals((current) => current.map((deal) => {
      if (deal.id !== dealId) return deal;
      const currentIndex = stageOrder.indexOf(deal.stage);
      const nextIndex = Math.max(0, Math.min(stageOrder.length - 1, currentIndex + direction));
      return { ...deal, stage: stageOrder[nextIndex] };
    }));
    flash(direction > 0 ? 'Deal advanced in pipeline.' : 'Deal moved back for rework / more context.');
  }

  function approveItem(id) {
    setAccounting((current) => current.map((item) => item.id === id ? { ...item, status: 'Approved for REI Hub' } : item));
    flash('Expense approved. Lightweight human checkpoint before accounting sync.');
  }

  function tagCampaign(id) {
    setCampaigns((current) => current.map((item) => item.id === id ? { ...item, qualified: item.qualified + 1, inbound: item.inbound + 2 } : item));
    flash('Campaign attribution refreshed from recent seller responses.');
  }

  function nextWalkthroughStep() {
    const next = (demoStep + 1) % walkthrough.length;
    setDemoStep(next);
    if (next === 0) setView('overview');
    if (next === 1) selectDeal('oak', 'deal');
    if (next === 2) setView('marketing');
    flash(`Walkthrough: ${walkthrough[next].title}`);
  }

  return (
    <main className="appShell">
      <aside className="sidebar">
        <div className="brandPanel glass">
          <div className="eyebrow">Investor OS prototype</div>
          <h1>Monarch</h1>
          <p>One operating layer for seller leads, deal memory, offer workflow, direct mail attribution, and accounting intake.</p>
        </div>

        <div className="sidebarSection">
          <div className="sectionLabel">Scenario switcher</div>
          {Object.entries(scenarioConfig).map(([key, item]) => (
            <button
              key={key}
              className={cx('scenarioButton', scenario === key && 'active')}
              onClick={() => {
                setScenario(key);
                flash(`Scenario switched to ${item.label}. Useful for live pitching.`);
              }}
            >
              <strong>{item.label}</strong>
              <span>{item.sublabel}</span>
            </button>
          ))}
        </div>

        <div className="sidebarSection">
          <div className="sectionLabel">Modules</div>
          {[
            ['overview', 'Executive overview'],
            ['pipeline', 'Lead & deal pipeline'],
            ['deal', 'Deal workspace'],
            ['marketing', 'Marketing ops'],
            ['accounting', 'Accounting intake'],
            ['story', 'Demo flow'],
          ].map(([key, label]) => (
            <button key={key} className={cx('navButton', view === key && 'active')} onClick={() => setView(key)}>{label}</button>
          ))}
        </div>

        <div className="sidebarSection">
          <div className="sectionLabel">Pinned deals</div>
          {deals.map((deal) => (
            <button key={deal.id} className={cx('dealPin', selectedDealId === deal.id && 'active')} onClick={() => selectDeal(deal.id)}>
              <div className="pinTop">
                <strong>{deal.title}</strong>
                <span className={cx('statusPill', deal.priority.toLowerCase())}>{deal.priority}</span>
              </div>
              <span>{deal.stage} · {deal.city}</span>
            </button>
          ))}
        </div>
      </aside>

      <section className="mainPane">
        <header className="hero glass">
          <div>
            <div className="eyebrow">{scenarioData.label}</div>
            <h2>Investor operating system demo</h2>
            <p>{scenarioData.summary}</p>
          </div>
          <div className="heroActions">
            <button className="primaryButton" onClick={nextWalkthroughStep}>Advance guided demo</button>
            <button className="secondaryButton" onClick={() => selectDeal('oak', 'deal')}>Open flagship deal</button>
          </div>
        </header>

        <div className="activityBar">
          <span className="activityDot" />
          <span>{activity}</span>
        </div>

        <div className="metricsRow">
          {scenarioData.metrics.map((metric) => (
            <article key={metric.label} className="metricCard glass">
              <div className="metricLabel">{metric.label}</div>
              <div className="metricValue">{metric.value}</div>
              <div className={cx('metricDelta', metric.tone)}>{metric.delta}</div>
            </article>
          ))}
        </div>

        {view === 'overview' && (
          <div className="viewGrid">
            <section className="panel tall glass">
              <div className="panelHeader"><h3>Executive command view</h3><span>What matters now</span></div>
              <div className="twoCol">
                <div className="summaryCard glow">
                  <div className="bigNumber">{deals.filter((deal) => ['Negotiation', 'Offer Drafting', 'Under Contract'].includes(deal.stage)).length}</div>
                  <div className="summaryLabel">Deals closest to revenue</div>
                </div>
                <div className="summaryCard soft">
                  <div className="bigNumber">{deals.reduce((sum, deal) => sum + deal.tasks.filter((task) => !task.done).length, 0)}</div>
                  <div className="summaryLabel">Open execution tasks</div>
                </div>
              </div>
              <div className="alertStack">
                {scenarioData.alerts.map((alert) => <div key={alert} className="alertItem">{alert}</div>)}
              </div>
            </section>

            <section className="panel glass">
              <div className="panelHeader"><h3>Workflow wedges</h3><span>Why the product matters</span></div>
              <div className="featureList">
                <div className="featureCard"><strong>Transcript-backed memory</strong><p>Calls become usable seller context, objections, timelines, and next-step guidance.</p></div>
                <div className="featureCard"><strong>Follow-up that doesn’t vanish</strong><p>Every live deal carries a clear next action instead of dying in notes and text threads.</p></div>
                <div className="featureCard"><strong>Attribution with teeth</strong><p>Direct mail and PPC tie back to qualified convos, offers, and contracts without spreadsheet cleanup.</p></div>
                <div className="featureCard"><strong>Accounting intake checkpoint</strong><p>Receipts flow into a lightweight approval queue before syncing downstream.</p></div>
              </div>
            </section>

            <section className="panel glass span2">
              <div className="panelHeader"><h3>Priority queue</h3><button className="secondaryButton" onClick={() => setView('pipeline')}>Open full pipeline</button></div>
              <div className="queueGrid">
                {actionQueue.slice(0, 4).map((item) => (
                  <button key={item.id} className="queueCard" onClick={() => selectDeal(item.id)}>
                    <div className="queueTop"><strong>{item.property}</strong><span>{item.stage}</span></div>
                    <p>{item.summary}</p>
                    <div className="queueAction">Next: {item.action}</div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'pipeline' && (
          <div className="viewGrid">
            <section className="panel glass span2">
              <div className="panelHeader"><h3>Interactive pipeline</h3><span>Advance or pull back deals live</span></div>
              <div className="kanban">
                {pipelineData.map((column) => (
                  <div key={column.stage} className="kanbanCol">
                    <div className="kanbanHead"><strong>{column.stage}</strong><span>{column.items.length}</span></div>
                    <div className="kanbanCards">
                      {column.items.map((deal) => (
                        <div key={deal.id} className="kanbanCard">
                          <div className="pinTop">
                            <strong>{deal.title}</strong>
                            <span className={cx('statusPill', deal.priority.toLowerCase())}>{deal.priority}</span>
                          </div>
                          <span className="muted">{deal.seller} · {deal.city}</span>
                          <p>{deal.insight}</p>
                          <div className="cardMeta">Target {deal.target} · {deal.spread}</div>
                          <div className="miniActions">
                            <button className="iconButton" onClick={() => moveDeal(deal.id, -1)}>←</button>
                            <button className="secondaryButton small" onClick={() => selectDeal(deal.id)}>Open</button>
                            <button className="iconButton" onClick={() => moveDeal(deal.id, 1)}>→</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel glass">
              <div className="panelHeader"><h3>Operator queue</h3><span>No lead left in limbo</span></div>
              <div className="stackList">
                {actionQueue.map((item) => (
                  <button key={item.id} className="stackItem" onClick={() => selectDeal(item.id)}>
                    <strong>{item.property}</strong>
                    <span>{item.stage}</span>
                    <p>{item.action}</p>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'deal' && (
          <div className="dealLayout">
            <section className="panel glass spotlight">
              <div className="dealHero">
                <div>
                  <div className="eyebrow">Deal workspace</div>
                  <h3>{selectedDeal.title}, {selectedDeal.city}</h3>
                  <p>{selectedDeal.insight}</p>
                </div>
                <div className="heroPills">
                  <span className="infoPill">{selectedDeal.stage}</span>
                  <span className="infoPill">Score {selectedDeal.score}</span>
                  <span className="infoPill">ARV {selectedDeal.arv}</span>
                  <span className="infoPill">Target {selectedDeal.target}</span>
                </div>
              </div>
              <div className="twoCol">
                <div className="memoryPanel">
                  <div className="panelHeader"><h4>Seller memory</h4><span>Built from transcripts + notes</span></div>
                  {selectedDeal.memory.map((item) => <div key={item} className="memoryItem">{item}</div>)}
                </div>
                <div className="memoryPanel">
                  <div className="panelHeader"><h4>Transcript highlights</h4><span>Actual buyer language</span></div>
                  {selectedDeal.transcript.map((item) => <blockquote key={item} className="quoteItem">{item}</blockquote>)}
                </div>
              </div>
            </section>

            <section className="panel glass">
              <div className="panelHeader"><h3>Execution checklist</h3><button className="primaryButton small" onClick={() => flash(`Offer packet generated for ${selectedDeal.title}.`)}>Generate offer packet</button></div>
              <div className="checkList">
                {selectedDeal.tasks.map((task, index) => (
                  <button key={task.label} className={cx('checkItem', task.done && 'done')} onClick={() => toggleTask(selectedDeal.id, index)}>
                    <span className="checkBubble">{task.done ? '✓' : ''}</span>
                    <span>{task.label}</span>
                  </button>
                ))}
              </div>
              <div className="timelineBlock">
                <div className="panelHeader"><h4>Timeline</h4><span>Recent movement</span></div>
                {selectedDeal.timeline.map(([date, event]) => (
                  <div key={`${date}${event}`} className="timelineItem"><span>{date}</span><p>{event}</p></div>
                ))}
              </div>
            </section>

            <section className="panel glass">
              <div className="panelHeader"><h3>Underwriting snapshot</h3><button className="secondaryButton small" onClick={() => moveDeal(selectedDeal.id, 1)}>Advance stage</button></div>
              <div className="underwritingGrid">
                {selectedDeal.underwriting.map(([label, value]) => (
                  <div key={label} className="underwritingCard"><span>{label}</span><strong>{value}</strong></div>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'marketing' && (
          <div className="viewGrid">
            <section className="panel glass span2">
              <div className="panelHeader"><h3>Direct mail + inbound attribution</h3><span>Refreshable demo state</span></div>
              <table className="dataTable">
                <thead>
                  <tr><th>Campaign</th><th>Channel</th><th>Spend</th><th>Inbound</th><th>Qualified</th><th>Offers</th><th>Contracts</th><th>ROI</th><th /></tr>
                </thead>
                <tbody>
                  {campaigns.map((campaign) => (
                    <tr key={campaign.id}>
                      <td>{campaign.name}</td>
                      <td>{campaign.channel}</td>
                      <td>{campaign.spend}</td>
                      <td>{campaign.inbound}</td>
                      <td>{campaign.qualified}</td>
                      <td>{campaign.offers}</td>
                      <td>{campaign.contracts}</td>
                      <td>{campaign.roi}</td>
                      <td><button className="secondaryButton small" onClick={() => tagCampaign(campaign.id)}>Refresh attribution</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <section className="panel glass">
              <div className="panelHeader"><h3>Why investors care</h3><span>Not vanity metrics</span></div>
              <div className="stackList">
                <div className="stackItem static"><strong>Fewer manual handoffs</strong><p>Lead source, call summary, comps, and next action stay stitched together.</p></div>
                <div className="stackItem static"><strong>Cleaner budget decisions</strong><p>You can kill underperforming mail lists faster when attribution is trustworthy.</p></div>
                <div className="stackItem static"><strong>Better operator coaching</strong><p>You can see which follow-up moments create offers instead of guessing.</p></div>
              </div>
            </section>
          </div>
        )}

        {view === 'accounting' && (
          <div className="viewGrid">
            <section className="panel glass span2">
              <div className="panelHeader"><h3>Accounting intake review queue</h3><span>REI Hub-style approval wedge</span></div>
              <table className="dataTable">
                <thead>
                  <tr><th>Vendor</th><th>Property</th><th>Amount</th><th>Source</th><th>Status</th><th /></tr>
                </thead>
                <tbody>
                  {accounting.map((item) => (
                    <tr key={item.id}>
                      <td>{item.vendor}</td>
                      <td>{item.property}</td>
                      <td>{item.amount}</td>
                      <td>{item.source}</td>
                      <td>{item.status}</td>
                      <td>
                        {item.status === 'Approved for REI Hub'
                          ? <span className="approvedPill">Approved</span>
                          : <button className="primaryButton small" onClick={() => approveItem(item.id)}>Approve</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <section className="panel glass">
              <div className="panelHeader"><h3>Flow</h3><span>Simple and sellable</span></div>
              <div className="stackList">
                <div className="stackItem static"><strong>1. Ingest</strong><p>Email receipts, phone photos, and vendor PDFs land in one intake lane.</p></div>
                <div className="stackItem static"><strong>2. Extract</strong><p>Vendor, property, amount, and category suggestions are auto-drafted.</p></div>
                <div className="stackItem static"><strong>3. Approve</strong><p>A human gives a quick yes/no before downstream sync.</p></div>
              </div>
            </section>
          </div>
        )}

        {view === 'story' && (
          <div className="viewGrid">
            <section className="panel glass span2">
              <div className="panelHeader"><h3>Guided demo flow</h3><button className="primaryButton" onClick={nextWalkthroughStep}>Next step</button></div>
              <div className="walkthroughCard">
                <div className="walkthroughStep">Step {demoStep + 1}</div>
                <h3>{walkthrough[demoStep].title}</h3>
                <p>{walkthrough[demoStep].body}</p>
              </div>
            </section>
            <section className="panel glass">
              <div className="panelHeader"><h3>Positioning</h3><span>What Ryan can say</span></div>
              <div className="stackList">
                <div className="stackItem static"><strong>Not another CRM</strong><p>This sits on top of existing investor tooling and removes re-entry and follow-up loss.</p></div>
                <div className="stackItem static"><strong>Built around live deals</strong><p>The product starts with execution speed, not feature bloat.</p></div>
                <div className="stackItem static"><strong>Believable wedge</strong><p>Memory, pipeline, attribution, and accounting intake are tangible enough to sell.</p></div>
              </div>
            </section>
          </div>
        )}
      </section>
    </main>
  );
}
