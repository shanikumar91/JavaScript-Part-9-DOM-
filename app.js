// DOM(Document Object Model) 
    // DOM ki help se hum HTML and CSS mai manipulate/change karte  hai
    // 1. The DOM represents a document with a logical tree. 
    // 2. It allows us to manipulate / change webpage content (HTML elements).

    

    // Selecting Elements 
        //  1. getElementById() : --> Returns the element as an object or null(if not found).
        let imgObject = document.getElementById("mainImg");
        console.log(imgObject);
        console.dir(imgObject);
        console.dir(imgObject.id);
        console.dir(imgObject.tagName);
        console.dir(imgObject.src);
        imgObject.src = "assets/creation_1.png";
        console.log(imgObject.src);

        let paraObject = document.getElementById("description");
        console.log(paraObject);
        console.dir(paraObject);


        // 2. getElementsByClassName() : --> Returns the elements as an HTML collection or empty collection (if not found).
        let imgeObject = document.getElementsByClassName("oldImg");
        console.log(imgeObject);
        console.log(imgeObject[0]);
        console.log(imgeObject[1].src);
        console.log(imgeObject[2]);
        for(let i=0; i<imgeObject.length; i++){
            console.log(imgeObject[i]);
            console.log(imgeObject[i].src);
        }


        // 3. getElementsByTagName() : --> Returns the elements as an HTML collection or empty collection (if not found).
        let tagObject = document.getElementsByTagName("p");
        console.log(tagObject);
        console.log(tagObject[0].innerHTML);
        console.log(tagObject[1].innerText);


        //  Query Selectors : --> Allows us to use any CSS selector
                // 1. querySelector("p") : Selects first p element 
                    let selectTag = document.querySelector("h1");
                    console.log(selectTag);
                    console.dir(selectTag);

                    let selectAng = document.querySelector("div a");
                    console.log(selectAng);
                    console.dir(selectAng);


                // 2. querySelector("#myId") : Selects first element with id = myId
                    let selectId = document.querySelector("#description");
                    console.log(selectId)
                    console.dir(selectId);



                // 3. querySelector(".myClass") : Selects first element with class = myClass
                      let selectClass = document.querySelector(".oldImg");
                    console.log(selectClass)
                    console.dir(selectClass);



                // 4. querySelectorAll("p") : Selects all p elements 
                    // For tag Name 
                    let selectTag1 = document.querySelectorAll("h2");
                    console.log(selectTag1);
                    console.dir(selectTag1);

                    // For Id name
                    let selectId1 = document.querySelectorAll("#description");
                    console.log(selectId1);
                    console.dir(selectId1);

                    // For class Name
                    let selectClass1 = document.querySelectorAll(".oldImg");
                    console.log(selectClass1);
                    console.dir(selectClass1);



      // Setting content in object 
         // --> Using Properties and methods
            // 1. innerText : Shows the visible text contained in a node ye hidden part ko show nahi karta hai
            // 2. textContent : Shows all the full text ye hidden part ko bhi show karta hai
            // 3. innerHTML : Shows the full markup

            let para = document.querySelector("p");
            console.log(para);
            console.dir(para);
            console.log(para.innerText);
            console.log(para.innerHTML);
            console.log(para.textContent);

            para.innerText = "Hi I am Peter Parker";
            // para.innerText = "Hi I am <b>Peter Parker</b>";  Fail ho gaya

            para.innerHTML = "Hi I am <b>Peter Parker</b>";

            let heading = document.querySelector("h1");
            // heading.innerHTML = "<u> Spider Man </u>";
            heading.innerHTML = `<u> ${heading.innerText} </u>`;


    // Manipulating Attributes
        // 1. obj.getAttribute(attr)
        // 2. obj.setAttribute(attr, val)

        let img2 = document.querySelector("img");
        console.log(img2);
        console.log(img2.getAttribute("id"));
        img2.setAttribute("id", "spiderManImg");
        img2.setAttribute("src", "assets/creation_3.jpeg");

    // Manipulating Style (with style attribute
        // Using style Property ye property keval inline css add karne ke liye use hoti hai.
        let heading1 = document.querySelector("h1");
        console.log(heading1.style);
        heading1.style.color = "blue";
        heading1.style.backgroundColor = "green";

        let links = document.querySelectorAll(".box a");
        console.log(links);
        for(let i=0; i<links.length; i++){
        links[i].style.color = "red";
        }


     // Manipulating Style : Using classList. 
        // 1. classList.add() : To add new classes. 
                let img3 = document.querySelector("img");
                console.log(img3.classList);

                let heading2 = document.querySelector("h1");
                console.log(heading2.classList);
                heading2.classList.add("abc");
                console.log(heading2.classList);

                let heading3 = document.querySelector(".abc");
                console.log(heading3);
                heading3.style.color = "red";
                

        // 2. classList.remove() : To remove classes. 
                console.log(heading2.classList);
                heading2.classList.remove("abc");
                console.log(heading2.classList);

        // 3. classList.contains() : To check if class exists. 
                heading2.classList.add("xyz");
                console.log(heading2.classList.contains("xyz"));
        // 4. classList.toggle() : To toggle between add & remove. 
                // toggle() : agar class hai to delete kar dega false return karega or agar class nahi hai to add kar dega true return kar dega
                heading2.classList.add("pqr");
                console.log(heading2.classList.toggle("pqr"));
                console.log(heading2.classList.toggle("red"));


        
        // Navigation 
        //   1. parentElement
              let h4 = document.querySelector("h4");
              console.log(h4.parentElement);
        //   2.children
               let div = document.querySelector("div");
              console.log(div.children);
              console.log(div.childElementCount);
        //   3. previousElementSibling / nextElementSibling 
              let ul = document.querySelector("ul");
              console.log(ul);
              console.log(ul.children);
              console.log(ul.children[0]);
              console.log(ul.children[1]);
              console.log(ul.children[2]);
              console.log(ul.children[1].previousElementSibling);
              console.log(ul.children[1].nextElementSibling);


    // Adding Elements on Page 
            // document.createElement("p")
                // 1. appendChild(element)
                // 2. append(element) : ye last mai add karta hai
                // 3. prepend(element) : ye start mai add karta hai
                // 4. insertAdjacentElement(WebGLShaderPrecisionFormat, element)

                let newP = document.createElement("p");
                console.dir(newP);
                newP.innerText = "Hi, I am a new paragraph";
                console.dir(newP);

                let body = document.querySelector("body");
                body.appendChild(newP);

                let box = document.querySelector(".box");
                box.appendChild(newP);

                let btn = document.createElement("button");
                btn.innerText = "click me";
                box.appendChild(btn);

                // newP.append("This is new text");
                newP.append(btn);
                newP.append("do not click this button");
                newP.prepend("Hey I am prepared before from you");

                let btn1 = document.createElement("button");
                btn1.innerText = "New Button";
                let p = document.querySelector("p")
                // p.insertAdjacentElement("beforebegin", btn1);
                // p.insertAdjacentElement("afterbegin", btn1);
                // p.insertAdjacentElement("beforeend", btn1);
                p.insertAdjacentElement("afterend", btn1);


    // Removing Elements from Page 
            // 1. removeChild(element)
            // 2. remove(element)
             let body1 = document.querySelector("body");
            //  body1.removeChild(btn1);
            btn1.remove();

                    
                    