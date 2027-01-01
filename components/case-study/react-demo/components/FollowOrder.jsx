'use client';

import { useEffect } from 'react';
import startFollowOrder from './FollowOrder.engine.js';
import './FollowOrder.css';

// One of these per page: the engine finds its elements by id.
export default function FollowOrder() {
  useEffect(() => startFollowOrder(), []);

  return (
    <section className="follow-order">
  <div className="controls">
    <button id="play">Pause</button>
    <button id="restart">Restart</button>
    <label className="speed">Speed <input id="speed" type="range" min="1" max="5" step="1" defaultValue="3" /> <output id="speedName" htmlFor="speed">Normal</output></label>
    <button id="tour-start" className="primary">Guided tour</button>
  </div>
  <div className="panel">
    <div className="row flows" role="group" aria-label="Which flow to show"><span className="name">Show</span>
      <span className="segmented">
        <button id="flow-all" aria-pressed="true">Everything</button>
        <button id="flow-delivery" aria-pressed="false">Delivery orders</button>
        <button id="flow-instore" aria-pressed="false">In-store orders</button>
      </span>
    </div>
    <div className="row failures" role="group" aria-label="Simulate a failure"><span className="name">Simulate a failure</span>
      <button id="internet" aria-pressed="false">Shop loses internet</button>
      <button id="nats" aria-pressed="false">Cloud NATS is down</button>
      <button id="partner" aria-pressed="false">Partners are unreachable</button>
      <button id="reporting" aria-pressed="false">Reporting fails</button>
      <button id="screen" aria-pressed="false">Kitchen screen disconnects</button>
    </div>
  </div>
  <div className="tour" id="tour" role="region" aria-label="Guided tour" hidden>
    <select id="tour-pick" aria-label="Which tour">
      <option value="normal">Normal journey</option>
      <option value="internet">Shop loses internet</option>
      <option value="nats">Cloud NATS is down</option>
      <option value="partner">Partner is unreachable</option>
      <option value="reporting">Reporting fails</option>
      <option value="screen">Kitchen screen disconnects</option>
    </select>
    <span id="tourCount"></span>
    <p id="tourText" aria-live="polite"></p>
    <button id="tour-back">Back</button>
    <button id="tour-next">Next</button>
    <button id="tour-end">End tour</button>
  </div>
  <ul className="events" id="feed" aria-label="Latest events"></ul>
  <ul className="events alerts" id="alerts" aria-label="Failures switched on"></ul>
  <svg id="stage" width="1720" height="962" viewBox="0 0 1720 962" role="img" aria-label="Orders moving between delivery partners, cloud services, cloud NATS, the shop's NATS leaf node, the kitchen system and in-store devices">
    <g id="diagram-fallback">
      <rect x="25" y="55" width="960" height="850" rx="18" fill="#f2f6fa" />
      <text x="50" y="95" style={{ fontSize: "26px", fontWeight: 700 }}>Azure cloud</text>
      <rect x="1020" y="55" width="670" height="850" rx="18" fill="#eef4e8" />
      <text x="1045" y="95" style={{ fontSize: "26px", fontWeight: 700 }}>Greggs shop (edge)</text>
      <g fill="none" stroke="#00558f" strokeWidth="5" opacity=".65">
        <path d="M255 235 H350 M540 235 H610 V350 H680 M870 350 H1070 M1250 350 H1400 M1490 398 V537" />
      </g>
      <g fill="none" stroke="#c87500" strokeWidth="5" opacity=".65">
        <path d="M1400 585 H1250 M1070 585 H870 M680 585 H610 V265 H540" />
      </g>
      {[
        [160, 235, 190, "Delivery partners", "Uber Eats, Just Eat, Deliveroo"],
        [445, 235, 190, "Partner services", "Orders, menus, availability"],
        [775, 350, 190, "Cloud NATS", "Durable JetStream subjects"],
        [1160, 350, 180, "Shop NATS", "Pull consumers over TLS"],
        [1490, 350, 180, "KMS Trading", "Order state over WebSocket"],
        [1490, 585, 180, "KMS UI", "Kitchen order workflow"],
        [1160, 760, 250, "In-store channels", "Kiosk, Drive Thru, POS till"],
        [775, 585, 190, "Cloud NATS", "Shop status stream"],
        [1160, 585, 180, "Shop buffer", "Ready and completed"],
        [315, 760, 235, "Outbox", "Failed NATS publishes only"],
        [620, 760, 235, "Azure Service Bus", "Finance reporting only"],
      ].map(([x, y, width, title, detail]) => (
        <g key={title}>
          <rect x={x - width / 2} y={y - 48} width={width} height="96" rx="14" fill="#fff" stroke="#00558f" strokeWidth="3" />
          <text x={x} y={y - 5} textAnchor="middle" style={{ fontSize: "20px", fontWeight: 700 }}>{title}</text>
          <text x={x} y={y + 24} textAnchor="middle" style={{ fontSize: "14px" }}>{detail}</text>
        </g>
      ))}
      <text x="65" y="865" style={{ fontSize: "16px", fontWeight: 700 }}>Order flow → shop → status updates back to cloud</text>
    </g>
  </svg>
    </section>
  );
}
