import SimpleForm from "./SimpleForm";
import myStyle from "./FormHandling.module.css"
import MultipleFormHandling from "./MultipleFormHandling";
import AdvancedFormHandling from "./AdvancedFormHandling";
import UncontrolledForm from "./UncontrolledForm";
import BasicValidationForm from "./BasicValidationForm";

const FormHandling = () => {

    return (
      
   <>
   <div className={myStyle.mydesign}>

            <SimpleForm> </SimpleForm>
    </div>


    <div className={myStyle.mydesign}>

            <MultipleFormHandling> </MultipleFormHandling>
    </div>

    <div className={myStyle.mydesign}>
 
         <AdvancedFormHandling> </AdvancedFormHandling>

    </div>



    <div className={myStyle.mydesign}>
   
             <UncontrolledForm></UncontrolledForm>
 
    </div>


    <div className={myStyle.mydesign}>
   
            <BasicValidationForm></BasicValidationForm>
 
    </div>
   </>   



    )

}


export default FormHandling;