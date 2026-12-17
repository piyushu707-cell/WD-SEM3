import React, { useContext } from 'react'
import {contextInfo, createInfo} from '../Home'

const C = () => {
    const info=useContext(contextInfo);
  return (
    <div>
        <h2>Home Component</h2>
        <h2>Information:{infoObj.info}</h2>
        <button className='btn btn-primary' onClick={()=>infoObj.setInfo("New info")}>
            Change Info
        </button>
        <A/>
    </div>
  )
}

export default C