const main_content = document.getElementById("main_content")

document.getElementById("home").addEventListener("click", () => {
    main_content.className = "home_page";
    main_content.innerHTML = `
     <div id = "vh1">
      <div id = "logo">რა?  სად? როდის?</div>
      <button id = "reg-button">შეჯიბრზე შესვლა</button>
    </div>
    <div id = "vh2">
      <div id = "why" class = "desc1">
      <h1>რას მარგებს მე მონაწილეობა?</h1>
      <p class="px20">კონკურსი "რა? სად? როდის?" არ არის მხოლოდ სახალისო თამაში, ეს არის შესაძლებლობა გამოსცადო და განავითარო საკუთარი ცოდნა, კრიტუკული აზროვნება და ლოგიკა, თამაშისას შენ მოგიწევს შეისწავლო უნიკალურად ფიქრი, გადაწყვეტილების სწრაფად მიღება და რაც მთავარია გუნდური მუშაობა. ამასთანავე, მონაწილეებს ელოდებათ პრიზი და სიგელები</p>

    </div>
    <div id = "how" class = "desc1">
      <h1>როგორ მივიღო მონაწილეობა?</h1>
      <p class="px20">მონაწილეობის მისაღებად, საჭიროა გაიაროთ რეგისტრაცია ამ საიტზე, რეგისტრაციისთვის საჭიროა გუნდის ლიდერის სახელი და გვარი, გუნდის სახელი და ლიდერის ტელეფონის ნომერი. რეგისტრაციის გავლის შემდეგ 28 ივნისს ჩატარდება კონკურსი, ქ. ახალქალაქის ილია ჭავჭავაძის სახელობის #3 საჯარო სკოლაში.</p>

    </div>
    <div id = "prizes" class = "desc1" style="display:flex; flex-direction: column;">
      <h1>პრიზები</h1>
      <p>პრიზს გაგაცნობთ კონკურსის დაწყებამდე რამდენიმა დღით ადრე.</p>

    </div>
    </div>
    <div id="vh3">
      <h1 id="vh3_header">📢 "რა სად როდის?" წესები და მიმდინარეობა 📢</h1>
      <div class = "desc2">
        <h1>✏️რა უნდა გააკეთოს გუნდმა კონკურსის დაწყებამდე✏️</h1>
       <p class="px20">კონკურსის დაწყებამდე გუნდის წევრებმა უნდა გაინაწილონ ჩამოთვლილი როლები (კინო, ლიტერატურა, ისტორია და სპორტი) გუნდის თითოეულ მონაწილეს, რომელიც წარმოადგენს კონკრეტულ სფეროს მოუწევს დარჩეს თავის მაგიდასთან მარტო, როცა დრო მოვა უპასუხოს კითხვას, რომელიც შეესაბამება მის არჩეულ სფეროს. წარმატებული პასუხის შემთხვევაში ის გუნდს მოუტანს ქულას (ლიდერის კითხვა 2 ქულიანია).</p>
      </div>
      <div class = "desc2">
        <h1>🚫მონაწილეობის წესები🚫</h1>
        <p class="px20-1">● კონკურსის მიმდინარეობისას, იკრძალება მობილური ტელეფონის გამოყენება, აღნიშნული წესის დარღვევის შემთხვევაში გუნდს ემუქრება დისკვალიფიკაცია.</p>
        <p class="px20-1">● დაუშვებელია გუნდებს შორის საუბარი ან გადახედვა</p>
        <p class="px20-1">● კონკურსის მიმდინარეობისას იკრძალება ორგანიზატორების ნებართვის გარეშე ხმამაღლა საუბარი.</p>
        <p class="px20-1">● დროის ამოწურვის თანავე, გუნდები წყვეტენ მსჯელობას და პასუხების ფურცელს აბარებენ ორგანიზატორებს. წინაამღდეგ შემთხვევაში, პასუხი არ ჩაითვლება.</p>
        <p class="px20-1">● არ შეიძლება წამყვანის სიტყვების გაუთვალისწინებლობა წამყვანის სიტყვა კანონია.</p>
      </div>
      <div class = "desc2">
        <h1>🪑კონკურსის ადგილის წყობა🪑</h1>
        <p class="px20">ღონისძიების ჩატარების ადგილას, ეწყვება მაგიდები და სკამები. თითო მაგიდასთან დაჯდება თითო გუნდი, რომლებასც მაგიდებზე დახვდებათ 25 პატარა პასუხის ფურცელი. აღნიშნულ ფურცელზე გუნდები წერენ თითოეული კითხვის პასუხს, გუნდის სახელს, და კითხვის ნომერს.</p>

      </div>
      <div class = "desc2">
        <h1>🧠"რა? სად? როდის?" მიმდინარეობა🧠</h1>
        <p class="px20">წამყვანი თამაშს დაწყებულად გამოახადებს. წაიკითხავს შეკითხვას, კითხვა განმეორდება მაქსიმუმ ორჯერ, კითხვის დასრულებისთანავე ჩაირთვება 1 წუთიანი ტაიმერი. ამ დროის განმავლობაში გუნდები მსჯელობენ დასმულ კითხვაზე და პასუხს აფიქსირებენ მათ მაგიდაზე არსებულ პასუხის ფურცლებზე და ხელს იწევენ. ორგანიზატორები ფურცლებს ჩაიბარებენ და წამყვანი გამოაცხადებს სწორ პასუხს.</p>
      </div>
    </div>
    `
})

