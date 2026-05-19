function showMessage(){
    alert("Terima kasih sudah mengunjungi portofolio saya 😊");
}

// ANIMASI SCROLL

const hiddenElements = document.querySelectorAll('.hidden');

window.addEventListener('scroll', () => {

    hiddenElements.forEach(el => {

        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < window.innerHeight - 100){
            el.classList.add('show');
        }

    });

});