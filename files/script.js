const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function animation() {
    var tl = gsap.timeline();
    tl.from("#nav", {

        y: '-10',
        opacity: 0,
        duration: 2,

    })

    var tl = gsap.timeline();
    tl.to(".boundingElem", {

        y: '0',
        duration: 1,
        stagger: .3
    })

    var tl = gsap.timeline();
    tl.from(".hero-footer", {

        y: '20',
        opacity: 0,
        duration: 1,
        stagger: .3
    })
}
animation()


function circleMouse() {
    window.addEventListener('mousemove', function (details) {
        this.document.querySelector("#circle").style.transform = `translate(${details.clientX}px, ${details.clientY}px)`
    })
}



circleMouse()