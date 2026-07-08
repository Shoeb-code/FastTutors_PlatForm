import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate,} from "react-router-dom";

import { GraduationCap,ChevronDown,LayoutDashboard,BookOpen,MessageCircle,CalendarDays, Coins,Settings,LogOut, Bell,UserCheck} from "lucide-react";

import { motion,AnimatePresence,} from "framer-motion";

// import auth context/store
import { useAuth } from "../../context/AuthContext.jsx";

export default function Navbar() {
  const navigate = useNavigate();
  const {user,isAuthenticated,logoutUser,} = useAuth();
  const [open, setOpen] = useState(false);
  const [loginDrawerOpen,setLoginDrawerOpen] = useState(false);
  const [profileOpen,setProfileOpen,] = useState(false);
  const [scrolled,setScrolled,] = useState(false);

  useEffect(() => {
    const handleScroll =() => { 
      setScrolled( window.scrollY > 20);
      };

    window.addEventListener("scroll",handleScroll);
    return () =>window.removeEventListener("scroll", handleScroll); }, []);

  // Role Based Links
  const tutorLinks = [

   {
      name:"Home",
      path: "/",
    },

    {
      name: "Dashboard",
      path: "/tutor/dashboard",
      icon:LayoutDashboard,
    },
    {
      name: "Recent Tuitions",
      path: "/recent-tuitions",
    },
    {
      name: "Applied Tuitions",
      path: "/tutors/applied-tuitions",
      icon:BookOpen,
    },
  ];

  const parentLinks = [
    {
      name: "Dashboard",
      path: "/parent/dashboard",
      icon:LayoutDashboard,
    },
    {
      name: "Recent Tuitions",
      path: "/recent-tuitions",
    },
    {
      name: "My-Tuitions",
      path: "/parent/posts",
      icon:BookOpen,
    },

   {
      name: "Find Tutors",
      path:"/find-tutors",
    },

  ];

  const publicLinks = [
    {
      name:"Home",
      path: "/",
    },
    {
      name: "Recent Tuitions",
      path: "/recent-tuitions",
    },
    {
      name: "Find Tutors",
      path:"/find-tutors",
    },

    {
      name: "Become Tutor",
      path: "/become-tutor",
    },
    {
      name: "Post  Tuition",
      path: "/post-tuition",
    },

    {
      name:"About",
      path: "/about",
    },
  ];

  const navLinks = ! isAuthenticated ? publicLinks : user?.role === "tutor"
    ? tutorLinks
    : user?.role === "parent"
    ? parentLinks
    : publicLinks;

  const handleLogout =() => {
     logoutUser();
     navigate("/");
    };

  return (
  <>
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-2xl"
          : "bg-white/70 backdrop-blur-xl "
      }`}
    >
      <div className={`mx-auto flex h-20 max-w-[1500px] items-center justify-between px-4 md:px-6  `}>

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg">
            <GraduationCap
              size={24}
              className="text-white"
            />
          </div>

          <div>
            <h1 className="text-xl font-black text-slate-900">
              FastTutors
            </h1>

            <p className="text-xs text-slate-500">
              Premium Learning
            </p>
          </div>
        </Link>

        {/* Nav */}
        <nav className={`hidden items-center gap-2 rounded-2xl border border-slate-200  ${user?.role=== "parent"? "bg-gray-200 ": user?.role=== "tutor"? "bg-blue-100" : "bg-white"} px-3 py-2 shadow-sm md:flex `}>
          {navLinks.map(
            (link) => (
              <NavLink
                key={ link.name }
                to={ link.path }
                className={({isActive,}) =>
                  `rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-slate-900 text-white border-2 border-blue-600"
                      : "text-slate-600 hover:bg-slate-100"
                  }`
                }
              >
                { link.name }
              </NavLink>
            )
          )}
        </nav>

        {/* RIGHT */}
        {!isAuthenticated ? (
          <div className="hidden items-center gap-3 md:flex">
            <button
             onClick={() => setLoginDrawerOpen(true)}
              className="rounded-2xl border border-slate-200 px-5 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                       Login
                </button>

            <Link
              to="/tutor-register"
              className="rounded-2xl bg-slate-900 px-6 py-2.5 font-semibold text-white"
            >
              Get Started
            </Link>
          </div>
        ) : (
          <div className="hidden items-center gap-4 md:flex">

            {/* Coins */}
            {user?.role==="tutor" && (
         <div className="flex items-center gap-2 rounded-2xl bg-amber-50 px-4 py-3 font-semibold text-amber-700">
            <Coins size={18} />
             <span>{user?.fastCoins ?? 0}</span>
                 </div> )}
            

            {/* Notification */}
            <button className="relative rounded-2xl border border-slate-200 p-3 hover:bg-slate-100">
              <Bell
                size={20}
              />

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() =>setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
              >
                <img
                  src={ user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}`}
                  alt="profile"
                  className="h-11 w-11 rounded-xl object-cover"
                />

                <div className="text-left">
                  <h4 className="font-semibold text-slate-900">
                    { user?.name }
                  </h4>

                  <p className="text-xs text-slate-500 capitalize">
                    { user?.role }
                  </p>
                </div>

                <ChevronDown
                  size={18}
                />
              </button>

              {/* Dropdown */}
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{opacity: 0,y: 10,}}
                    animate={{opacity: 1,y: 0,}}
                    exit={{opacity: 0, y: 10, }}

                    className="absolute right-0 mt-3 w-64 rounded-[28px] border border-slate-200 bg-white p-3 shadow-2xl"
                  >
                   <Link
                        to={ user?.role === "parent" ?
                             "/parent/profile" : "/tutor/edit-profile" }

                        className="flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-slate-100" >
                            <Settings size={18} />
                                 My Profile
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-red-500 hover:bg-red-50"
                    >
                      <LogOut
                        size={18}
                      />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </header>


