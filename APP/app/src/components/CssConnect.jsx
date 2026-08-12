// function Css1(){
//     document.body.style.background="lightblue"
//     return(<h1 style={{color: 'purple'}}>Hello World</h1>)
// }

// export default Css1;
// ? Internal CSS
function InternalCss()
{
    return <div>
        <style>
            {`
            body{background-color:yellow;}`
            }</style></div>

}
export default InternalCss;