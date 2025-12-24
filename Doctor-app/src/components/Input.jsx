import React from 'react'

function Input({type , name , id  , value , placeholder , onChange}) {
  return (
    < input type={type} 
    name = {name} 
    id={id} 
    value={value} 
    placeholder={placeholder} 
    onChange={onChange} />
  )
}

export default Input
