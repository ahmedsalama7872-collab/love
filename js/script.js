// ==========================
// Elements
// ==========================

const envelope = document.querySelector(".envelope");
const passPage = document.querySelector(".pass-page");
const wrongPage = document.querySelector(".wrong-page");
const controls = document.querySelector(".controls");

const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const tryBtn = document.getElementById("try");
const passwordInput = document.getElementById("dateInput");

const PASSWORD = "2026-06-14";

// ==========================
// Helpers
// ==========================

const show = (el) => el.classList.remove("d-none");
const hide = (el) => el.classList.add("d-none");

// ==========================
// Open Animation
// ==========================

function openEnvelope(){

    // افتح الغطاء
    envelope.classList.add("opening");

}

// لما الغطاء يخلص يبدأ يطلع الورقة
document.querySelector(".top").addEventListener("transitionend",(e)=>{

    if(
        e.propertyName==="transform" &&
        envelope.classList.contains("opening") &&
        !envelope.classList.contains("open")
    ){

        envelope.classList.add("open");

        createHeartBurst();

    }

});

// ==========================
// Close Animation
// ==========================

function closeEnvelope(){

    // نزل الورقة
    envelope.classList.remove("open");

}

// لما الورقة تخلص تنزل اقفل الغطاء
document.querySelector(".message").addEventListener("transitionend",(e)=>{

    if(
        e.propertyName==="transform" &&
        !envelope.classList.contains("open") &&
        envelope.classList.contains("opening")
    ){

        envelope.classList.remove("opening");

        hide(passPage);
        hide(wrongPage);

        show(controls);

        passwordInput.value="";

    }

});

// ==========================
// Password
// ==========================

function checkPass(){

    if(passwordInput.value===PASSWORD){

        hide(passPage);

        openEnvelope();

        passwordInput.value="";

        return;

    }

    show(wrongPage);

    hide(controls);

    passwordInput.classList.add("shake");

    setTimeout(()=>{

        passwordInput.classList.remove("shake");

    },450);

}

window.checkPass=checkPass;

// ==========================
// Buttons
// ==========================

openBtn.onclick=()=>{

    show(passPage);

};

closeBtn.onclick=closeEnvelope;

tryBtn.onclick=()=>{

    hide(wrongPage);

    show(passPage);

    show(controls);

};

passwordInput.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        checkPass();

    }

});