import React from "react"
import { useState } from "react"
import { useEffect } from "react"

function MerchantCard({onReturn,moneyProp,addMoney,reduceMoney})
{

const [itemsData,setItemsData] = useState([]);
const [errorState,setErrorState] = useState("");
// To avoid not get in stuck at loading even error thrown , loading is stopped
const [isLoading,setIsLoading] =useState(false);
//To Avoid - Double Click Buy Bug
const [isBuying,setIsBuying] = useState(false);



useEffect(()=>{


    async function fetchWeapons()
    {
        try{

            setIsLoading(true);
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

        finally{
            setIsLoading(false);
        }



    }


    fetchWeapons();


},[])


// BUY WEAPON FUNCTION 

  async function handleBuyWeapon(item)
  {
      if(moneyProp<item.price || isBuying === true ) return;

      console.log(item.name);

      setIsBuying(true);

      try{

        const response = await fetch("http://localhost:3001/stash",{method:"POST",headers:{"Content-Type":"application/json"}
          ,body: JSON.stringify({name:item.name,damage:item.damage,price:item.price,weaponID:item.id})})


        if(!response.ok)
        {
          throw new Error("Failed to buy this weapon");
        }

       
        
  

        const updateRes = await fetch(`http://localhost:3001/merchantWeapons/${item.id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({isBought:true})})

        if(!updateRes.ok)
        {
          throw new Error("Failed to update Bought Status");

        }

        console.log(itemsData);
      
        
        reduceMoney(item.price);
        

        setItemsData(
            (prev) => prev.map((weapon)=>weapon.id===item.id ? {...weapon,isBought:true}:weapon)
        );
        



      }
      catch(error)
      {

        console.log(error);
      }

      finally{
        setIsBuying(false);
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
                
                <button className="btn-merchantArea"disabled={item.isBought || moneyProp<item.price} onClick={()=>{handleBuyWeapon(item)}}> {item.isBought ? "Owned" : "Buy"} </button>
                
                
                </p>
                
                </div> );


            })}

            <div className="controls">
          
            <button className="btn-merchantArea" onClick={onReturn}>Return to Combat</button>
            <button className="btn-merchantArea" onClick={addMoney}>Debug-AddMoney</button>

            </div>


        </div>
    )



}



export default MerchantCard