<AnimatePresence>
{loginDrawerOpen && (
  <>
    {/* Overlay */}
    <motion.div
      initial={{opacity: 0,}}
      animate={{ opacity: 1,}}
      exit={{ opacity: 0, }}
      onClick={() =>setLoginDrawerOpen(false) }
      className="fixed inset-0 z-[9998] bg-black/50 backdrop-blur-sm"
    />

    {/* Drawer */}
    <motion.div
      initial={{ y: "100%",}}
      animate={{ y: 0,}}
      exit={{y: "100%",}}
      transition={{
        type: "spring",
        damping: 28,
        stiffness: 220,
      }}
      className="fixed bottom-0 left-0 right-0 z-[9999] rounded-t-[40px] bg-white shadow-[0_-20px_60px_rgba(0,0,0,0.15)]"
    >

      <div className="mx-auto max-w-2xl p-6 md:p-8">

        {/* HANDLE */}
        <div className="mx-auto mb-6 h-1.5 w-20 rounded-full bg-slate-300" />

        {/* HEADER */}
        <div className="text-center">

          <h2 className="text-3xl font-black text-slate-900">
            Welcome Back
          </h2>

          <p className="mt-2 text-slate-500">
            Choose how you want to login
          </p>
        </div>

        {/* OPTIONS */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">

          {/* Tutor */}
          <motion.button
            whileHover={{ y: -4, }}
            whileTap={{ scale: 0.98, }}
            onClick={() => {
              setLoginDrawerOpen(false);
              navigate("/login");
            }}
            className="rounded-[30px] border border-slate-200 bg-slate-50 p-6 text-left transition hover:border-slate-300 hover:bg-slate-100"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-slate-900 text-white">

              <GraduationCap
                size={26}
              />
            </div>

            <h3 className="mt-5 text-xl font-black text-slate-900">
              Login as Tutor
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Access dashboard,
              students and tuition requests.
            </p>
          </motion.button>

          {/* Parent */}
          <motion.button
            whileHover={{ y: -4, }}
            whileTap={{ scale: 0.98,}}
            onClick={() => {
              setLoginDrawerOpen(false);
              navigate("/parent-login");
            }}
            className="rounded-[30px] border border-slate-200 bg-slate-50 p-6 text-left transition hover:border-slate-300 hover:bg-slate-100"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-emerald-600 text-white">

              <UserCheck
                size={26}
              />
            </div>

            <h3 className="mt-5 text-xl font-black text-slate-900">
              Login as Parent
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Manage tuition requests  and tutor responses.
            </p>
          </motion.button>
        </div>

        {/* Cancel */}
        <button
          onClick={() => setLoginDrawerOpen(false) }
          className="mt-6 w-full rounded-[24px] border border-slate-200 py-4 font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          Cancel
        </button>
      </div>
    </motion.div>
  </>
)}
</AnimatePresence>
     </>
  );
}