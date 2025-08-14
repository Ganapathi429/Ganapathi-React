
/*
<div id="parent">
    <div id="child">
        <h1> h1 tag </h1>
    </div>
</div>
<div id="parent">
    <div id="child">
        <h1> h1 tag </h1>
        <h2> h2 tag </h2>
    </div>
</div>
<div id="parent">
    <div id="child1">
        <h1> h1 tag </h1>
        <h2> h2 tag </h2>
    </div>
    <div id="child2">
        <h1> h1 tag </h1>
        <div>  
        <p>P tag</p> 
        </div>
    </div>
</div>



*/

/*const header = React.createElement(
    "div",
    {id:"parent"},
    React.createElement(
        "div",
        {id:"child"},
        //React.createElement("h1",{},"h1 tag")
        [
            React.createElement("h1",{},"h1 tag"),
            React.createElement("h2",{},"h2 tag"),
        ]
        )
)*/

const header = React.createElement(
    "div",
    {id:"parent"},
    [React.createElement(
        "div",
        {id:"child1"},
        [
            React.createElement("h1",{},"h1 tag"),
            React.createElement("h2",{},"h2 tag")
        ]
        ),
    React.createElement(
        "div",
        {id:"child2"},
        [
            React.createElement("h1",{},"h1 tag"),
            React.createElement("h2",{},React.createElement("p",{},"P tag"))
        ]
        )]
    
)


/*const header = React.createElement(
    "h1",
    {id :"header",
     className : "newtest"
    },
    "Hello World React");*/
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(header);