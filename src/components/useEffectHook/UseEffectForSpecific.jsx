import { useState, useEffect, useRef } from "react";

function UseEffectForSpecific() {

  const [count3, setCount3] = useState(0);
  const [name, setName] = useState("");
  const inputRef = useRef("");

  useEffect(() => {
    console.log("component change only for name");

    
  }, [name]);

  const handleEnter = () => {
    setName(inputRef.current.value);
  };

  return (
    <>
      <label>Name : </label>
      <input type="text" ref={inputRef} />

      <button onClick={handleEnter}>Enter</button>

      <h1>Count: {count3}</h1>

      <button onClick={() => setCount3(count3 + 1)}>
        Increment
      </button>
    </>
  );
}

export default UseEffectForSpecific;