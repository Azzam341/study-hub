function CourseCard({ title="No course", credit_hrs="null", instructor="TBD" }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
                {title}
            </h2>

            <p className="text-gray-600 mb-2">
                <span className="font-semibold">Credit Hours:</span> {credit_hrs}
            </p>

            <p className="text-gray-600">
                <span className="font-semibold">Instructor:</span> {instructor}
            </p>
        </div>
    );
}

export default CourseCard;