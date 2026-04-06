import { Link } from 'react-router-dom';

const PageNotFound = () => {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 ">
            {/* Large 404 Backdrop */}
            <div className="relative mb-8 select-none pointer-events-none">
                <div className="text-[12rem] font-black text-white/20 tracking-tighter leading-none">
                    404
                </div>
                
            </div>
            <div className="space-y-4 max-w-md mx-auto">
                <h1 className="text-4xl font-black text-white tracking-tight">
                    Link <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500">Not Found</span>
                </h1>
                <p className="text-white/40 text-lg font-medium leading-relaxed">
                    This page does not exist.
                </p>
            </div>
            <Link 
                to="/" 
                className="mt-12 group flex items-center space-x-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-indigo-600/20 active:scale-95 border border-indigo-400/30"
            >
                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Back to home</span>
            </Link>

            
        </div>
    );
};

export default PageNotFound;