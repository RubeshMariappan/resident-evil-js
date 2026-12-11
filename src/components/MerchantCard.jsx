import React from "react"
import { useState } from "react"
import { useEffect } from "react"

function MerchantCard({onReturn,onBuy})
{

const [itemsData,setItemsData] = useState([]);

const [isOpen,setIsOpen] = useState(true);

const [errorState,setErrorState] = useState("");





useEffect(()=>{


    async function fecthWeapons()
    {
        try{

            const response = await fetch("http://localhost:3001/merchantWeapons")

            if(!response.ok)
            {
                throw new Error("failed to fetch");
            }

            const data = await response.json();
            setItemsData(data);
            console.log(data);

            
        }

        catch(error)
        {
            setErrorState(error.message || "error : something went wrong");
            
        }



    }


    fecthWeapons();


},[])


    return(

        <div className="merchant-container">

            <h2 className="merch-text">Merchant Shop</h2>

            {errorState&&<p>{errorState}</p>}

            {itemsData.map((item)=>{

               
                return (<div className="items-card" key={item.id}>
                <p><span>{item.name}</span> </p>
                <p><span>{item.price} Plats </span> <button onClick={()=>onBuy(item)}>Buy</button></p>
                
                </div> );


            })}
          
            <button onClick={onReturn}>Return to Combat</button>

            


        </div>
    )



}



export default MerchantCard