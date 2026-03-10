function addBook(){
    let title = document.getElementById("title").value;
    let genre = document.getElementById("genre").value;
    let author = document.getElementById("author").value;
    let rating = document.getElementById("rating").value;
    let status = document.getElementById("status").value;
    let li = document.createElement("li");
     li.innerHTML = `
        <strong>${title}</strong><br>
        Genre:${genre}<br>
        Author:${author}<br>
        Rating:<span class="rating">${rating}</span>
        Status:<span class="status">${status}</span><br>
<button onclick="changeStatus(this)">ChangeStatus</button>
<button onclick="deleteBook(this)">Delete</button>
<button onclick="rateBook(this)">Rate</button>
`;

document.getElementById("bookList").appendChild(li);

document.getElementById("title").value="";
document.getElementById("genre").value="";
document.getElementById("author").value="";
document.getElementById("rating").value="";
}
function changeStatus(button){
    let statusSpan = button.parentElement.querySelector(".status");
    let current = statusSpan.innerText;
    if(current === "To Read"){
        statusSpan.innerText = "Reading";
    }
        else if (current === "Reading" ){
            statusSpan.innerText = "Completed";
        }
        else{
            statusSpan.innerText = "To Read";
        }
}
function deleteBook(button){
    let li = button.parentElement;
    li.remove();
}
function searchBooks(button){
    let input = document.getElementById("search").value.toLowerCase();
    let books = document.querySelectorAll("#bookList li");
    books.forEach(function(book){
        let text = book.innerText.toLowerCase();
        if(text.includes(input)){
            book.style.display = "block"; 
        }
        else{
            book.style.display = "none";

        }
    })
    
}
function rateBook(button){
    let newRating = prompt("Enter rating(1-5 stars)");
    let book = button.parentElement;
    let ratingSpan = book.querySelector(".rating");
    ratingSpan.textContent = newRating;
}