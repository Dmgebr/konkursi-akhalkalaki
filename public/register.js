document.getElementById("back").addEventListener("click", () => {
    window.location.href = "index.html";
});

let cooldown = false;
const msg = document.getElementById("message");

document.getElementById("submit").addEventListener("click", () => {
    if (cooldown) {
        msg.innerText = "დაიცადეთ 10 წამით"

        setTimeout(() => {
            msg.innerText = ""
        }, 10000)

        return;
    }

    cooldown = true

    setTimeout(() => {
        cooldown = false;
    }, 10000);

    const leader = document.getElementById("name").value
    const groupe = document.getElementById("groupname").value
    const number = document.getElementById("phone").value

    function clean() {
        document.getElementById("name").value = ""
        document.getElementById("groupname").value = ""
        document.getElementById("phone").value = ""
    }

    function timer5() {
        setTimeout(() => {
                msg.innerText = "";
            }, 5000);
    }

    fetch("/groupe_info", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            leader: leader,
            groupe: groupe,
            phone: number
        })
    })
    .then(res  => res.text()).then(data => {

        if (data === "saved") {
            msg.innerText = "შენი ინფორმაცია წარმატებულად ჩაიწერა"
            timer5()
            clean()
        }
        else if (data === "exists") {
            msg.innerText = "შენი ინფორმაციაა უკვე ჩაწერილია"
            timer5()
            clean()
        } 
        else if (data === "empty") {
            msg.innerText = "გთხოვთ შეავსეთ ყველა ხაზი"
            timer5()
            clean()
        }
        else if (data === "short") {
            msg.innerText = "ძალიან მოკლე გუნდის სახელი ან ტელეფონის ნომერი"
            timer5()
            clean()
        }
        else {
            msg.innerText = "დაფიქსირდა შეცდომა გთხოვთ თავიდან სცადეთ"
            timer5()
            clean()
        }
    })
})