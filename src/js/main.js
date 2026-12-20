// asides ystem


class Asides{
    constructor(an,asn,asa,bsn,bsa,al) {

        if (al == 0) {
            document.querySelector('#' + an).style = asa;
            document.querySelector('#' + an + '-back').style = bsa;
        }else{
            document.querySelector('#' + an).style = asn;
            document.querySelector('#' + an + '-back').style = bsn;
        }
    }
}


var asideLook = {
    'name' : null,
    'position' : 0
}

function asides(aisdeName,asideStyleNormal,asideStyleActive,backasideStyleNormal,backAsideStyleActive){

    if (asideLook.name == aisdeName && asideLook.position == 1) {
        new Asides(aisdeName,asideStyleNormal,asideStyleActive,backasideStyleNormal,backAsideStyleActive,1);
        asideLook.name = null;
        asideLook.position = 0;
    }else {
        new Asides(aisdeName,asideStyleNormal,asideStyleActive,backasideStyleNormal,backAsideStyleActive,0);
        asideLook.name = aisdeName;
        asideLook.position = 1;
    }
    
}




/*sections scroll system*/
function goSection(section) {
    document.getElementById(section).scrollIntoView({
        behavior: "smooth"
    });
    new Asides('menu','right: -330px','right: 0px','display: none','display: block',1);
    asideLook.name = null;
    asideLook.position = 0;
}


const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            document.querySelectorAll("header article div ul li button").forEach(li => {
                li.classList.remove("active");
            });
            document.querySelectorAll(".menu article .body ul li button").forEach(li => {
                li.classList.remove("active");
            });
            if (entry.target.hasAttribute("id")){
                document.querySelector("header article div ul li button#" + entry.target.getAttribute("id") + "-btn1").classList.add("active");
                document.querySelector(".menu article .body ul li button#" + entry.target.getAttribute("id") + "-btn2").classList.add("active");
            }
        }
    }) , {
        threshold : 0.3
    }
});
const sections = document.querySelectorAll("section");
sections.forEach(sec => observer.observe(sec));




/*faqs system*/
var faqOpen = 0;

function faqs(faq){
    if (faqOpen != 0) {
        if (faq != faqOpen) { //if some qaf box is open and we click on another one
            
            //the allready qaf box has open well be close
            document.querySelector(`#faq${faqOpen}`).style = "max-height: 60px";
            document.querySelector(`#faq${faqOpen} .question svg`).style = "transform: rotate(0deg)";

            //the other qaf box well open
            document.querySelector(`#faq${faq}`).style = "max-height: 500px";
            document.querySelector(`#faq${faq} .question svg`).style = "transform: rotate(180deg)";

            //change vareble value to the new qaf box id
            faqOpen = faq;
        }else { //if we click on the same qaf box has open

            //the allready qaf box well close
            document.querySelector(`#faq${faq}`).style = "max-height: 60px";
            document.querySelector(`#faq${faq} .question svg`).style = "transform: rotate(0deg)";

            //change vareble value to default
            faqOpen = 0;
        }
    }else { //if no qaf box has open

        //the qaf box well open
        document.querySelector(`#faq${faq}`).style = "max-height: 500px";
        document.querySelector(`#faq${faq} .question svg`).style = "transform: rotate(180deg)";

        //change vareble value to qaf box id
        faqOpen = faq;
    }
    
};



