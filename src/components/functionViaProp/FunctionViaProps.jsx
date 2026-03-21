import electionStyle from './FunctionViaProps.module.css';
import Candidate from './Candidate';




const FunctionViaProps = ({ election }) => {



  return (

    <>

      <h1>Functions via props</h1>

      <ul className={`${electionStyle.electionContainer} list-group`}>

        {election.map((p1) => (



          <Candidate key={p1} select={p1}
            VoteForElection={(event) => {
              console.log(`Vote is clicked for ${p1}`)

            }


            }>    </Candidate>



        ))}

      </ul>
    </>
  );
}


export default FunctionViaProps;