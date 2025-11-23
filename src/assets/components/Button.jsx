import React, { useState } from 'react'
import onimg from "../images/on.png"
import offimg from "../images/off.png"
import close from "../images/close.jpg"
import open from "../images/opens.jpg"


const Button = () => {

  const [light, setLight] = useState(true)

  const [door,setDoor]=useState(true)
  const [signal,setSignal]=useState(true)

  const lightswitch = () => {


    setLight(!light)
  }
const updating =()=>{

  setDoor(!door)

}

const Signal =()=>{

setSignal(!signal)

}


  return (
    <>

      <div className=" bg-blue-100  flex flex-col  justify-center items-center gap-2"  >
        {light ? <div>
          <img className=" p-10 w-150 flex flex-col  justify-center items-center " src={offimg} alt="" />
        </div> : <div>
          <img className=" p-10 w-150 flex flex-col  justify-center items-center " src={onimg} alt="" />
        </div>}

        <div>
          <div className='flex flex-col  justify-center items-center'>
            {light ? <button className="bg-amber-500  rounded-2xl text-black w-60 h-15  " onClick={lightswitch}>ON</button> : <button className="bg-amber-300  rounded-2xl text-black w-60 h-15  " onClick={lightswitch}>OFF</button>}

          </div>
        </div>
      </div>
      <section>
        <div>
<div className='flex flex-col  justify-center items-center mt-4'>
  <h1 className='text-xl font-bold'>Tap the door ,door opens</h1>
{door? <button className='w-50 h-10' onClick={updating}><img src={close} alt="" /></button>:<button className='w-50 h-10' onClick={updating}><img src={open} alt="" /></button>}
</div>
</div>
</section>

<section>
 
  <div className='flex flex-col  justify-center items-center mt-90'>

<h1 className='text-xl font-bold gap-3'>one step away from negativity,its positive vibes</h1>
{signal?<button className="bg-red-600  rounded-2xl text-black w-60 h-15  " onMouseOver={Signal}>Postive</button>:<button className="bg-green-500  rounded-2xl text-black w-60 h-15  " onClick={Signal}>Good Vibes</button>}


    
  </div>
 
</section>





    </>
  )
}

export default Button
