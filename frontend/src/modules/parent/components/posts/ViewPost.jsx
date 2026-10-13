import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Edit3,
  MapPin,
  IndianRupee,
  BookOpen,
  Clock,
  UserCheck,
  Calendar,
  Users,
  Coins,
  Loader2,
  AlertCircle,
  Sparkles,
  GraduationCap
} from 'lucide-react';
import { getTuitionById } from '../../services/parentApi';

const ViewPost = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const response = await getTuitionById(postId);
        setPost(response?.data || response);
      } catch (err) {
        setError(err?.message || 'Failed to load post details');
      } finally {
        setLoading(false);
      }
    };

    if (postId) fetchPost();
  }, [postId]);

  const getStatusBadge = (status = '') => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200/80';
      case 'pending':
        return 'bg-amber-50 text-amber-700 border-amber-200/80';
      case 'closed':
        return 'bg-slate-100 text-slate-700 border-slate-200/80';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-slate-500 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
        <p className="text-sm font-medium">Fetching tuition details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center gap-3 p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center text-slate-500">
        Post not found.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6 bg-slate-50/50 min-h-screen">
      {/* Top Header & Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <Sparkles className="w-4 h-4 text-amber-500" /> Post ID: {post._id?.slice(-8)}
        </div>
      </div>

      {/* Primary Banner Header */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Class {post.studentClass} • {Array.isArray(post.subject) ? post.subject.join(", ") : post.subject}
            </h1>
            <span className={`px-3 py-1 text-xs font-semibold rounded-full border capitalize ${getStatusBadge(post.status)}`}>
              {post.status}
            </span>
          </div>
          <p className="text-sm text-slate-500 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-indigo-600" /> Board: <span className="font-medium text-slate-700">{post.board || 'N/A'}</span>
          </p>
        </div>

        <button
          onClick={() => navigate(`/parent/dashboard/posts/${post._id}/edit`)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl transition-all shadow-sm shadow-indigo-200 shrink-0"
        >
          <Edit3 className="w-4 h-4" /> Edit Post
        </button>
      </div>

      {/* Core Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
            <IndianRupee className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Monthly Budget</p>
            <p className="text-base font-bold text-slate-900">
              ₹{post.fee?.toLocaleString()}
            </p>
            {post.isNegotiable && <span className="text-[11px] font-medium text-indigo-600">Negotiable</span>}
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Applicants</p>
            <p className="text-base font-bold text-slate-900">{post.applicants?.length || 0} Tutors</p>
            <span className="text-[11px] text-slate-400">Received so far</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex items-center gap-3">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl shrink-0">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">FastCoins Spent</p>
            <p className="text-base font-bold text-slate-900">{post.fastCoins || 0}</p>
            <span className="text-[11px] text-slate-400">Boost tokens</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex items-center gap-3">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Target Start Date</p>
            <p className="text-base font-bold text-slate-900">
              {post.startDate ? new Date(post.startDate).toLocaleDateString() : 'Immediate'}
            </p>
            <span className="text-[11px] text-slate-400">Preferred</span>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2-Columns: Details & Description */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Detailed Preferences Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-5">
            <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
              Tuition Requirements
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <BookOpen className="w-5 h-5 text-indigo-600 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Teaching Mode</p>
                  <p className="text-sm font-semibold text-slate-900 capitalize">{post.teachingMode}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <UserCheck className="w-5 h-5 text-indigo-600 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Preferred Tutor Gender</p>
                  <p className="text-sm font-semibold text-slate-900 capitalize">{post.preferredTutorGender}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <Clock className="w-5 h-5 text-indigo-600 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Classes Frequency</p>
                  <p className="text-sm font-semibold text-slate-900">{post.classesPerWeek} days / week</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <Users className="w-5 h-5 text-indigo-600 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Students Count</p>
                  <p className="text-sm font-semibold text-slate-900">{post.numberOfStudents} Student(s)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Requirement Description */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
              Description & Notes
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50/80 p-4 rounded-xl border border-slate-100 whitespace-pre-line">
              {post.description || 'No additional description provided.'}
            </p>
          </div>
        </div>

        {/* Right 1-Column: Location & Metadata Sidebar */}
        <div className="space-y-6">
          
          {/* Location Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-semibold border-b border-slate-100 pb-3">
              <MapPin className="w-5 h-5 text-indigo-600" />
              <h2 className="text-sm uppercase tracking-wider">Location</h2>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">City</span>
                <span className="font-semibold text-slate-800">{post.address?.city || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">State</span>
                <span className="font-semibold text-slate-800">{post.address?.state || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Pincode</span>
                <span className="font-semibold text-slate-800">{post.address?.pincode || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Country</span>
                <span className="font-semibold text-slate-800">{post.address?.country || 'India'}</span>
              </div>
            </div>
          </div>

          {/* Audit Timestamp Card */}
          <div className="bg-slate-100/70 border border-slate-200/80 rounded-2xl p-5 text-xs text-slate-500 space-y-2">
            <div className="flex justify-between">
              <span>Created on:</span>
              <span className="font-medium text-slate-700">
                {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Last updated:</span>
              <span className="font-medium text-slate-700">
                {post.updatedAt ? new Date(post.updatedAt).toLocaleDateString() : 'N/A'}
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ViewPost;