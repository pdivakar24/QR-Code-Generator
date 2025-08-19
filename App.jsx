import './App.css'
import './index.css'
import Navbar from './Navbar'
import Course  from './Course';
import Footer from './Footer';
import CourseList from './CourseList';
import { Student } from './components/Student';
import { UserCard } from './UserCard';
import {QRcodeGenerator} from './components/QRcodeGenerator'

function App() {

  return (
   <>
<QRcodeGenerator/>
   {/* <UserCard/>
        {/* <CourseList/>
        <Footer/>
        <Student Name="Divakar" Age={20} Married={false}/>
        <Student Name="Divakar" Age={20} Married={false}/>
        <Student Name="Divakar" Age={20} Married={false}/>
        <Student Name="Divakar" Age={20} Married={false}/>
        <Student Name="Divakar" Age={20} Married={false}/> */} 
    </>
   
  );
}

export default App
