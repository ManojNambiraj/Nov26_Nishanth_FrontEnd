// DOM --> Document Object Model

// Get Elements

    // let ele = document.getElementById("demo")

        // console.log(ele);

    // let ele1 = document.getElementsByClassName("para1")

        // console.log(ele1);

    // let ele2 = document.getElementsByTagName("p")

        // console.log(ele2);

    // let ele3 = document.querySelector("#demo")
    // let ele3 = document.querySelectorAll("#demo")

        // console.log(ele3);

// Update Element Content

    // let ele = document.getElementById("lists");

    // ele.innerText = "Hello";
    // ele.innerHTML = "<li>Hello</li><li>World</li>";

    // let paraele = document.getElementsByClassName("para")

    // console.log(paraele);

    // paraele[0].innerText = "Hello"
    // paraele[1].innerText = "World"

// Create Element

// Example1:

    // let newh1 = document.createElement("h1")

    // newh1.innerText = "Hello world"

    // document.body.append(newh1);

// Example2:

    // let newul = document.createElement("ul")
    // newul.setAttribute("class", "lists")

    // let li1 = document.createElement("li")
    // let li2 = document.createElement("li")
    // let li3 = document.createElement("li")
    // let li4 = document.createElement("li")

    // li1.innerText = "Sportz"
        // li1.style.color = "Orange"
        // li1.style.fontSize = "1.5em"

    // li2.innerText = "Music"
    // li3.innerText = "Drama"
    // li4.innerText = "Movies"

    // newul.appendChild(li1)
    // newul.appendChild(li2)
    // newul.appendChild(li3)
    // newul.appendChild(li4)
    // document.body.append(newul)