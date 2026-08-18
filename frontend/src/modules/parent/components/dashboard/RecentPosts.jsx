
import { useNavigate } from 'react-router-dom';
import { Eye, Edit3, MapPin, Calendar, Users } from 'lucide-react';

const RecentPosts = ({ posts = [], loading, error }) => {
  const navigate = useNavigate();

  const getStatusBadge = (status = '') => {
    const normalizedStatus = status.toLowerCase();
    switch (normalizedStatus) {
      case 'active':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'closed':
        return 'bg-slate-100 text-slate-700 border-slate-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (loading) return <div className="p-6 text-gray-500">Loading tuition posts...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div key={post._id} className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold text-gray-900">
                  Class {post.studentClass} - {post.subject} ({post.board})
                </h3>
                <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full border capitalize ${getStatusBadge(post.status)}`}>
                  {post.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-y-1 gap-x-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  {post.address?.city || 'N/A'}, {post.address?.state || ''}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-gray-400" />
                  {post.applicants?.length || 0} Applicants
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  {new Date(post.startDate).toLocaleDateString()}
                </span>
              </div>

              <div className="text-sm font-semibold text-indigo-600">
                ₹{post.fee?.toLocaleString()} / month {post.isNegotiable && '(Negotiable)'}
              </div>
            </div>

            <div className="flex items-center gap-2 border-t md:border-t-0 pt-3 md:pt-0">
              <button
                onClick={() => navigate(`/parent/dashboard/posts/${post._id}`)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <Eye className="w-4 h-4" /> View
              </button>
              <button
                onClick={() => navigate(`/parent/dashboard/posts/${post._id}/edit`)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
              >
                <Edit3 className="w-4 h-4" /> Edit
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentPosts;