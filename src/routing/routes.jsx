import { createBrowserRouter, redirect } from "react-router-dom";

import NotFountPage from "../pages/NotFoundPage"
import Auth from "../pages/Auth";
import Quiz from "../pages/Quiz";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ErrorPage from "../pages/ErrorPage"
import Dashboard from "../pages/Dashboard";
import _fetch from "../services/_fetch";
import Question from "../pages/Question";
import QuizResults from "../pages/QuizResults";

export const routes = createBrowserRouter([
  {
    path: "/",
    loader: () => redirect('/app/dashboard')
  },

  // AUTH
  {
    path: '/auth',
    element: <Auth/>,
    children: [
      {
        path: "login",
        element: <Login/>,
        errorElement: <ErrorPage/>
      },
      {
        path: "register",
        element: <Register/>,
        errorElement: <ErrorPage/>
      }
    ]
  },

  // APP
  {
    path: "/app",
    element: <Quiz/>,
    children: [
      {
        path: "dashboard",
        element: <Dashboard/>, 
        errorElement: <ErrorPage/>
      }, 
      {
        path: "quiz/:id",
        errorElement: <ErrorPage/>,
        loader: async ({params}) => {
        
          const response = _fetch('/api/all_quiz_questions', {
            method: 'POST',
            body: JSON.stringify({quizId: params.id})
          }).then(res => res.json())
          .then(data => data.data)

          const questions = await response;

          const firstUnfinshedQuestion = questions.find(question => !question.question.done)

          if(firstUnfinshedQuestion) {
            return redirect(`/app/quiz/${params.id}/${firstUnfinshedQuestion.id}`)
          }else {
            return redirect(`/app/quiz/${params.id}/results`)
          }
        }
      }, 
      {
        path: "quiz/:id/:questionId",
        element: <Question/>,
        errorElement: <ErrorPage/>,
        HydrateFallback: () => <div>Loading...</div>,
        loader: async ({params}) => {

          const response = _fetch('/api/question', {
            method: "POST",
            body: JSON.stringify({id: params.questionId, quizId: params.id})
          }).then( res => res.json())
          .then(data => data.activeQuestions)

          const question = await response;

          return question;
        }
      },
      {
        path: "quiz/:id/results",
        element: <QuizResults/>,
        errorElement: <ErrorPage/>,
      },
    ]
  },

  // PUBLIC
  //.....

  {
    path: "*",
    element: <NotFountPage/>
  }
])