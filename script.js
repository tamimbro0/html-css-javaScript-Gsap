// let timeLine = gsap.timeline({scrollTrigger:{
//     trigger: ".two",
//     start: "0% 95%",
//     end: "70% 50%",
//     scrub: true, 
// }});
// timeLine.to("#fanta", {
//     top:"105%",
//     left: "0%",
// },'orange');
// timeLine.to("#orange-cut",{
//     top: "150%",
//     left: "23.6%"
// },'orange');
// timeLine.to("#orange",{
//     width: "15%",
//     top: "160%",
//     right: "8%"
// },'orange');
// timeLine.to("#leaf",{
//     top: "110%",
//     rotate: "150deg",
//     left: "80%"
// },'orange');
// timeLine.to("#green-leaf-2",{
//     top: "110%",
//     rotate: "150deg",
//     left: "-4%"
// },'orange');

// let timeLine2 = gsap.timeline({
//     scrollTrigger:{
//         trigger: ".three",
//         start: "0% 95%",
//         end: "20% 50%",
//         scrub: true,
//     }
// });
// timeLine2.from("#sprite" , {
//     rotate: "-90deg",
//     right: "250%",
//     top: "110%"
// }, 'pl');
// timeLine2.from("#lemon1" , {
//     rotate: "-90deg",
//     left: "-100%",
//     top: "110%"
// }, 'pl');
// timeLine2.from("#cocacola" , {
//     rotate: "90deg",
//     right: "220%",
//     top: "110%"
// }, 'pl');
// timeLine2.from("#lemon3" , {
//     rotate: "90deg",
//     left: "100%",
//     top: "110%"
// }, 'pl');


// timeLine2.to("#fanta" , {
//     width:  "30%",
//     left: "36%",
//     top: "207%"
// }, 'pl');
// timeLine2.to("#orange-cut" , {
//     left: "41%",
//     top: "199.9%"
// }, 'pl');





let timeLine = gsap.timeline({
    scrollTrigger:{
        trigger: ".two",
        start: "0% 95%",
        end: "70% 50%",
        scrub: true, 
    }
});
timeLine.to("#fanta", {
    top:"105%",
    left: "0%",
},'orange');
timeLine.to("#orange-cut",{
    top: "150%",
    left: "23.6%"
},'orange');
timeLine.to("#orange",{
    width: "15%",
    top: "160%",
    right: "8%"
},'orange');
timeLine.to("#leaf",{
    top: "110%",
    rotate: "150deg",
    left: "80%"
},'orange');
timeLine.to("#green-leaf-2",{
    top: "110%",
    rotate: "150deg",
    left: "-4%"
},'orange');

let timeLine2 = gsap.timeline({
    scrollTrigger:{
        trigger: ".three",
        start: "0% 95%",
        end: "20% 50%",
        scrub: true,
    }
});

timeLine2.from("#sprite" , {
    rotate: "-90deg",
    right: "50%",
    top: "110%"
}, 'pl');

timeLine2.from("#lemon1" , {
    rotate: "-90deg",
    left: "-40%",
    top: "110%"
}, 'pl');

timeLine2.from("#cocacola" , {
    rotate: "90deg",
    right: "50%%",
    top: "110%"
}, 'pl');

timeLine2.from("#lemon3" , {
    rotate: "90deg",
    left: "40%",
    top: "110%"
}, 'pl');

timeLine2.to("#fanta" , {
    width:  "30%",
    left: "36%",
    top: "207%"
}, 'pl');

timeLine2.to("#orange-cut" , {
    left: "41%",
    top: "199.9%"
}, 'pl');
