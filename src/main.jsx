import { createRoot } from 'react-dom/client'
// import Home  from "./Home.jsx";
// import toast, { Toaster } from 'react-hot-toast';
// import Contact  from "./Contact";
// import { Home, House,  } from 'lucide-react';
// import {LampDesk} from 'lucide-react';
// import Swal from 'sweetalert2';
import { BrowserRouter,Routes,Route} from "react-router";
import Home  from './Home.jsx';
import Contact from './Contact.jsx';
import About  from './About.jsx';

const root=createRoot(document.getElementById('root'));
root.render(
<BrowserRouter>
  <Routes>
    <Route path='/' element = {<Home/>}/>
    <Route path='/about' element = {<About/>}/>
    <Route path='/contact' element = {<Contact/>}/>
  </Routes>
</BrowserRouter>
);





// const path=window.location.pathname;

// console.log("Current Path:", path);

// if(path === "/"){
//   root.render(<Home/>);
// } else if (path === "/about"){
//   root.render(<About/>)
// } else if (path === "/contact") {
//   root.render(<Contact/>)
// } else {
//   root.render(<>404 Not Found</>);
// }




  
  //

// const root=createRoot(document.getElementById('root'));

// root.render(
// <div>
// <Contact/>
// <House style={{color:"red","height":"100px", "width":"100px"}} />
// <LampDesk/>

// <button onClick={()=>{
//     toast.success("This is a Success Toast")
    
// }}>Show Toast</button>
// <button onClick={()=>{
//    Swal.fire({
//   title: 'Error!',
//   text: 'Do you want to continue',
//   icon: 'error',
//   confirmButtonText: 'Cool'
// })
// }}> Show Error

// </button>
// <Toaster/>
// </div>
// )

