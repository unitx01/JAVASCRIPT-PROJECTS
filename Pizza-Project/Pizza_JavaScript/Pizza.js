// ===== STEP 1: Figure out the pizza size and its price =====
function getReceipt() {
    // This initializes our string so it can get passed from
    // function to function, growing line by line into a full receipt
    var text1 = "<h3>You Ordered:</h3>";
    var runningTotal = 0;   // running total cost of the order
    var sizeTotal = 0;      // cost of the chosen size

    // Grab every radio button with class="size"
    var sizeArray = document.getElementsByClassName("size");

    // Loop through them to find the one that's checked
    for (var i = 0; i < sizeArray.length; i++) {
        if (sizeArray[i].checked) {
            var selectedSize = sizeArray[i].value;     // save the size name
            text1 = text1+selectedSize+"<br>";         // add it to the receipt
        }
    }

    // Set the price based on which size was picked
    if (selectedSize === "Personal Pizza") {
        sizeTotal = 6;
    } else if (selectedSize === "Medium Pizza") {
        sizeTotal = 10;
    } else if (selectedSize === "Large Pizza") {
        sizeTotal = 14;
    } else if (selectedSize === "Extra Large Pizza") {
        sizeTotal = 16;
    } else if (selectedSize === "Hugh Mungus Pizza") {
        sizeTotal = 20;
    }

    // Start the running total with the size price
    runningTotal = sizeTotal;

    // Print details to the browser console for testing
    console.log(selectedSize+" = $"+sizeTotal+".00");
    console.log("size text1: "+text1);
    console.log("subtotal: $"+runningTotal+".00");

    // Pass the total and receipt text on to the meats function
    getTopping(runningTotal,text1);
};

// ===== STEP 2: Add the meats (first one free, $1 each after) =====
function getTopping(runningTotal,text1) {
    var toppingTotal = 0;       // cost of the meats
    var selectedTopping = [];   // list of meats picked

    // Grab every checkbox with class="toppings"
    var toppingArray = document.getElementsByClassName("toppings");

    // Loop through and collect every checked meat
    for (var j = 0; j < toppingArray.length; j++) {
        if (toppingArray[j].checked) {
            selectedTopping.push(toppingArray[j].value);   // add to the list
            console.log("selected topping item: ("+toppingArray[j].value+")");
            text1 = text1+toppingArray[j].value+"<br>";    // add to the receipt
        }
    }

    // Count the meats; the first one is free
    var toppingCount = selectedTopping.length;
    if (toppingCount > 1) {
        toppingTotal = (toppingCount - 1);   // $1 for each meat after the first
    } else {
        toppingTotal = 0;                    // 0 or 1 meat costs nothing
    }

    // Add the meat cost to the running total
    runningTotal = (runningTotal + toppingTotal);

    // Print details to the console for testing
    console.log("total selected topping items: "+toppingCount);
    console.log(toppingCount+" topping - 1 free topping = "+"$"+toppingTotal+".00");
    console.log("topping text1: "+text1);
    console.log("Purchase Total: "+"$"+runningTotal+".00");

    // Pass the total and receipt text on to the veggies function
    getVeggies(runningTotal,text1);
};

// ===== STEP 3: Add the veggies (first one free, $1 each after) =====
//         and display the final receipt on the page
function getVeggies(runningTotal,text1) {
    var toppingTotal = 0;       // cost of the veggies
    var selectedTopping = [];   // list of veggies picked

    // Grab every checkbox with class="veggies"
    var toppingArray = document.getElementsByClassName("veggies");

    // Loop through and collect every checked veggie
    for (var j = 0; j < toppingArray.length; j++) {
        if (toppingArray[j].checked) {
            selectedTopping.push(toppingArray[j].value);   // add to the list
            console.log("selected topping item: ("+toppingArray[j].value+")");
            text1 = text1+toppingArray[j].value+"<br>";    // add to the receipt
        }
    }

    // Count the veggies; the first one is free
    var toppingCount = selectedTopping.length;
    if (toppingCount > 1) {
        toppingTotal = (toppingCount - 1);   // $1 for each veggie after the first
    } else {
        toppingTotal = 0;                    // 0 or 1 veggie costs nothing
    }

    // Add the veggie cost to get the final total
    runningTotal = (runningTotal + toppingTotal);

    // Print details to the console for testing
    console.log("total selected topping items: "+toppingCount);
    console.log(toppingCount+" veggies - 1 free topping = "+"$"+toppingTotal+".00");
    console.log("topping text1: "+text1);
    console.log("Purchase Total: "+"$"+runningTotal+".00");

    // Show the full receipt in the showText div
    document.getElementById("showText").innerHTML=text1;

    // Show the final total in the totalPrice div
    document.getElementById("totalPrice").innerHTML = "<h3>Total: <strong>$"+
        runningTotal+".00"+"</strong></h3>";
};