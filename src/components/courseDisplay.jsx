import CourseCard from "./courseCard"
import NonRegisteredCourses from "./nonRegisteredCourses"
function CourseDisplay() 
{
    return (
        <>
        <h1>Registered Courses</h1>
        <div className="grid grid-cols-2 gap-2">
            <CourseCard title={"Programming Fundementals"} credit_hrs={4} instructor={"Dr. Aksam Inftikhar"}></CourseCard>
            <CourseCard title={"Object Oriented Programming"} credit_hrs={4} instructor={"Mr. Zaheer Ahmad Gondal"}></CourseCard>
            <CourseCard title={"Object Oriented Programming"} credit_hrs={4} instructor={"Mr. Zaheer Ahmad Gondal"}></CourseCard>
            <CourseCard></CourseCard>
        </div>

        <h2>Non-Registered Courses</h2>
        <div className="grid grid-cols-2 gap-2">
            <NonRegisteredCourses></NonRegisteredCourses>
        </div>

        </>
    )

}

export default CourseDisplay