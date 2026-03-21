import { useState } from "react";

const LikeButton = () => {

    const [liked, setLiked] = useState(false)

    return (

        <>
            
            <hr />
            <h1>Like Button</h1>

            <button onClick={() => setLiked(!liked)}> 
                {liked ? '❤️ liked' : '🤍 like'}
            </button>


        </>


    )

};


export default LikeButton;