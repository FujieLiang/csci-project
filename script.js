function addBook(){
    let title = document.getElementById("title").value;
    let genre = document.getElementById("genre").value;
    let author = document.getElementById("author").value;

    let li = document.createElement("li");
     li.innerHTML = `
        <strong>${title}</strong><br>
        Genre:${genre}<br>
        Author:${author}<br>
        Status:<span class="status">${status}</span><br>
<button onclick="changeStatus(this)">ChangeStatus</button>
<button onclick="deleteBook(this)">Delete</button>
`;

document.getElementById("bookList").appendChild(li);

document.getElementById("title").value="";
document.getElementById("genre").value="";
document.getElementById("author").value="";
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