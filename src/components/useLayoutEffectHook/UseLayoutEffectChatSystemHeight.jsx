import { useRef, useLayoutEffect } from "react"

function UseLayoutEffectChatSystemHeight() {
   
    const chatRef = useRef(null);

    useLayoutEffect(
        () => {
            const myBlock = chatRef.current

            myBlock.scrollTop = myBlock.scrollHeight;
        },[])
  
  
    return (
 
<>

    <div ref={chatRef} style={{
        width:'300px',
        height:'250px',
        border:'2px solid #ccc',
        overflowY:'scroll',
        background:'#ccc'

    }}>
        <p>Hello</p>
        <p>How are you</p>
        <p>Welcome to react</p>
        <p>Thanks..</p>
        <p>Hello</p>
        <p>How are you</p>
        <p>Welcome to react</p>
        <p>Thanks..</p>        <p>Hello</p>
        <p>How are you</p>
        <p>Welcome to react</p>
        <p>Thanks..</p>
    </div>



</>

)
}

export default UseLayoutEffectChatSystemHeight