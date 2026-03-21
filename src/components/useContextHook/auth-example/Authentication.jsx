import Navbar from "./Navbar";
import { AuthProvider } from "./AuthContext";


function Authentication() {
    
return (
<>
    <AuthProvider>
        <Navbar> </Navbar>
    </AuthProvider>

</>

)


}

export default Authentication;