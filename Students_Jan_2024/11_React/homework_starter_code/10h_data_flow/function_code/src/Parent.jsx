import { useState } from 'react'
import Child from './Child'

function Parent(){
  
  {/* how would you add state here, with a "name" property? */}

  return (
    <div>
      <h1>Hello {name}</h1>
      <Child />
    </div>
  )
}

export default Parent;