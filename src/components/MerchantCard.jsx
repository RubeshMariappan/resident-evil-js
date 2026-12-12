import React from "react"
import { useState } from "react"
import { useEffect } from "react"

function MerchantCard({onReturn,moneyProp,addMoney,reduceMoney})
{

const [itemsData,setItemsData] = useState([]);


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


// BUY WEAPON FUNCTION 

  async function handleBuyWeapon(item)
  {
      if(moneyProp<item.price) return;

      console.log(item.name);


      try{

        const response = await fetch("http://localhost:3001/stash",{method:"POST",headers:{"Content-Type":"application/json"}
          ,body: JSON.stringify({name:item.name,damage:item.damage,price:item.price,weaponID:item.id})})


        if(!response.ok)
        {
          throw new Error("Failed to buy this weapon");
        }

        const newStashItem = await response.json();
        
  

        const updateRes = await fetch(`http://localhost:3001/merchantWeapons/${item.id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({isBought:true})})

        if(!updateRes.ok)
        {
          throw new Error("Failed to update Bought Status");

        }

        console.log(itemsData);
      
        
        reduceMoney(item.price);
        const newItemsData = await updateRes.json();

        setItemsData(
            (prev) => prev.map((weapon)=>weapon.id===item.id ? {...weapon,isBought:true}:weapon)
        );
        



      }
      catch(error)
      {

        console.log(error);
      }
     

  }






    return(

        <div className="merchant-container">

            <h2 className="merch-text">Merchant Shop</h2>

            <p>Current Money : {moneyProp}</p>
            {errorState&&<p>{errorState}</p>}

            {itemsData.map((item)=>{

               
                return (<div className="items-card" key={item.id}>
                <p><span>{item.name}  </span> </p>
                <p><span>{item.price} Plats </span></p>
                
               <p>
                
                <button disabled={item.isBought} onClick={()=>{handleBuyWeapon(item)}}> {item.isBought ? "Owned" : "Buy"} </button>
                
                
                </p>
                
                </div> );


            })}
          
            <button onClick={onReturn}>Return to Combat</button>
            <button onClick={addMoney}>Debug-AddMoney</button>

            


        </div>
    )



}



export default MerchantCard