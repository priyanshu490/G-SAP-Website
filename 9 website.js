 var tl=gsap.timeline()

 tl.from("nav h1 ,nav h4,nav button",{
   
        y:-30,
        delay:0.4
        ,duration:0.7,
        opacity:0,
    stagger:0.4
    
 })

 tl.from(".center1 h1",{
x:-500,
duration:0.5,
opacity:0
 })

 tl.from(".center1 p",{
    x:-300,
    duration:0.6,
    opacity:0
     })

     tl.from(".center1 button",{
        duration:0.7,
        opacity:0
     })

     tl.from(".center2 img",{
        opacity:0,
        duration:0.3,
        x:300

     },"-=1")

     tl.from(".sec1bottom img",{
        opacity:0,
        y:30,
        stagger:0.5,
        duration:0.6,
     })

     var tl2=gsap.timeline({
        scrollTrigger:{
            trigger:".section2",
            scroller:"body",
            markers:true,
            start:"top 50%",
            scrub:2,
            end:"top 50%"

        }
     })

     tl2.from(".services",{
        y:400,
        opacity:0,
        duration:1,
        delay:0.2

     })

     
    //  tl2.from(".elem left",{
    //     x:-300,
    //     opacity:0,
    //     duration:1


    //  })

    //  tl2.from(".elem black line2 right",{
    //     x:300,
    //     opacity:0,
    //     duration:1


    //  })


    //  tl2.from(".elem black line2 left",{
    //     x:-300,
    //     opacity:0,
    //     duration:1


    //  })


    //  tl2.from(".elem right",{
    //     x:300,
    //     opacity:0,
    //     duration:1
    //  })


     tl2.from(".elem1",{
        x:-300

     })

     

    //  gsap.from(".services h3",{
    //     x:-400,
    //     opacity:0,
    //     duration:1,
    //     scrollTrigger:{
    //         trigger:".services h3",
    //         scroller:"body",
    //         markers:true,
    //         start:"top 50%"
    //     }

    //  })


     

     
