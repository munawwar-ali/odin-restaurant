export function loadMenu() {
  const container = document.getElementById("container");
  container.innerHTML = "";

  const menu1 = document.createElement("div");
  menu1.classList.add("menu1")
  const head = document.createElement("h2");
  const ul1 = document.createElement("ul");

  
  const li1 = document.createElement("li");
  const li2 = document.createElement("li");
  const li3 = document.createElement("li");

  head.innerText = "Juices";
  head.classList.add("head");
  li1.innerText = "Fresh Orange Juice"
  li2.innerText="Classic Grapes Juice"
  li3.innerText="Bi'ous Watermelon Juice"

  ul1.appendChild(li1)
  ul1.appendChild(li2)
  ul1.appendChild(li3)
  menu1.appendChild(head)
  menu1.appendChild(ul1)
  container.appendChild(menu1)
  const menu2 = document.createElement("div");
  menu2.classList.add("menu1")
  const head2 = document.createElement("h2");
  const ul10 = document.createElement("ul");
  
  const li10 = document.createElement("li");
  const li20 = document.createElement("li");
  const li30 = document.createElement("li");

  head2.innerText = "Skahes";
  head.classList.add("head");
  li10.innerText = "Fresh Orange shakes"
  li20.innerText="Classic Grapes shakes"
  li30.innerText="Bi'ous Watermelon shakes"

  
  ul10.appendChild(li10)
  ul10.appendChild(li20)
  ul10.appendChild(li30)
  
  menu2.appendChild(head2)
  menu2.appendChild(ul10)
  container.appendChild(menu2)
}
