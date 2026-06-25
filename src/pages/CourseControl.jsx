import { useState } from "react";
import { courses } from "../components/array";
import AddCourseForm from "../components/addCourseForm";
function CourseControl() {
    const [currentCourse, setCourse] = useState(courses);

    return (
        <>  
        <AddCourseForm></AddCourseForm>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
            {currentCourse.map((course) => {
                return (
                    <div
                        key={course.id}
                        className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow"
                    >
                        <h2 className="text-xl font-bold text-gray-800 mb-4">
                            {course.title}
                        </h2>

                        <p className="text-gray-600 mb-2">
                            <span className="font-semibold">
                                Credit Hours:
                            </span>{" "}
                            {course.credit_hrs}
                        </p>

                        <p className="text-gray-600 mb-4">
                            <span className="font-semibold">
                                Instructor:
                            </span>{" "}
                            {course.instructor}
                        </p>

                        <button
                            onClick={() =>
                                setCourse(prevCourse =>
                                    prevCourse.filter(
                                        c => c.id !== course.id
                                    )
                                )
                            }
                            className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition-colors"
                        >
                            Remove
                        </button>
                    </div>
                );
            })}
        </div>
    </>);
}

export default CourseControl;