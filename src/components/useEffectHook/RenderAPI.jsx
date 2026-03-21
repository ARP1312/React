import { useState,useEffect } from "react";
import mystyle from './RenderAPI.module.css';

function RenderAPI() {
  
    const [users,setUsers] = useState([]);

    useEffect(() => {

        fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(json => setUsers(json))

    },[])


  return (
    <>

     <h1>Render API using useEffect</h1>



      <table border="1" className={mystyle.useeffecttable}>
        <thead>
          <tr>
            <th className={mystyle.usetd}>ID</th>
            <th className={mystyle.usetd}>Name</th>
            <th className={mystyle.usetd}>Username</th>            
            <th className={mystyle.usetd}>Email</th>
            <th className={mystyle.usetd}>street</th>
            <th className={mystyle.usetd}>suite</th>
            <th className={mystyle.usetd}>city</th>
            <th className={mystyle.usetd}>zipcode</th>
            <th className={mystyle.usetd}>latitude</th>
            <th className={mystyle.usetd}>longitude</th>

          </tr>
        </thead>

        <tbody >
          {users.map((e) => (
            <tr key={e.id}>
              <td className={mystyle.usetd}>{e.id}</td>
              <td className={mystyle.usetd}>{e.name}</td>
              <td className={mystyle.usetd}>{e.username}</td>
              <td className={mystyle.usetd}>{e.email}</td>
              <td className={mystyle.usetd}>{e.address['street']}</td>
              <td className={mystyle.usetd}>{e.address['suite']}</td>
              <td className={mystyle.usetd}>{e.address['city']}</td>
              <td className={mystyle.usetd}>{e.address['zipcode']}</td>
              <td className={mystyle.usetd}>{e.address['geo'] ['lat']}</td>
              <td className={mystyle.usetd}>{e.address['geo'] ['lng']}</td>


            </tr>
          ))}
        </tbody>
      </table>

    
    </>
  )
}

export default RenderAPI