const mail = document.getElementById("mail");
const call = document.getElementById("call");
const insta = document.getElementById("insta");
const site = document.getElementById("site");
const title = document.getElementById("title-0");
const mailtetx = document.getElementById("mail-0");
const calltetx = document.getElementById("call-0");
const insattetx = document.getElementById("insta-0");
const sitetetx = document.getElementById("site-0");
const image = document.getElementById("img-0");

mail.addEventListener("click", () => {
  mailtetx.classList.add("active");
  mailtetx.classList.remove("remove");
  sitetetx.classList.add("remove");
  insattetx.classList.add("remove");
  calltetx.classList.add("remove");
  title.classList.add("remove");
});

call.addEventListener("click", () => {
  calltetx.classList.add("active");
  calltetx.classList.remove("remove");
  sitetetx.classList.add("remove");
  insattetx.classList.add("remove");
  mailtetx.classList.add("remove");
  title.classList.add("remove");
});
insta.addEventListener("click", () => {
  insattetx.classList.add("active");
  insattetx.classList.remove("remove");
  sitetetx.classList.add("remove");
  calltetx.classList.add("remove");
  mailtetx.classList.add("remove");
  title.classList.add("remove");
});
site.addEventListener("click", () => {
  sitetetx.classList.add("active");
  sitetetx.classList.remove("remove");
  calltetx.classList.add("remove");
  insattetx.classList.add("remove");
  mailtetx.classList.add("remove");
  title.classList.add("remove");
});
image.addEventListener("click", () => {
  title.classList.add("active");
  title.classList.remove("remove");
  calltetx.classList.add("remove");
  insattetx.classList.add("remove");
  mailtetx.classList.add("remove");
  sitetetx.classList.add("remove");
});
