'use client';

import { useEffect } from 'react';
import startOrderJourney from './OrderJourney.engine.js';
import './OrderJourney.css';

// One of these per page: the engine finds its elements by id.
export default function OrderJourney() {
  useEffect(() => startOrderJourney(), []);

  return (
    <section className="order-journey">
  <div className="controls">
    <button id="play">Pause</button>
    <button id="restart">Restart</button>
    <label className="speed">Speed <input id="speed" type="range" min="1" max="5" step="1" defaultValue="3" /> <output id="speedName" htmlFor="speed">Normal</output></label>
    <button id="tour-start" className="primary">Guided tour</button>
  </div>
  <div className="panel">
    <div className="row failures" role="group" aria-label="Simulate a failure"><span className="name">Simulate a failure</span>
      <button id="offline" aria-pressed="false">Shop loses internet</button>
      <button id="nats" aria-pressed="false">Cloud NATS is down</button>
      <button id="partner" aria-pressed="false">Partner is unreachable</button>
    </div>
  </div>
  <div className="tour" id="tour" role="region" aria-label="Guided tour" hidden>
    <select id="tour-pick" aria-label="Which tour">
      <option value="normal">Normal journey</option>
      <option value="offline">Shop loses internet</option>
      <option value="nats">Cloud NATS is down</option>
      <option value="partner">Partner is unreachable</option>
    </select>
    <span id="tourCount"></span>
    <p id="tourText" aria-live="polite"></p>
    <button id="tour-back">Back</button>
    <button id="tour-next">Next</button>
    <button id="tour-end">End tour</button>
  </div>
  <ul className="events" id="feed" aria-label="Latest events"></ul>
  <ul className="events alerts" id="alerts" aria-label="Failures switched on"></ul>
  <svg id="stage" width="1600" height="745" viewBox="0 0 1600 745" role="img" aria-label="Orders moving through eight steps, from the customer to the shop and back to the delivery partner">
    <text x="40" y="52" style={{ fontSize: '38px', fontWeight: '700' }}>One delivery order, there and back</text>
    <text x="40" y="84" className="body">Blue is the order going to the shop, orange is the news coming back</text>
    <g id="track">
      <g id="diagram-fallback">
        <path d="M200 340 H600 H1000 H1400 V530 H1000 H600 H200" fill="none" stroke="#00558f" strokeWidth="8" opacity=".4" />
        <path d="M1400 340 V530 H1000 H600 H200" fill="none" stroke="#c87500" strokeWidth="8" opacity=".55" />
        {[
          [200, 340, 'Customer order', 'Delivery partner or Click + Collect'],
          [600, 340, 'Greggs order', 'One internal order model'],
          [1000, 340, 'Cloud NATS', 'Durable subject stream'],
          [1400, 340, 'Shop NATS', 'Pulls its own orders'],
          [1400, 530, 'Kitchen screen', 'Order saved and displayed'],
          [1000, 530, 'Shop to cloud', 'Ready and complete updates'],
          [600, 530, 'Cloud services', 'Partner updates and finance'],
          [200, 530, 'Partner update', 'Status sent back upstream'],
        ].map(([x, y, title, detail], index) => (
          <g key={title}>
            <circle cx={x} cy={y} r="34" fill={index < 4 ? "#d9ecf8" : "#fff0c9"} stroke={index < 4 ? "#00558f" : "#c87500"} strokeWidth="6" />
            <text x={x} y={y + 5} textAnchor="middle" style={{ fontSize: "18px", fontWeight: 700 }}>{index + 1}</text>
            <text x={x} y={index < 4 ? 245 : 640} textAnchor="middle" className="title">{title}</text>
            <text x={x} y={index < 4 ? 275 : 670} textAnchor="middle" className="body">{detail}</text>
          </g>
        ))}
      </g>
    </g>
    <g id="dots"></g>
  </svg>
    </section>
  );
}
