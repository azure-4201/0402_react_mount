const horizontal = document.querySelector("#port");
const horSection = gsap.utils.toArray(".port_item");

gsap.to(horSection, {
  xPercent: -120 * (horSection.length - 1),
  ease: "none",

  scrollTrigger: {
    trigger: horizontal,
    start: "top 56px",
    end: () => "+=" + horizontal.offsetWidth - window.innerWidth,

    pin: true,
    scrub: 1,

    invalidateOnRefresh: true,
    anticipatePin: 1,
  },
});
