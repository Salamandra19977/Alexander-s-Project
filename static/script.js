// const { response } = require("express")

document.querySelector("#add").addEventListener("click", () =>  {
    document.querySelector(".modal").style.display = "flex"
})

document.querySelector(".close").addEventListener("click", () =>  {
    document.querySelector(".modal").style.display = "none"
})

document.querySelector("#add-ad-form").addEventListener("submit", (e) =>  {
    e.preventDefault()
    fetch("/add", {
        method: "POST",
        body: new FormData(e.target)
    }).then(() => { 
        location.reload()
    })
})

// let ads = [];


// let wrapper = document.querySelector(".wrapper")

// fetch("/ads")
//   .then(res => res.json())
//   .then(ads => {
//       wrapper.innerHTML = ""
//       ads.forEach(product => {
//           wrapper.innerHTML += `
//             <div class="sd"> 
//               <h3>${product.title}</h3>
//               <p>${product.description}</p>
//             </div>
//           `
//       })
//   })