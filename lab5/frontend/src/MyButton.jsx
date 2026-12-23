import React from 'react'

const MyButton = () => {
  const handleClick = ()=>{
    alert("button clicked")
    click++;
    console.log("button clicked",click);
  }

  return (
    <div>
      <p>Click on the button</p>
      <h2>button clicked :{click}</h2>
      <button onClick={handleClick}>click me</button>
    </div>
  )
}

export default MyButton