window.onload = function () {

    let uslugi = [
        "Naprawa skrzyni biegów",
        "Wymiana silników",
        "Blacharstwo",
        "Wymiana oleju"
    ];

    let lista = document.getElementById("listaUslug");

    for (let i = 0; i < uslugi.length; i++) {

        let li = document.createElement("li");

        li.innerText = uslugi[i];

        lista.appendChild(li);
    }

    let cytaty = [
        "Karl Benz stworzył pierwszy samochód.",
        "Henry Ford rozpoczął produkcję aut.",
        "Mercedes stworzył pierwszy diesel."
    ];

    let losowy = Math.floor(Math.random() * cytaty.length);

    document.getElementById("cytat").innerText = cytaty[losowy];

    document.getElementById("zmienTlo").onclick = function () {

        let kolor = "#" + Math.floor(Math.random() * 16777215).toString(16);

        document.body.style.backgroundColor = kolor;
    }

}

function zaloguj() {

    let login = document.getElementById("login").value;

    if (login == "") {

        alert("Wpisz login!");

    } else {

        document.getElementById("powitanie").innerText =
            "Witaj " + login + "!";

        document.getElementById("wizyta").style.display = "block";
    }
}

function umowWizyte() {

    let data = document.getElementById("dataWizyty").value;

    document.getElementById("informacja").innerText =
        "Wizyta umówiona na: " + data;
}