import { useState } from "react";

function handleSubmit(event)
{
    event.preventDefault();
    alert("Form Submitted!")

}


function AddCourseForm ()
{
        const [formData, setFormData] = useState({title: "", credit_hrs: "", instructor: ""})
    return (
    <>
    <form onSubmit={handleSubmit}>
        

        <span>
        <label>Course Title: </label>
        <input type="text" value={formData.title} onChange={
            (event) => {setFormData({...formData, title: event.target.value})}}></input>
        </span>

        <span>
        <label>Credit Hours: </label>
        <input value={formData.credit_hrs} onChange={(event) => {setFormData({...formData , credit_hrs: event.target.value})}}></input>
        </span>

        <span>
        <label>Instructor: </label>
        <input value={formData.instructor} 
        onChange={
            (event) => {setFormData((formData) => 
                { 
                    return {...formData, instructor: event.target.value};
                }
            )}}
        ></input>
        </span>

        
        <button type="submit" onClick={handleSubmit}>Add Course</button>


        </form>


    </>)
}

export default AddCourseForm;