import {useState} from "react"
function handleSubmit(event)
{
    event.preventDefault();
    alert("Form Submitted!")
}

function CourseRegistrationForm()
{

    const [formData, setFormData] = useState({name: "", reg_no: "",email: "", section: ""})

    return (
        <form onSubmit={handleSubmit}>
        
        <span>
        <label>Name: </label>
        <input type="text" value={formData.name} onChange={
            (event) => {setFormData({...formData, name: event.target.value})}} placeholder="Enter your full name" ></input>
        </span>

        <span>
        <label>Registration Number: </label>
        <input value={formData.reg_no} onChange={(event) => {setFormData({...formData , reg_no: event.target.value})}}></input>
        </span>

        <span>
        <label>Univeristy Email: </label>
        <input value={formData.email} 
        onChange={
            (event) => {setFormData((formData) => 
                { 
                    return {...formData, email: event.target.value};
                }
            )}}
        ></input>
        </span>

        <span>
        <label>Section: </label>
        <input value={formData.section} onChange=
        {
            (event)  =>  {
                setFormData((formData) =>
                { return{
                 ...formData,
                 section: event.target.value   
                }
                })
            }
        }></input>
        </span>
        
        <button type="submit">Submit</button>


        </form>
    )
}

export default CourseRegistrationForm;