import React from "react"
import { useState } from "react"
import { useEffect } from "react"
import "./App.css"

function App() {

  const [enemyHealth, setEnemyHealth] = useState(100);
  const [graceHealth, setGraceHealth] = useState(100);
  const [ammo, setAmmo] = useState(12);
  const [greenHerb, setGreenHerb] = useState(2);
  const [turnState, setTurnState] = useState("neutral");
  const [actionStatus, setActionStatus] = useState("[ Combat : Ready to shoot ]")

  //battleHistory

  const [combatLog, setCombatLog] = useState(JSON.parse(localStorage.getItem("combatLogData")) || []);

  //helper variables

  const isGameOver = graceHealth <= 0 || enemyHealth <= 0;
  const isTurnBusy = turnState !== "neutral";

  const canShoot = !isGameOver && !isTurnBusy && ammo > 0;
  const canHeal = !isGameOver && !isTurnBusy && greenHerb > 0 && graceHealth < 100;


  function shootEnemy() {
    if (graceHealth <= 0 || enemyHealth <= 0 || ammo <= 0) return;


    setAmmo((prev) => Math.max(0, (prev - 1)));
    const damageDealt = Math.floor(Math.random() * 30);
    const newEnemyHealth = Math.max(0, enemyHealth - damageDealt);
    setEnemyHealth(newEnemyHealth);
    if (newEnemyHealth === 0) {
      setActionStatus("[Victory : Enemy Defeated ]");
      setTurnState("neutral");
    }

    else {
      setTurnState("enemy");
    }

    console.log("[grace shooting and damage dealt is] : " + damageDealt);
    // Turn State Changing 
    setCombatLog((prev) => [...prev, { id: Date.now(), Turn: turnState, Damage: damageDealt }]);
    console.log(combatLog);
  }

  function handleHeal() {
    if (graceHealth == 100 || greenHerb <= 0) return;

    console.log("using green herb");
    setGraceHealth((prev) => Math.min(100, prev + 15));
    setGreenHerb((prev) => Math.max(0, prev - 1));
  }

  function enemyAttack() {


    const damageDealt = Math.floor(Math.random(0, 1) * 16);

    const newGraceHealth = Math.max(0, graceHealth - damageDealt);
    setGraceHealth(newGraceHealth);

    if (newGraceHealth === 0) {
      setActionStatus("[Game Over : You Were Defeated]");

    }

    else if (ammo === 0) {
      setActionStatus("[ Game Over : Out of Ammo ]");
    }
    else {
      setActionStatus("[ Combat : Ready to shoot ]");
    }

    setTurnState("neutral");
    setCombatLog((prev) => [...prev, { id: Date.now(), Turn: turnState, Damage: damageDealt }]);




  }


  function clearSaveData() {
    localStorage.removeItem("combatLogData");

    setCombatLog([]);

  }

  function resetBattle() {
    setEnemyHealth(100);
    setGraceHealth(100);
    setAmmo(12);
    setGreenHerb(2);
    setTurnState("neutral");
    setActionStatus("[ Combat : Ready to shoot ]");

  }

  useEffect(() => {

    if (turnState === "player" || turnState === "neutral") return;

    setActionStatus("[ Combat : Enemy is attacking ]");
    const timer = setTimeout(() => { enemyAttack() }, 2000)

    return () => clearTimeout(timer);


  }, [turnState])


  useEffect(() => {
    if (turnState === "enemy" || turnState === "neutral") return;

    setActionStatus("[Combat : Grace is shooting]");
    const timer = setTimeout(() => { shootEnemy() }, 2000)

    return () => clearTimeout(timer);
  }, [turnState])


  // Storing LocalData
  useEffect(() => {


    localStorage.setItem("combatLogData", JSON.stringify(combatLog));


  }, [combatLog])





  return (
    <div className="game-container">

      <div className="game-title">
        <h2>Resident Evil</h2>
      </div>

      {/*Enemy Card - Fighter Card*/}
      <div className="fighter-card">
        <div className="fighter-header">
          <h2>Alpha Zombie</h2>
          <span className="hp-text">{enemyHealth}/100 HP</span>
        </div>

        <div className="health-bar-bg">
          <div className="health-bar-fill enemy-fill" style={{ width: `${enemyHealth}%` }}>

          </div>
        </div>


        <div className="zombie-sprite">[ ◉  ◉ ]</div>

      </div>


      {/*Status Bar */}

      <div className="status-banner">{actionStatus}</div>

      {/*Player Card - Grace*/}
      <div className="fighter-card">

        <div className="fighter-header">
             <h2>Grace</h2>
             <span className="hp-text">{graceHealth}/100 HP</span>
        </div>

       <div className="health-bar-bg">
        <div className="health-bar-fill player-fill" style={{width:`${graceHealth}%`}}></div>
       </div>

      </div>


      <div className="inventory-bar">
        <span>Requiem: <strong>{ammo}/12</strong></span>
        <span>Green Herbs:<strong>{greenHerb}</strong> </span>
        <span>Turn: <strong>{turnState.toUpperCase()}</strong></span>
      </div>


      <div className="controls">


          <button className="btn btn-shoot" onClick={() => setTurnState("player")} disabled={!canShoot}>Shoot</button>
          <button className="btn btn-heal" onClick={handleHeal} disabled={!canHeal}>Heal</button>
          <button className="btn btn-secondary" onClick={clearSaveData}>Clear Saved Data</button>
          <button className="btn btn-secondary" onClick={resetBattle}>Reset Battle</button>

        
      </div>

      <div className="log-box">
        <h3>COMBAT LOG </h3>
        

      <ul className="log-list">

        {combatLog.map((combat) =>

          <li className="log-item" key={combat.id}>
            <span>Turn: <strong>{combat.Turn.toUpperCase()} </strong></span>
            <span>Damage:<strong>{combat.Damage}</strong></span>
          </li>

        )}

      </ul>

      </div>


    </div>
  )

}


export default App