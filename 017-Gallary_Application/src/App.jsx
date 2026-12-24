import React, { useState } from "react";
import axios from "axios";

const App = () => {

  const [userData, setUserData] = useState([])

  const getData = async () =>{

    const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=10')
    
    setUserData(response.data);
    
  }

  let printUserData = "No Data Avaliable.."

  if(userData.length > 0)
    printUserData = userData.map((elem,idx)=>{
        return <div className="h-40 w-44 bg-amber-300">
          <img className="h-40 w-full" src={elem.download_url} alt="" />
        </div>
    })

  return (
    <div className="bg-black h-screen p-4 text-white">
      <button 
      onClick={getData}
      className="bg-green-400 p-2 rounded-md active:scale-95">
        Get Data
      </button>
      <div className="flex flex-wrap gap-4" >
    {printUserData}
      </div>
    </div>
  );
};

export default App;
