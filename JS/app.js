// localStorage.setItem("name", "tadas")

// localStorage.removeItem("name")

// console.log(localStorage.getItem("name"))

// localStorage.clear()


// const books = [
//     {
//         id: 1,
//         title: "Harris Poteris",
//         price: 12.50,
//         read: true
//     },
//     {
//         id: 2,
//         title: "Lr konstitucija",
//         price: 30.00,
//         read: false
//     }
// ]


// // localStorage.setItem("books", JSON.stringify(books))

// console.log(localStorage.getItem("books"))

// const booksStorage = JSON.parse(localStorage.getItem("books"))
// console.log(JSON.parse(localStorage.getItem("books")))


// for(let book of booksStorage){
//     console.log(book)
// }


// // ----------1-----------

// const profile = {
//   name: "Jonas",
//   age: 16,
//   city: "Alytus"
// };

// localStorage.setItem("profile", JSON.stringify(profile))

// console.log(localStorage.getItem("profile"))

// const profileStorage = JSON.parse(localStorage.getItem("profile"))

// console.log(profileStorage)


// // ----------2-----------

// const movies =[
//     {
//         name: "Lord of the rings"
//     },
//     {
//         name: "1989"
//     },
//     {
//         name: "Breaking Bad"
//     }
// ]

// localStorage.setItem("movies", JSON.stringify(movies))

// const movieStorage = JSON.parse(localStorage.getItem("movies"))

// for(let movie of movies){
//     console.log(movie)
// } 

// const newMovie = 
//     {
//         name: "Bad Movie"
//     }


// movieStorage.push(newMovie)

// console.log(movieStorage)

// // ---------------3------------

// const students = [
//   { name: "Austėja", grade: 9 },
//   { name: "Matas", grade: 8 }
// ];

// localStorage.setItem("students", JSON.stringify(students))

// console.log(localStorage.getItem("students"))

// const studentStorage = JSON.parse(localStorage.getItem("students"))

// console.log(studentStorage)

// const newStudent ={
//     name: "Matas", grade: 10
// }

// studentStorage.push(newStudent)

// console.log(studentStorage)




// console.log(window)

// console.log(document)

const vipArticle = document.getElementById("vip")

const article = document.querySelector("article")

const articles = document.querySelectorAll("article")

// console.log(articles)

// for(const article of articles){
//     console.log(article)
// }

const articleDocks = document.querySelectorAll("article, h2, p, a")

// for(const articleDock of articleDocks){
//     console.log(articleDock)
// }


// const articlePastraipa = document.querySelector("article p")
// article.innerHTML = "<h2>Pavadinimas</h2> <p>tekstas tekstas</p>"



const students = ["Tadas", "Monika", "Kristina"]

const articleStudents = document.querySelectorAll("article p")


// for(let i = 0; i < students.length; i++)
//     {
//        articleStudents[i].textContent = students[i];
//        console.log(articleStudents[i].textContent)   
//     }


const articleLink = document.querySelectorAll("a")

for(const link of articleLink){
    // console.log(link.href = "http://kitm.lt/")
}

const id = () => Math.floor(Math.random() * 225)

const image = `https://picsum.photos/id/${id}/200/300`;


const articleImg = document.querySelectorAll("img")

// for(const imgs of articleImg){
//     imgs.src = `https://picsum.photos/id/${id()}/200/300`
// }


// const articless = document.querySelectorAll("article")

// for(const article of articless){
//     article.classList ="vip text block"
// }

// const articlesss = document.querySelectorAll("article")


// console.log(articlesss)

// for(let i = 0; i < articlesss.length; i++)
//     {
//         for(let j = 0; j < articlesss.length; j++)
            
//             if(articlesss[i].querySelector("article h2").textContent.length > 
//                 articlesss[i].querySelector("article h2").textContent.length)
//             {
//                 articlesss.classList = "vip text block"
//             }
//             else{
//                 articlesss.classList ="text block"
//             }
//     }


// const articlesss = [...document.querySelectorAll("article")]

// articlesss.sort((a,b) =>{
//     a.querySelector("article h2").textContent.length - b.querySelector("article h2").textContent.length
// })

// articlesss.forEach((articlesss, i) => {
//     articlesss.classList = i === 0 ? "vip text block" : "text block"
// });




// let colors = `rgb(${id()},${id()},${id()})`
// document.querySelector("article").style.backgroundColor = "blue"
// document.querySelector("article").style.backgroundColor = `rgb(234,213,123)`



    document.querySelectorAll("article").forEach((article) =>
        {article.style.background = `rgb(${id()},${id()},${id()}`})


    //Sukurti li
    // const li = document.createElement("li");
    //Priskirti li teksta
    // li.style.color = "redq"
    // li.textContent = "Darbas";
    //ideti li i ul
    // document.querySelector("ul").appendChild(li)

 const tasks = ["Mokytis JS", "Mokytis CSS", "Mokytis JAVA"]
tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task;
    document.querySelector("ul").appendChild(li)
});
 
    










