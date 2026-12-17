import React from 'react'

const MyButton = () => {
  return (
    <div>
        <button className='btn btn-primary' onClick={getMsg}>Click Me</button>
    </div>
  )
}

export default React.useMemo(MyButton)