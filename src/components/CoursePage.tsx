import { useState } from 'react';
import CourseCard from './CourseCard';
import { Search, X } from 'lucide-react'; 

import { coursesData } from '../Data/data';

interface CoursesPageProps {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  setCurrentPage: React.Dispatch<React.SetStateAction<string>>;
  setSelectedCourse: React.Dispatch<React.SetStateAction<any>>; // Replace 'any' with your course type if available
}

const CoursesPage: React.FC<CoursesPageProps> = ({ searchQuery, setSearchQuery, setCurrentPage, setSelectedCourse }) => {
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [selectedSemester, setSelectedSemester] = useState<string | null>(null);

  const filteredCourses = coursesData.filter(course => 
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const level = ['200', '300', '400', '500']
  const semesters = ['1st Semester', '2nd Semester']

  // Helper function to determine semester (odd code = first, even = second)
  const getSemester = (courseCode: string) => {
    const lastDigit = parseInt(courseCode.split(' ')[1].slice(-1));
    return lastDigit % 2 === 1 ? '1st Semester' : '2nd Semester';
  }

  const levelFilter = level.map((lvl) => (
    <div 
      key={lvl} 
      id={lvl} 
      onClick={() => setSelectedLevel(Number(lvl))}
      className={`px-3 py-2 rounded-lg cursor-pointer border text-sm transition-colors ${
        selectedLevel === Number(lvl) 
          ? 'bg-blue-600 text-white border-blue-600' 
          : 'border-gray-300 hover:bg-gray-200 focus:bg-gray-200'
      }`}
    >
      <p>{lvl}</p>
    </div>
  ))

  const semesterFilter = semesters.map((sem) => (
    <div 
      key={sem} 
      onClick={() => setSelectedSemester(selectedSemester === sem ? null : sem)}
      className={`px-3 py-2 rounded-lg cursor-pointer border text-sm transition-colors ${
        selectedSemester === sem 
          ? 'bg-green-600 text-white border-green-600' 
          : 'border-gray-300 hover:bg-gray-200 focus:bg-gray-200'
      }`}
    >
      <p>{sem}</p>
    </div>
  ))

  const displayedCourses = filteredCourses.filter(course => {
    const matchLevel = !selectedLevel || course.level === selectedLevel;
    const matchSemester = !selectedSemester || getSemester(course.code) === selectedSemester;
    return matchLevel && matchSemester;
  });

  const clearFilters = () => {
    setSelectedLevel(null);
    setSelectedSemester(null);
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">All Courses</h1>
        
        <div className="mb-8 flex flex-col lg:flex-row lg:gap-4 lg:items-center">
          <div className="relative w-full lg:max-w-md mb-4 lg:mb-0">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses by name or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2 items-center lg:flex-nowrap">
            <div className="flex flex-wrap gap-2">
              {levelFilter}
            </div>
            <div className="flex flex-wrap gap-2">
              {semesterFilter}
            </div>
            {(selectedLevel || selectedSemester) && (
              <button
                onClick={clearFilters}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                title="Clear all filters"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedCourses.map((course: any) => (
            <CourseCard 
              key={String(course.id)} 
              course={course} 
              onClick={() => { 
                setSelectedCourse(course); 
                setCurrentPage('course-detail'); 
              }} 
            />
          ))}
        </div>

        {displayedCourses.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <Search className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-xl">No courses found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursesPage