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
            body{
            background-color:yellow;
            }

            h1{
            color:green;
            text-align:center;
            }
            
            `}
            </style>
            <h1>Hello World</h1>
            </div>

}
export default InternalCss;