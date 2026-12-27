import { useEffect } from "react";
import useFetch from "../hooks/useFetch";
import PageLoader from "../components/loaders/PageLoader";
import { Link } from "react-router-dom";
import Animate from "../components/Animations/Animate";
import TopNav from "../components/Navigations/TopNav";
import { ThemeContextProvider } from "../context/ThemeCountext";
import { useQuizDataContext } from "../context/QuizDataContext";


const Dashboard = () => {
   const { data, loading, get, setData } = useFetch()
   const { quizData, setDashboardData} = useQuizDataContext()

   useEffect(() => {

    // if data exists localy in the global state of the context, load it from there
    if(quizData.dashboard) setData(quizData.dashboard)
    // load the data from the server
    else get('/api/dashboard')

    
   }, [get])

   useEffect(() => {
    // once data is loaded from the server save it to our global state context
    setDashboardData(data)
   }, [data])
   

   if(loading) return <PageLoader/>
  return (
    <div className="min-h-screen flex flex-col bg-gray-800 font-sans transition-colors duration-200">
        <ThemeContextProvider>
            <TopNav/>
        </ThemeContextProvider>

  {/* Main Content */}
  <main className="flex-grow container mx-auto px-4 py-8">
    {/* Quiz Selection */}
    <section className="mb-10">
      <h2 className="text-2xl font-bold text-gray-300 mb-6">Popular Quizzes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.dashboard.quizzes.map(quiz => (
            <Animate key={quiz.id} type="bounceIn" duration="1000">
            <div   className="bg-gray-800 rounded-xl shadow-md overflow-hidden transition-transform hover:scale-105 border border-gray-700">
            <div className={`h-40 bg-gradient-to-r ${quiz.gradient} flex items-center justify-center`}>
              <span className="text-white text-2xl font-bold">{quiz.code}</span>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-300 mb-2">{quiz.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{quiz.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">{quiz.duration} min • {quiz.plays}</span>
                <Link to={`/app/quiz/${quiz.id}`} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors">
                  Start
                </Link>
              </div>
            </div>
          </div>
          </Animate>
        ))}
      </div>
    </section>

    {/* Active Quiz Section (Example) */}
    <section>
      <h2 className="text-2xl font-bold text-gray-300 mb-6">Continue Learning</h2>
      <div className="bg-gray-800 rounded-xl shadow-md p-6 border border-gray-700">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/3 mb-6 md:mb-0">
            <div className="w-24 h-24 mx-auto rounded-full bg-indigo-900 flex items-center justify-center">
              <span className="text-3xl font-bold text-white">5/10</span>
            </div>
          </div>
          <div className="md:w-2/3 md:pl-8">
            <h3 className="text-xl font-bold text-gray-300 mb-2">History Master</h3>
            <p className="text-gray-400 mb-4">You're halfway through! Complete the quiz to unlock the next level.</p>
            <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4">
              <div className="bg-indigo-600 h-2.5 rounded-full" style={{width: '50%'}}></div>
            </div>
            <div className="flex space-x-4">
              <button className="flex-grow px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors">
                Continue Quiz
              </button>
              <button className="px-4 py-3 border border-gray-600 text-gray-300 font-medium rounded-lg hover:bg-gray-700 transition-colors">
                Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  {/* Footer */}
  <footer className="bg-gray-800 border-t border-gray-700 py-6 px-6">
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-2 mb-4 md:mb-0">
          <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center">
            <span className="text-white text-sm font-bold">Q</span>
          </div>
          <span className="text-lg font-bold text-gray-300">Quizzy</span>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <a href="#" className="hover:text-indigo-600 transition-colors">About</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Help</a>
        </div>
        <div className="mt-4 md:mt-0 text-xs text-gray-400">
          © 2024 Quizzy. All rights reserved.
        </div>
      </div>
    </div>
  </footer>
</div>
  );
};

export default Dashboard;
