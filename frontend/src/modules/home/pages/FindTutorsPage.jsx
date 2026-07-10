// src/modules/tutors/pages/FindTutorsPage.jsx

import { useMemo, useState,useEffect } from "react";

import FindTutorsHero from "../components/findTutors/FindTutorsHero";
import TutorSearchBar from "../components/findTutors/TutorSearchBar";
import TutorFiltersSidebar from "../components/findTutors/TutorFiltersSidebar";
import TutorGrid from "../components/findTutors/TutorGrid";

// import { dummyTutors } from "../data/dummyTutors";
import { getAllTutorsApi } from "../service/tuitionApi";
import Pagination from "../components/findTutors/Pagination";

export default function FindTutorsPage() {
  
const [tutors,setTutors]=useState([]);
const [loading,setLoading]=useState(true);
const [pagination, setPagination] = useState({ page: 1,totalPages: 1,});

 const [searchTerm,setSearchTerm,] = useState("");
  const [selectedCity,setSelectedCity,] = useState("");

  const [filters,setFilters,] = useState({
    subject: "",
    teachingMode:"",
    rating: "",
    premium:false,
    maxPrice:2000,
  });

  const fetchTutors = async(page=1)=>{
    try{

        setLoading(true);
        const response = await getAllTutorsApi(page);
        setTutors(response.tutors);
        setPagination(response.pagination);

    } catch (error) {
      console.log(error);
    } finally{
       setLoading(false);
    }
}
useEffect(() => {
  fetchTutors();
}, []);

  /* ---------------- FILTER LOGIC ---------------- */
  const filteredTutors = useMemo(() => {

  return tutors.filter((tutor) => {
      const matchesSearch = !searchTerm ||
             tutor.userId?.name?.toLowerCase()
             .includes(searchTerm.toLowerCase()) ||
               tutor.subjects?.some((subject) => subject.toLowerCase()
                .includes(searchTerm.toLowerCase())
      );

    const matchesCity = !selectedCity ||
      tutor.location?.city === selectedCity;

    const matchesSubject = !filters.subject ||
      tutor.subjects?.includes(filters.subject);

    const matchesTeachingMode = !filters.teachingMode ||
      tutor.teachingModes?.includes(filters.teachingMode );

    const matchesRating = !filters.rating ||
               tutor.averageRating >= Number(filters.rating);

    const matchesPremium = !filters.premium || tutor.isVerified;
    const matchesPrice = tutor.pricing?.hourlyRate <= filters.maxPrice;

    return (
      matchesSearch &&
      matchesCity &&
      matchesSubject &&
      matchesTeachingMode &&
      matchesRating &&
      matchesPremium &&
      matchesPrice
    );
  });
}, [
  tutors,
  searchTerm,
  selectedCity,
  filters,
]);
   if (loading) {
      return (
        <div className="flex min-h-screen items-center justify-center">
           Loading tutors...
          </div>
  );
}
  return (
    <div className="min-h-screen bg-[#f8fafc]">

      <div className="mx-auto max-w-[1550px] space-y-8 p-4 md:p-6 lg:p-8">

        {/* HERO */}
        <FindTutorsHero />

        {/* SEARCH */}
        <TutorSearchBar 
          searchTerm={ searchTerm  }
          setSearchTerm={ setSearchTerm}
          selectedCity={ selectedCity }
          setSelectedCity={setSelectedCity}
        />

        {/* MAIN CONTENT */}
        <div className="grid gap-8 xl:grid-cols-[320px_1fr]">

          {/* SIDEBAR */}
          <aside className="xl:sticky xl:top-6 xl:h-fit">

            <TutorFiltersSidebar 
              filters={ filters }
              setFilters={ setFilters }
            />
          </aside>

          {/* RIGHT CONTENT */}
          <main>

            {/* RESULT COUNT */}
            <div className="mb-6 flex flex-col gap-3 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-2xl font-black text-slate-900">
                  Tutors Found
                </h2>

                <p className="mt-1 text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-black">
                    { filteredTutors.length }
                  </span>{" "}
                  tutors based on
                  your filters.
                </p>
              </div>

              {/* Active Filters */}
              <div className="flex flex-wrap gap-2">

                {filters.subject && (
                  <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                    { filters.subject }
                  </span>
                )}

                {selectedCity && (
                  <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                    { selectedCity }
                  </span>
                )}

                {filters.teachingMode && (
                  <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                    {filters.teachingMode }
                  </span>
                )}
              </div>
            </div>

            {/* GRID */}
            <TutorGrid
              tutors={filteredTutors}
            />

            <Pagination
            pagination={pagination}
            onPageChange={fetchTutors}
              />
          </main>
        </div>
      </div>
    </div>
  );
}