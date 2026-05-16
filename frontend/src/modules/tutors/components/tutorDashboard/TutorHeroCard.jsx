export default function TutorHeroCard({ tutor = {} }) {
    return (
      <div className="overflow-hidden rounded-[40px] bg-gradient-to-r from-black via-gray-900 to-black p-8 text-white shadow-xl">
        <p className="text-white/80">
          Welcome back 👋
        </p>
  
        <h1 className="mt-2 text-4xl font-bold">
          {tutor.name}
        </h1>
  
        <p className="mt-3 max-w-2xl text-white/80">
          Manage your teaching profile, students, availability, and grow your tutoring career with FastTutors.
        </p>
      </div>
    );
  }