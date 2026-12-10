import React from "react"
import "../App.css"


function FighterCard({ name , health, isEnemy }) {


    return (

        <div className="fighter-card">

            <div className="fighter-header">

               <h2>{name}</h2>
               <span>{health}/100 HP</span>

            </div>

            <div className="health-bar-bg">

                <div className={`health-bar-fill ${isEnemy ? "enemy-fill" : "player-fill"}`} style={{ width: `${health}%` }}>
                    </div>

            </div>


            {isEnemy ? <div className="zombie-sprite">[ ◉  ◉ ]</div> : null}


        </div>

    )
}

export default FighterCard