//Normal Function
function greet() {
  console.log("Hello!!! Good Morning!!!");
}

//calling the normal function on button click
document.getElementById("btnNF").addEventListener("click", greet);

//Function with Parameter
function greetWithName(name) {
  console.log("Hello!!! Good Morning!!!" + name);
}

//calling the normal function on button click
document.getElementById("btnFP").addEventListener("click", function () {
  greetWithName("Shivam");
});

//Function with Return Value
function add(a, b) {
  return (result = a + b);
}

//Calling on the button click
document.getElementById("btnFR").addEventListener("click", function () {
  debugger;
  let result = add(22, 10);
  console.log("Addition: " + result);
});

//Anonymous Function
{
  document.getElementById("btnAF").addEventListener("click", function () {
    console.log("This is anonymous function!!!");
  });
}

//Arrow Function
{
  let x = (a, b) => a + b;

  document.getElementById("btnAAF").addEventListener("click", function () {
    let arrowAdd = (a, b) => a + b;
    console.log("Arrow function uses: " + arrowAdd(3, 5));
  });
}

//setTimeout() && clearTimeout()
{
  let id;
  document.getElementById("btnST").addEventListener("click", function () {
    alert("Set Timeout is Involked!!!");
    id = setTimeout(() => {
      alert("Welcome...!!!");
    }, 3000);
  });

  document.getElementById("btnCT").addEventListener("click", function () {
    debugger;
    if (id != null) {
      clearTimeout(id);
      alert("Set Timeout is Cleared!!!");
    } else {
      alert("Set Timeout is Not Inolved Yet!!!");
    }
  });
}

//setInterval() && clearInterval()
{
  let id;
  document.getElementById("btnSI").addEventListener("click", function () {
    alert("Set Interval is Involked!!!");
    id = setTimeout(() => {
      alert("Welcome...!!!");
    }, 2000);
  });

  document.getElementById("btnCI").addEventListener("click", function () {
    debugger;
    if (id != null) {
      clearTimeout(id);
      alert("Set Interval is Cleared!!!");
    } else {
      alert("Set Interval is Not Inolked Yet!!!");
    }
  });
}

//callBack()
{
  function greetCallBack(name, callBack) {
    alert("Hii, " + name);
    callBack(name);
  }

  function bye(name) {
    alert("Bye, " + name);
  }

  document.getElementById("btnCF").addEventListener("click", function () {
    debugger;
    console.log("This is callback function!!!");
    greetCallBack("Shivam", bye);
  });
}

//map()
{
  //price array
  let array = [1000, 2000, 4000, 5000];

  document.getElementById("btnMF").addEventListener("click", function () {
    debugger;
    // discounted price array
    let disCountedArray = array.map((price) => price - price * 0.2);
    alert(
      "Price array: " +
        array +
        "\nDiscounted Price array of 20%: " +
        disCountedArray,
    );
  });
}
