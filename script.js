function section1Animation() {
    let tl = gsap.timeline()

    tl.from("nav h1, nav h5, nav button", {
        y: -30,
        duration: .5,
        delay: .2,
        opacity: 0,
        stagger: .2
    })
    
    tl.from("nav h1 i", {
        rotate: 180,
        duration: .5,
        opacity: 0
    }, "-=1")

    tl.from(".part1 h1", {
        x: -180,
        duration: .5,
        opacity: 0,
    })

    tl.from(".part1 p", {
        x: -100,
        duration: .4,
        opacity: 0,
    })
    tl.from(".part1 button", {
        y: 10,
        duration: .4,
        opacity: 0,
    })

    tl.from(".part2 img", {
        opacity: 0,
        duration: 0.5,
        x: 30
    }, "-=0.8")
}
section1Animation()

function section2Animation() {
    let tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".section2",
            scroller: "body",
            start: "top 46%",
            end: "top 0%",
            scrub: 3.4,
        }
    })

    tl2.from(".sponsors img", {
        y: 40,
        duration: .4,
        opacity: 0,
        stagger: .1,
    })

    tl2.from(".service h2", {
        y: 40,
        duration: .7,
        opacity: 0,
    })
    tl2.from(".service p", {
        y: 40,
        duration: .7,
        opacity: 0,
    })

    tl2.from(".left1", {
        x: -160,
        duration: .8,
        opacity: 0
    }, "line1")
    tl2.from(".right1", {
        x: 160,
        duration: .8,
        opacity: 0
    }, "line1")
    // 
    tl2.from(".left2", {
        x: -160,
        duration: .8,
        opacity: 0
    }, "line2")
    tl2.from(".right2", {
        x: 160,
        duration: .8,
        opacity: 0
    }, "line2")

}
section2Animation()

function section3Animation() {

    let tl3 = gsap.timeline({
        scrollTrigger: {
            trigger: ".section3",
            scroller: "body",
            start: "top 70%",
            end: "top 75%",
            scrub: 4.4,
        }
    })
    tl3.from(".section3", {
        opacity: 0,
        duration: 0.3
    })

    tl3.from("#left h2", {
        y: 20,
        duration: .6,
        opacity: 0,
    })

    tl3.from("#left p", {
        y: 10,
        duration: .5,
        opacity: 0,
    })

    tl3.from("#left button", {
        y:20,
        opacity: 0,
        duration: .4
    })

    tl3.from("#right", {
        opacity: 0,
        x: 150,
        duration: 2
    }, "-=.8")
}

section3Animation()

function section4Animation(){
    let tl4 = gsap.timeline({
    scrollTrigger: {
        trigger: ".footer",
        scroller: "body",
        start: "top 65%",
        end: "top 85%",
        scrub: 6,
    }
})

tl4.from(".study h2", {
    y: 70,
    duration: 1,
    opacity: 0
})
tl4.from(".study p", {
    y: 30,
    duration: .6,
    opacity: 0,
})
tl4.from(".footer-part", {
    y: 70,
    opacity: 0,
    duration: .5
})

tl4.from(".text-part", {
    y: 50,
    duration: .8,
    opacity: 0,
    stagger: .38
})
tl4.from(".line",{
    opacity:0,
    duration:.3
}, "-=1")
}
section4Animation()