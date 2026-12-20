// contact form system

document.getElementById('contactForm').addEventListener('submit' , (form)=>{
    form.preventDefault();

    var formData = new FormData(document.getElementById('contactForm'));
    fetch("http://localhost/africha/app.php" , {
        method : "POST" , body : formData
    });

    document.querySelectorAll(".contact article .contant form div input").forEach(inp => {
        inp.value = "";
    });
    document.querySelector(".contact article .contant form div textarea").value = "";

});