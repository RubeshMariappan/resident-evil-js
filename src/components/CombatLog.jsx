import React from "react"


function CombatLog({combatLogData})
{

    return(
        <>
        
        <div className="log-box">
        <h3>COMBAT LOG </h3>
        

      <ul className="log-list">

        {combatLogData.map((combat) =>

          <li className="log-item" key={combat.id}>
            <span>Turn: <strong>{combat.Turn.toUpperCase()} </strong></span>
            <span>Damage:<strong>{combat.Damage}</strong></span>
          </li>

        )}

      </ul>

      </div>

        
        </>
    )


}



export default CombatLog