import { lazy, Suspense, useState } from "react"
import WithoutLazyLoading from "./WithoutLazyLoading"



const Post = lazy(() => import('./WithLazyLoading'))


function LazyLoadingAll() {
  const [showPost,setShowPost] = useState(false)
  const [myPost,setMypost] = useState(false)
  
  return (


<div>

<hr />

<h1>Lazy loading section start here.</h1>

<button onClick={() => setShowPost(true)}>Show post</button>
{showPost && <WithoutLazyLoading /> }


<button onClick={() => setMypost(true)}>Show post of lazy loading component</button>
{myPost && (
    <Suspense fallback={<p>Loading post......</p>}>
            <Post> </Post>
    </Suspense>
) }


</div>  

)
}

export default LazyLoadingAll