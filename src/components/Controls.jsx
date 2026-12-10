import React from "react"


function Controls({onHeal,onShoot,onReset,onClearData,canHeal,canShoot})
{


    return(


        <>


        <div className="controls">


          <button className="btn btn-shoot" onClick={onShoot} disabled={!canShoot}>Shoot</button>
          <button className="btn btn-heal" onClick={onHeal} disabled={!canHeal}>Heal</button>
          <button className="btn btn-secondary" onClick={onClearData}>Clear Saved Data</button>
          <button className="btn btn-secondary" onClick={onReset}>Reset Battle</button>

        
      </div>

        
        </>
    )



}



export default Controls