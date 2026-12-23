// Event Listeners:

    // function demo(){
    //     alert("hi");
    // }

    // function out(){
    //     document.getElementById("Heading").innerText = ""
    // }

    // function handle(){
    //     document.getElementById("Heading").innerText = "Good evening"
    // }

    // function handleChange(event){
    //     console.log(event.target.value, event.target.name);
    // }

// Example Project:

let bankBalance = 0;
let amount = 0;

const handleAmount = (event) => {
  document.getElementById("error").innerText = "";
  amount = Number(event.target.value);
};

const handleDeposite = () => {
  if (amount != 0) {
    bankBalance += amount;

    document.getElementById("display").innerText = bankBalance;
  } else {
    document.getElementById("error").innerText = "Please Enter the amount";
  }
};

const handleWithdraw = () => {
  bankBalance -= amount;

  document.getElementById("display").innerText = bankBalance;
};
