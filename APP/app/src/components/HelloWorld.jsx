import {component} from 'react';
class HelloWorld extends Component{
    render(){
        const msg=<h1>Hello World to all</h1>
        return <div>{msg}</div>
    }
}
export default HelloWorld;