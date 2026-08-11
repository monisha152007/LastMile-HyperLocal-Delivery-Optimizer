// import HelloWorld from './components/HelloWorld';//------------>for default import 
// import {HelloWorld, HelloWorld2} from './components/HelloWorld';//--------->for named export 
//cant change the import name if it is named export but it can be done by "as" keyword
//import {HelloWorld as hel} from "./components/HelloWorld";


import HelloWorld from "./components/HelloWorld";

function App() {
  return (
    <div className="App">
      <HelloWorld></HelloWorld>
    </div>
  );
}
export default App;




