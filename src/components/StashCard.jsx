import React from "react"
import {useState,useEffect} from "react"



function StashCard({onReturn,soldItemMoney,inventoryMoney})
{

    const [stashData,setStashData] = useState([]);
    const [errorState,setErrorState] = useState("");
    const [isLoading,setIsLoading] = useState(false);


    useEffect(()=>{



    async function forStash()
    {

        try{
            //Loading State True
            setIsLoading(true);

            const response = await fetch("http://localhost:3001/stash");

            if(!response.ok)
            {
                throw new Error("fetch of stash failed");

            }

            const data = await response.json();

            setStashData(data);
            console.log(data);



        }catch(error)
        {
            setErrorState(error.message || "Something went wrong with fetching stash");

        }

        finally{
            setIsLoading(false);
        }


    }

      forStash();

        },[])



    async function onDropItem(item)
    {


        try
        {
        const response = await fetch(`http://localhost:3001/stash/${item.id}` , {method:"DELETE"})

        if(response.ok)
        {
            
            soldItemMoney(item.price);
            setStashData((prevData)=>prevData.filter((itemData)=>itemData.id!== item.id))

            
        }
        }

        catch(error)
        {

            setErrorState(error.message || "Something went wrong with deleting item from stash");

        }

        try{

        const updateRes = await fetch(`http://localhost:3001/merchantWeapons/${item.weaponID}`,{method:"PATCH",headers:{"Content-Type":"application/json"},
            body:JSON.stringify({isBought:false})})
            
            if(!updateRes.ok)
            {
                throw new Error("Something went wrong while updating");
            }

        }catch(error)
        {
            console.log(error);
        }



    }

    return(
        <>

            <div>

            <h2>Stash - Inventory</h2>
            <p>Current Money : {inventoryMoney}</p>

             {errorState&&<p>{errorState}</p>}

            {stashData.length===0 ? <p>Your Stash is empty ..</p> : <p></p>}
            {stashData.map((item)=>{


                return(
                
                
                <div className="stash-container" key={item.id}>
                
                <div className="items-card">
                  
                    
                    <p><span>{item.name}</span></p> <span><span>Damage : {item.damage}</span></span>
                    <p>Sell Worth : {item.price/2}</p> 
                    <br></br> 
                   
                </div>
                <div>
                 <button className="btn-sellStash" onClick={()=>onDropItem(item)}>Sell Item</button>
                 </div>
                </div> );
            })} 

            <button className="btn-sellStash" onClick={onReturn}>
                Return to combat
            </button>

            </div>
        </>
    )



}



export default StashCard