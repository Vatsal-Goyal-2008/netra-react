import React from 'react'
import { useState, useEffect } from 'react'

function Header() {
  const [time, setTime] = useState("");
  useEffect(
    () => 
        {
            function updateClock() 
            {
                setTime(new Date().toLocaleTimeString());
            }
            updateClock()
            const timer = setInterval(updateClock,1000);
            return () => clearInterval(timer);
        }, 
    []
);
 return (
  <header class="topbar">
  <div class="brand">
    <div class="brand-logo">N</div>
    <div>
      <h1>NETRA</h1>
      <p>ROBOT MISSION CONTROL</p>
    </div>
  </div>

  <nav>
    <a href="#dashboard">Dashboard</a>
    <a href="#fleet">Fleet</a>
    <a href="#telemetry">Telemetry</a>
    <a href="#alerts">Alerts</a>
  </nav>

  <div class="header-right">
    <span class="online-dot"></span>
    <span>SYSTEM ONLINE</span>
    <strong id="clock">{time}</strong>
  </div>
  <button id="dispatch-open">+ Dispatch Mission</button>
</header>
 )
}

export default Header