//console.log("Welcome, to the JavaScript World!");

//Change Text Content
document.getElementById("btnText").addEventListener("click", function() {
    document.getElementById("demo").textContent = "Hello, World!";
});

//Change text color
document.getElementById("btnColor").addEventListener("click", function() {
    document.getElementById("myDiv");
    myDiv.style.color = "blue";
    
});
//Show and Hide Div
document.getElementById("btnHide").addEventListener("click", function()  {
    document.getElementById("myDiv").style.display = "none";
});

document.getElementById("btnShow").addEventListener("click", function()  {
    document.getElementById("myDiv").style.display = "block";
});

document.getElementById("btnImage").addEventListener("click", function()  {
    const img = document.getElementById("myImages");
    img.src = img.src.includes("") ? 
    "" : "";  
});

document.getElementById("btnAlert").addEventListener("click", function()  {
    alert("Wsup!! Holy Father") 
});


