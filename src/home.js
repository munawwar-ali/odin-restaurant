import homeImg from "./images/pehalwan.jpg";

export function loadHome() {
  const container = document.getElementById("container");
  container.innerHTML = "";

  const mainHome = document.createElement("div");
  mainHome.classList.add("mainHome");
  const topHeading = document.createElement("div");
  topHeading.classList.add("topHeading");
  const heading = document.createElement("h1");
  heading.classList.add("heading");
  heading.innerText = "Welcome to Pehalwan Juice Stuff – Since 1978";

  topHeading.appendChild(heading);
  mainHome.appendChild(topHeading);

  const image = document.createElement("img");
  image.src = homeImg;
  image.classList.add("home-img");
  mainHome.appendChild(image);

  const homeDetailHeading = document.createElement("h1");
  homeDetailHeading.classList.add("homeDetailHeading");
  const homeDetailPara = document.createElement("p");
  homeDetailPara.classList.add("homePara");
  homeDetailHeading.innerText = `The Legendary Taste of Freshness`;
  homeDetailPara.innerText = `"For over four decades, Pehalwan Juice Stuff has been serving pure, refreshing, and flavorful juices that have become a local favorite and a symbol of trust since 1978. What started as a small juice corner with a big dream has now become a go-to destination for those who crave authentic taste, quality ingredients, and a burst of energy in every sip.`;
  const bottomHeading = document.createElement("h1");
  bottomHeading.innerText = `🍊 Fresh Juices | Shakes | Smoothies | Snacks | Pure Vibes`;
  bottomHeading.classList.add("bottomH");

  mainHome.appendChild(homeDetailHeading);
  mainHome.appendChild(homeDetailPara);
  mainHome.appendChild(bottomHeading);
  container.appendChild(mainHome);
}
