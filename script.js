/* =========================
   DARK LIGHT THEME TOGGLE
========================= */

const toggleTheme = document.getElementById("toggleTheme");

/* CHECK SAVED THEME */

if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light-theme");

    toggleTheme.checked = true;
}

/* TOGGLE EVENT */

toggleTheme.addEventListener("change", () => {

    if(toggleTheme.checked){

        document.body.classList.add("light-theme");

        localStorage.setItem("theme","light");

    }else{

        document.body.classList.remove("light-theme");

        localStorage.setItem("theme","dark");
    }

});