import React from "react"
import {useState} from "react"
import {useEffect} from "react"

function App()
{

  const [enemyHealth,setEnemyHealth] = useState(100);
  const [graceHealth,setGraceHealth] = useState(100);
  const [ammo,setAmmo] = useState(12);
  const [greenHerb,setGreenHerb] = useState(2);
  const [turnState,setTurnState] = useState("neutral");
  const [actionStatus,setActionStatus] = useState("[ Combat : Ready to shoot ]")

  //battleHistory

  const[combatLog,setCombatLog] = useState(JSON.parse(localStorage.getItem("combatLogData")) || []);

  //helper variables

  const isGameOver = graceHealth<=0 || enemyHealth<=0 ;
  const isTurnBusy = turnState !== "neutral";
  
  const canShoot = !isGameOver && !isTurnBusy && ammo>0;
  const canHeal = !isGameOver && !isTurnBusy && greenHerb>0 && graceHealth <100;


  function shootEnemy()
  {
    if(graceHealth<=0 || enemyHealth<=0 || ammo<=0) return;

    
    setAmmo((prev)=>Math.max(0,(prev-1)));
    const damageDealt = Math.floor(Math.random()*16);
    const newEnemyHealth = Math.max(0,enemyHealth-damageDealt);
    setEnemyHealth(newEnemyHealth);
    if(newEnemyHealth===0)
    {
      setActionStatus("[Victory : Enemy Defeated ]");
      setTurnState("neutral");
    }

    else
    {
       setTurnState("enemy");
    }
  
    console.log("[grace shooting and damage dealt is] : " + damageDealt);
    // Turn State Changing 
    setCombatLog((prev)=>[...prev,{id:Date.now(),Turn:turnState,Damage:damageDealt}]);
    console.log(combatLog);
  }

  function handleHeal()
  {
    if(graceHealth==100 || greenHerb<=0) return;

    console.log("using green herb");
    setGraceHealth((prev)=>Math.min(100,prev+15));
    setGreenHerb((prev)=>Math.max(0,prev-1));
  }

  function enemyAttack()
  {

    
    const damageDealt = Math.floor(Math.random(0,1)*16);

    const newGraceHealth = Math.max(0,graceHealth-damageDealt);
    setGraceHealth(newGraceHealth);

    if(newGraceHealth === 0)
    {
        setActionStatus("[Game Over : You Were Defeated]");
        
    }

    else if(ammo===0)
    {
        setActionStatus("[ Game Over : Out of Ammo ]");
    }
    else{
        setActionStatus("[ Combat : Ready to shoot ]");
    }
   
    setTurnState("neutral");
    setCombatLog((prev)=>[...prev,{id:Date.now(),Turn:turnState,Damage:damageDealt}]);
  



  }


  function clearSaveData()
  {
    localStorage.removeItem("combatLogData");

    setCombatLog([]);

  }

  function resetBattle()
  {
  setEnemyHealth(100);
  setGraceHealth(100);
  setAmmo(12);
  setGreenHerb(2);
  setTurnState("neutral");
  setActionStatus("[ Combat : Ready to shoot ]");

  }

  useEffect(()=>{

    if(turnState==="player"|| turnState==="neutral") return;

    setActionStatus("[ Combat : Enemy is attacking ]") ;
    const timer = setTimeout(()=>{ enemyAttack()},2000)

    return () =>clearTimeout(timer);
    
    
  },[turnState])


  useEffect(()=>{
    if(turnState==="enemy" || turnState==="neutral") return;

    setActionStatus("[Combat : Grace is shooting]");
    const timer = setTimeout(()=>{shootEnemy()},2000)

    return () => clearTimeout(timer);
  },[turnState])


// Storing LocalData
  useEffect(()=>{


    localStorage.setItem("combatLogData",JSON.stringify(combatLog));


  },[combatLog])





  return(
    <>

    <h2>Resident Evil</h2>
     
    <p>Alpha Zombie</p>
    <p>[ o  o ]</p>
    <p>Zombie Health : {enemyHealth} </p>

    <h3>{actionStatus}</h3>

    <p>Grace</p>
    <p>Grace Health : {graceHealth}</p>
    <p>Equipped Gun : Requiem</p>
    <p>BulletsRemaining : {ammo}</p>
    <p>GreenHerb Reamaining : {greenHerb}</p>
    <p>Turn : {turnState} </p>

    <button onClick={()=>setTurnState("player")} disabled={!canShoot}>Shoot</button>
    <button onClick={handleHeal} disabled={!canHeal}>Heal</button>
    <button onClick={clearSaveData}>Clear Saved Data</button>
    <button onClick={resetBattle}>Reset Battle</button>

   

    <ul>
      
            {combatLog.map((combat)=>

                <li key={combat.id}>
                      Current Turn is : {combat.Turn} and the Damage Dealt is {combat.Damage}
                </li>

            )}
      
    </ul>

    
    </>
  )

}


export default App