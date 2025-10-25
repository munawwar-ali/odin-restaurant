export function loadContact(){
     const container = document.getElementById("container");
  container.innerHTML = "";

  const mainContact = document.createElement("div");
  mainContact.classList.add("mainContact");
  const contactNum = document.createElement("p")
  contactNum.classList.add("pnum")
  contactNum.innerHTML=`<b>Contact:</b>9874563210`
  const contactaddress = document.createElement("p")
  contactaddress.innerHTML =`<b>Address:</b>Gorge street 87, US`
  contactaddress.classList.add("padd")

  mainContact.appendChild(contactNum)
  mainContact.appendChild(contactaddress)
  container.appendChild(mainContact)

}