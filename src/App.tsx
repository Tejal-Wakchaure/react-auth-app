import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RegisterPage from './pages/register';
import LoginPage from './pages/login';
import ForgetPasswordPage from './pages/forgot-password';
import ResetPasswordPage from './pages/reset-password';
import VerifyEmailPage from './pages/verify-email';
import HomePage from './pages/home';
import DashboardPage from './pages/dashboard';
import {Toaster} from "react-hot-toast";

function App() {
  return (
    <div>
        <BrowserRouter>
          <Routes>
            {/*private routes */}
            <Route path='/dashboard' Component={DashboardPage}/>

            {/*public routes */}
            <Route path='/' Component={HomePage}/>
            <Route path='/register' Component={RegisterPage}/>
            <Route path='/login' Component={LoginPage}/>
            <Route path='/forgetPassword' Component={ForgetPasswordPage}/>
            <Route path='/resetPassword' Component={ResetPasswordPage}/>
            <Route path='/verifyEmail' Component={VerifyEmailPage}/>
          </Routes>
        </BrowserRouter>
        <Toaster/>
    </div>
  );
}

export default App
