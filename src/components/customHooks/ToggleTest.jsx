import useToggle from "../../hooks/useToggle"



function ToggleTest() {
  
  const [isOpen, toggleStart] = useToggle()
  const [test1, toggletest2] = useToggle()

  
  return (
<>


  <button onClick={toggleStart}>Toggle</button>
  {isOpen && <p>Hello world this is make using custom hooks</p> }

<br />
   <button onClick={toggletest2}>Toggle test</button>
  {test1 && <p>I love to play football</p> } 


</>

)
}

export default ToggleTest