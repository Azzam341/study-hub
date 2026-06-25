import { useState } from "react";
import Pagination from "./pagination";
import {courses} from "../components/array"


function registerCourse()
{
 alert("Registered!")
}


function NonRegisteredCourses ()
{
    const [currentPage, setCurrentPage] = useState(3); //Number of pages
    // eslint-disable-next-line no-unused-vars
    const [CardsPerPage, setCardsPerPage] = useState(4);//Number of cards

    const lastCardIndex = CardsPerPage * currentPage; //last card on page
    const firstCardIndex = lastCardIndex - CardsPerPage;//first card on page

    const currentCards = courses.slice(firstCardIndex, lastCardIndex);//current array of cards
    return(
        <>
        
           { currentCards.map(courses => 
                { return(
                    <div key = {courses.id} className=" rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg transition-shadow">
                    <p className="text-xl font-bold text-gray-800 mb-4">Title: {courses.title}</p>
                    <p className="text-gray-600 mb-2">Credit Hours: {courses.credit_hrs}</p>
                    <p className="text-gray-600">Instructor: {courses.instructor}</p>


                    <button className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md 
                    hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75
                     transition-colors"
                     onClick={registerCourse}
                     >Register</button>
                    </div>
                )

                })
            }     
            
        <Pagination totalCards={courses.length} cardsPerPage={CardsPerPage}
        setCurrentPage={setCurrentPage} currentPage={currentPage}></Pagination>
    </> //total cards, how many in one page, current page, and method to change
    )



}

export default NonRegisteredCourses;