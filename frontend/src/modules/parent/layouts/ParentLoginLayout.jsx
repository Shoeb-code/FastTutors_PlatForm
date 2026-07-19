// src/modules/parent/layouts/ParentLoginLayout.jsx
export default function ParentLoginLayout({ children }) {
  return (
    <section className="min-h-screen bg-[#fcfcfc] flex items-center justify-center p-4 md:p-8">
      {/* The Main "Canvas" Card */}
      <div className="w-full max-w-[1050px] bg-white rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-100 grid lg:grid-cols-2">
        
        {/* LEFT PANEL: Branding & Visual Hook */}
        <div className="hidden lg:flex flex-col p-12 bg-slate-950 border-r border-slate-100 justify-between">
          <div>
            <div className="flex items-center gap-2 text-slate-900 mb-8">
               <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">F</div>
               <span className="font-bold text-2xl text-amber-600 tracking-tight">FastTutors</span>
            </div>
            <h2 className="text-4xl font-black text-gray-700 leading-tight">
              Empower your child's <br/><span className="text-indigo-600">education.</span>
            </h2>
          </div>

          <div className="rounded-[24px] overflow-hidden shadow-2xl my-8">
             <img 
               src="https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop" 
               alt="Education" 
               className="h-[280px] w-full object-cover"
             />
          </div>

          <div className="flex gap-4">
             <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm text-sm font-medium text-slate-600">✅ Verified</div>
             <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm text-sm font-medium text-slate-600">⭐ Trusted</div>
          </div>
        </div>

        {/* RIGHT PANEL: Form Zone */}
        <div className="flex items-center justify-center p-4 lg:p-16 bg-white">
          <div className="w-full max-w-[400px]">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}