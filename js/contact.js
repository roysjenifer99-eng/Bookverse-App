const form = document.querySelector(".contact-form");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();
        alert("Thank you! We received your message.");

        form.reset();
    });

}