let cart = JSON.parse(localStorage.getItem("cart"))||[];

function displayCart(){

    const cartItems = document.getElementById("cartItems");
    const totalPrice = document.getElementById("totalPrice");

    cartItems.innerHTML ="";

    let total=0;
    
    cart.forEach((book,index )=>{

        total += book.price;

        const card = document.createElement("div");
        card.classList.add("book-card");

        card.innerHTML=`
        <img src="${book.image}" alt="${book.title}">
        <h3>${book.title}</h3>
        <p>₹${book.price === 0 ? "Free" : "₹" + book.price}</p>
        <button onClick="removeFromCart(${index})">Remove</button>
        `;
        cartItems.appendChild(card);
    });

    totalPrice.innerText = "Total Price:₹" + total;
}
function removeFromCart(index){
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    displayCart();
}
displayCart();