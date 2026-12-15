function skip(){
    let skipbutton=document.querySelector(".skip-button")
    skipbutton.addEventListener("click",skipitem)
}
function add(){
    let addbutton=document.querySelector(".add-button")
    addbutton.addEventListener("click",additem)
}

let serviceIndex=0
let serviceArr=[
    {
        serviceType:"Dry Cleaning",
        serviceImage:"Images/Dry Cleaning.jpg",
        priceAmount: 200
    },
    {
        serviceType:"Ironing",
        serviceImage:"Images/Ironing.jpg",
        priceAmount: 30
    },
    {
        serviceType:"Leather and suede cleaning",
        serviceImage:"Images/leather and suede cleaning.jpg",
        priceAmount: 999
    },
    {
        serviceType:"Stain Removal",
        serviceImage:"Images/Stain Removal.jpg",
        priceAmount: 500
    },
    {
        serviceType:"Wash and Fold",
        serviceImage:"Images/Wash and Fold.jpg",
        priceAmount: 140
    },
    {
        serviceType:"Wedding dress cleaning",
        serviceImage:"Images/Wedding dress cleaning.jpg",
        priceAmount: 2400
    }
]

let skipitem=()=>{
    serviceIndex++
    if(serviceIndex>=serviceArr.length)
        serviceIndex=0
    let currentService=serviceArr[serviceIndex]
    document.getElementById("image").src=currentService.serviceImage
    document.querySelector(".item-name h2").textContent=currentService.serviceType
    document.getElementById("price-amount").textContent=currentService.priceAmount
};

let slNumber=1;
let addedServices=[];
let totalAmount=0

let additem=()=>{
    
    let addCurrentService=serviceArr[serviceIndex];
    let alreadyAdded=addedServices.some(
        item=>item.serviceType===addCurrentService.serviceType
    )
    if(alreadyAdded){
        alert("This Service is already added!")
        return
    }
    addedServices.push(addCurrentService)

    document.querySelector(".cart-body").style.display="none";
    document.querySelector(".left-last-red").style.display="none";
    document.querySelector(".left-last-green").style.display = "none";
    document.querySelector(".book-now-button").style.backgroundColor="blue";

    let tbody=document.getElementById("table-body")
    let row=document.createElement("tr");
    row.innerHTML=`
    <td>${slNumber}</td>
    <td>${addCurrentService.serviceType}</td>
    <td> &#x20B9; ${addCurrentService.priceAmount}</td> `;
    tbody.appendChild(row);
    
    let amount=document.getElementById("total-amount")
    totalAmount+=addCurrentService.priceAmount
    amount.textContent=totalAmount
    slNumber++;
    skipitem()
}

let bookButton = document.querySelector(".book-now-button");
bookButton.addEventListener("click", (event) => {
    if (addedServices.length === 0){
        event.preventDefault();
        let leftLast = document.querySelector(".left-last-red");
        leftLast.style.display = "block";
    } 
    else{
        event.preventDefault();
        let leftLastGreen = document.querySelector(".left-last-green");
        leftLastGreen.style.display = "block";
    }
});

skip();
add();