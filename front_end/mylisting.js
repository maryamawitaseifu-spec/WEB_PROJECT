const addButton = document.getElementById("add-btn");
const propertyForm = document.getElementById("property-form");
const listTable = document.getElementById("listings-table");
const soldBtn = document.getElementById("sold-btn");
const availableBtn=document.getElementById("house-status");
const relistBtn=document.getElementById("relist-btn");
const rentedBtn=document.getElementById("rented-btn");
const publishBtn=document.getElementById("publish-btn");
const draftBtn=document.getElementById("draft-btn");
addButton.addEventListener("click", function () {
    propertyForm.scrollIntoView({behavior:"smooth"})
});
propertyForm.addEventListener("submit", function(event){
    event.preventDefault()
    const title = document.getElementById("title").value;
    const purpose = document.getElementById("for").value;
    const price = document.getElementById("price").value;
    const row = listTable.insertRow();
    row.insertCell().textContent = title;
    row.insertCell().textContent = purpose;
    row.insertCell().textContent = Number(price).toLocaleString();
    const statusCell = row.insertCell();
    statusCell.textContent = "Available";
    const actionCell = row.insertCell();
    const newSoldBtn = document.createElement("button");


    if( purpose === "Rent"){
        newSoldBtn.textContent = "Mark Rented";
    } else {
        newSoldBtn.textContent = "Mark Sold";
    }

    newSoldBtn.addEventListener("click", function(){
        if (purpose === "Rent"){
            statusCell.textContent = "Rented";
        } else {
            statusCell.textContent = "Sold";
        }
    });

    newSoldBtn.type ="button";
    actionCell.appendChild(newSoldBtn);
    propertyForm.reset()});

soldBtn.addEventListener("click", function(){
    availableBtn.textContent = "Sold";
})
relistBtn.addEventListener("click", function(){ 
    rentedBtn.textContent = "Available";
})
publishBtn.addEventListener("click", function(){
    draftBtn.textContent = "Available";
})
