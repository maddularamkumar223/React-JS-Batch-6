import React, { useContext } from 'react'
import { messageContext } from '../context/MessageProvider'

const Child1 = () => {
    let {message} = useContext(messageContext)
  return (
    <div>{message}</div>
  )
}

export default Child1