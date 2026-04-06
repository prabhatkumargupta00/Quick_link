import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import PageNotFound from './components/PageNotFound'

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen relative overflow-hidden flex flex-col">
        <div
          className="absolute inset-0 z-[-1] h-full w-full bg-transparent  bg-[linear-gradient(to_right,#80808012_2px,transparent_2px),linear-gradient(to_bottom,#80808012_2px,transparent_2px)] bg-size-[50px_50px]"
        > </div>



        <nav className="sticky rounded-3xl mt-2 mx-5 md:mx-30 lg:mx-50 px-10 top-0 z-50 bg-linear-to-br from-sky-800/50 to-indigo-800/50 backdrop-blur-xl border-b border-white/10 shadow-2xl">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-linear-to-tr from-indigo-500 to-purple-600 w-8 h-8 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <svg className='w-5 fill-amber-50 h-5' viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.11,15.39,8.23,19.27a2.52,2.52,0,0,1-3.5,0,2.47,2.47,0,0,1,0-3.5l3.88-3.88a1,1,0,1,0-1.42-1.42L3.31,14.36a4.48,4.48,0,0,0,6.33,6.33l3.89-3.88a1,1,0,0,0-1.42-1.42ZM20.69,3.31a4.49,4.49,0,0,0-6.33,0L10.47,7.19a1,1,0,1,0,1.42,1.42l3.88-3.88a2.52,2.52,0,0,1,3.5,0,2.47,2.47,0,0,1,0,3.5l-3.88,3.88a1,1,0,0,0,0,1.42,1,1,0,0,0,1.42,0l3.88-3.89A4.49,4.49,0,0,0,20.69,3.31ZM8.83,15.17a1,1,0,0,0,.71.29,1,1,0,0,0,.71-.29l4.92-4.92a1,1,0,1,0-1.42-1.42L8.83,13.75A1,1,0,0,0,8.83,15.17Z" /></svg>
              </div>
              <span className="text-xl font-bold tracking-tight bg-linear-to-r from-white to-white/70 bg-clip-text text-transparent group-hover:to-indigo-300 transition-colors">
                QuickLink
              </span>
            </Link>
          </div>
        </nav>

        <main className="container mx-auto px-4 py-12 grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </main>

        <footer className="py-8 text-center text-white/50 text-sm">
          <p>© {new Date().getFullYear()} QuickLink URL Shortener. Built by Prabhat</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App