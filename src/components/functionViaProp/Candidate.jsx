import myButtonStyle from './Candidate.module.css'

const Candidate = ({select , VoteForElection}) => {
 return (
 
             <>
              
                <li className='list-group-item'>{select}
                    
                <button 
                         className={`${myButtonStyle.voteButton} btn btn-success`} 
                         onClick={VoteForElection}
                         
                >Vote</button>   
                     
                </li>                               

             
             </>

    );
}



export default Candidate;