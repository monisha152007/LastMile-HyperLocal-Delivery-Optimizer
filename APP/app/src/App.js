// import HelloWorld from './components/HelloWorld';//------------>for default import 
// import {HelloWorld, HelloWorld2} from './components/HelloWorld';//--------->for named export 
//cant change the import name if it is named export but it can be done by "as" keyword
//import {HelloWorld as Hel} from "./components/HelloWorld";---->Hel-> first letter should be caps
import Parent from "./components/Parent";
import StudentList from "./components/HelloWorld";
import PropsFunction1 from "./components/HelloWorld";
import HelloWorld from "./components/HelloWorld";
import ConditionalRendering from "./components/HelloWorld";
import Css1 from "./components/CssConnect";
import OnClickCode1 from "./components/OnClick1";
import "./App.css";
function App() {
  const student=['Arun','Ram','Sam']
  return (
    <div className="App">

       {/* <HelloWorld></HelloWorld> 
       <PropsFunction1 ></PropsFunction1> */}
      {/* <StudentList student={student}/> */}
      {/* <ConditionalRendering/> */}
      {/* <Parent name='Monisha'/> */}
      {/* <Css1/> */}
      <OnClickCode1></OnClickCode1>
    </div>
  );
}
export default App;


{/* 
//in backend
//props{
// name:"mONISHA"} */}