document.getElementById("gallery").addEventListener("click", () => {
    main_content.className = "gallery_page"
    main_content.innerHTML = `
    <div id="soon">გალერეა მალე დაემატება</div>
    `
})

document.getElementById("contacts_page").addEventListener("click", () => {
  main_content.className = "contact_page";
  main_content.innerHTML = `
      <div id="column1" class="column">
        <div id ="demetre" class="contacts">
            <img src="images/demetre.jpg" alt="demetre photo" class="photos">
            <div class="contact-holder">
                <div>დემეტრე მღებრიშვილი</div>
                <div>ტელეფონი:599-11-10-11</div>
                <div>ელ. ფოსტა:demetremg@gmail.com</div>
                <div>ინსტაგრამი:dmgebr959</div>
            </div>
        </div>
        <div id = "buba" class="contacts">
            <img src="images/buba.webp" alt="buba photo" class="photos">
            <div class="contact-holder">
                <div>ანატოლი-ბუბა მაცუკატოვი</div>
                <div>ტელეფონი:591-07-05-55</div>
                <div>ელ. ფოსტა:anatolimatsukatov@gmail.com</div>
                <div>ინსტაგრამი:anatolimatsukatov</div>
            </div>
        </div>
        <div id = "tamari" class="contacts">
            <img src="images/tamari.jpg" alt="tamari photo" class="photos">
            <div class="contact-holder">
                <div>თამარ მელიქიძე</div>
                <div>ტელეფონი:557-97-76-80</div>
                <div>ელ. ფოსტა:tamovangoga@gmail.com</div>
                <div>ინსტაგრამი:tamar_melikidze</div>
            </div>
        </div>
        <div id="luka" class="contacts">
            <img src="images/zura.jpg" alt="luka photo" class="photos">
            <div class="contact-holder">
                <div>ზურა ბერიძე</div>
                <div>ტელეფონი:501-44-39-71</div>
                <div>ელ. ფოსტა:zberidze405@gmail.com</div>
                <div>ინსტაგრამი:xrayz_09</div>

            </div>

        </div>
    </div>
    <div id="column2" class="column">
        <div id="maiko" class="contacts">
            <img src="images/maiko.jpg" alt="maiko photo" class="photos">
            <div class="contact-holder">
                <div>მაიკო ზაზაძე</div>
                <div>ტელეფონი:557-73-33-63</div>
                <div>ელ. ფოსტა:zazadzemaiko666@gmail.com</div>
                <div>ინსტაგრამი:maikooo_222</div>
            </div>
        </div>
        <div id="data" class="contacts">
            <img src="images/data.jpg" alt="data photo" class="photos">
            <div class="contact-holder">
                <div>დათა იაკობაძე</div>
                <div>ტელეფონი:599-74-72-22</div>
                <div>ელ. ფოსტა:dataaiakobadzee@gmail.com</div>
                <div>ინსტაგრამი:data_iakobadze</div>
            </div>
        </div>
        <div id="luka" class="contacts">
            <img src="images/luka.jpg" alt="luka photo" class="photos">
            <div class="contact-holder">
                <div>ლუკა ბუცხრიკიძე</div>
                <div>ტელეფონი:595-17-75-55</div>
                <div>ელ. ფოსტა:lukabucxro2@gmail.com</div>
                <div>ინსტაგრამი:crypt.of.system</div>
            </div>
        </div>
    </div>
  `
})

document.getElementById("questions").addEventListener("click", () => {
    window.open("http://moazrovne.net/chgk/", "_blank");
});

document.addEventListener("click", (e) => {
    if (e.target.id === "reg-button") {
        window.location.href = "register.html";
    }
});
