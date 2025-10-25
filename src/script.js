// Import CSS
import './style.css';

// Import your modules
import { loadHome } from './home.js';
import { loadMenu } from './menu.js';
import { loadContact } from './contact.js';

const home = document.getElementById("home-btn");
const menu= document.getElementById("menu-btn")
const contact = document.getElementById("contact-btn")

home.addEventListener("click", loadHome)
menu.addEventListener("click",loadMenu)
contact.addEventListener("click",loadContact)

loadHome()

