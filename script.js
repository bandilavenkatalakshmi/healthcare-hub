/* =========================================================
   HEALTHCARE HUB
   Main JavaScript
   ========================================================= */


/* ================= SAMPLE DISEASE DATA ================= */

const diseases = [

    {
        name: "Diabetes",
        category: "Metabolic Disease",
        icon: "fa-droplet",
        short: "A condition involving high blood glucose levels.",
        causes: [
            "Family history",
            "Overweight or obesity",
            "Physical inactivity",
            "Unhealthy dietary patterns",
            "Certain medical conditions"
        ],
        symptoms: [
            "Increased thirst",
            "Frequent urination",
            "Increased hunger",
            "Fatigue",
            "Blurred vision"
        ],
        prevention: [
            "Maintain a healthy weight",
            "Exercise regularly",
            "Eat a balanced diet",
            "Limit highly processed foods",
            "Attend recommended health check-ups"
        ],
        action:
            "If symptoms or concerns are present, consult a qualified healthcare professional. Blood glucose testing may be recommended by a clinician."
    },


    {
        name: "Hypertension",
        category: "Cardiovascular Condition",
        icon: "fa-heart-pulse",
        short: "Persistently elevated blood pressure.",
        causes: [
            "Family history",
            "High sodium intake",
            "Physical inactivity",
            "Excess body weight",
            "Stress and other health factors"
        ],
        symptoms: [
            "Often no noticeable symptoms",
            "Headache in some cases",
            "Dizziness in some cases",
            "Vision changes in severe cases",
            "Shortness of breath in severe cases"
        ],
        prevention: [
            "Monitor blood pressure",
            "Reduce excessive salt intake",
            "Exercise regularly",
            "Maintain a healthy weight",
            "Avoid tobacco"
        ],
        action:
            "Regular blood pressure monitoring is important. Seek medical advice if readings are repeatedly high or symptoms are concerning."
    },


    {
        name: "Asthma",
        category: "Respiratory Disease",
        icon: "fa-lungs",
        short: "A condition that can cause narrowing and inflammation of airways.",
        causes: [
            "Genetic factors",
            "Allergens",
            "Air pollution",
            "Respiratory infections",
            "Smoke exposure"
        ],
        symptoms: [
            "Wheezing",
            "Coughing",
            "Chest tightness",
            "Shortness of breath",
            "Symptoms that may worsen at night"
        ],
        prevention: [
            "Identify personal triggers",
            "Avoid tobacco smoke",
            "Reduce exposure to known allergens",
            "Follow a clinician's treatment plan",
            "Keep prescribed medication available"
        ],
        action:
            "People with asthma should follow their healthcare professional's action plan. Severe breathing difficulty requires urgent medical attention."
    },


    {
        name: "Dengue",
        category: "Viral Infection",
        icon: "fa-bug",
        short: "A viral infection commonly spread by infected mosquitoes.",
        causes: [
            "Bite from an infected mosquito",
            "Mosquito breeding around stagnant water",
            "High mosquito exposure",
            "Poor vector-control conditions"
        ],
        symptoms: [
            "Fever",
            "Headache",
            "Body or joint aches",
            "Nausea",
            "Skin rash"
        ],
        prevention: [
            "Use mosquito repellent",
            "Wear protective clothing",
            "Remove standing water",
            "Use window and door screens",
            "Follow local mosquito-control advice"
        ],
        action:
            "Fever with suspected dengue should be evaluated by a healthcare professional. Warning signs such as severe abdominal pain, persistent vomiting or bleeding need urgent care."
    },


    {
        name: "Malaria",
        category: "Parasitic Infection",
        icon: "fa-mosquito",
        short: "A mosquito-borne disease caused by malaria parasites.",
        causes: [
            "Bite from an infected mosquito",
            "Exposure in malaria-endemic areas",
            "Lack of mosquito protection",
            "Certain environmental conditions"
        ],
        symptoms: [
            "Fever",
            "Chills",
            "Sweating",
            "Headache",
            "Weakness"
        ],
        prevention: [
            "Use mosquito nets",
            "Use insect repellent",
            "Wear protective clothing",
            "Reduce mosquito breeding areas",
            "Follow travel health advice"
        ],
        action:
            "Fever after possible malaria exposure should be medically evaluated promptly because malaria can become serious."
    },


    {
        name: "Common Cold",
        category: "Respiratory Infection",
        icon: "fa-head-side-cough",
        short: "A common viral infection of the upper respiratory tract.",
        causes: [
            "Respiratory viruses",
            "Close contact with infected people",
            "Respiratory droplets",
            "Touching contaminated surfaces"
        ],
        symptoms: [
            "Runny nose",
            "Sneezing",
            "Sore throat",
            "Cough",
            "Mild fatigue"
        ],
        prevention: [
            "Wash hands regularly",
            "Avoid close contact with sick people",
            "Cover coughs and sneezes",
            "Avoid touching eyes and nose",
            "Maintain good general hygiene"
        ],
        action:
            "Most common colds improve with rest and supportive care. Seek medical advice if symptoms are severe, persistent or unusual."
    },


    {
        name: "Tuberculosis",
        category: "Bacterial Infection",
        icon: "fa-lungs-virus",
        short: "An infectious disease that most often affects the lungs.",
        causes: [
            "Infection with Mycobacterium tuberculosis",
            "Close prolonged exposure",
            "Crowded living conditions",
            "Reduced immune protection"
        ],
        symptoms: [
            "Persistent cough",
            "Fever",
            "Night sweats",
            "Weight loss",
            "Fatigue"
        ],
        prevention: [
            "Seek testing for persistent symptoms",
            "Follow prescribed treatment completely",
            "Maintain good ventilation",
            "Follow public-health guidance",
            "Use recommended preventive measures"
        ],
        action:
            "A persistent cough or other concerning symptoms should be evaluated by a healthcare professional. Tuberculosis is treatable when properly diagnosed and treated."
    },


    {
        name: "Anemia",
        category: "Blood Condition",
        icon: "fa-heart",
        short: "A condition where the blood has reduced oxygen-carrying capacity.",
        causes: [
            "Iron deficiency",
            "Vitamin deficiencies",
            "Blood loss",
            "Certain chronic diseases",
            "Inherited conditions"
        ],
        symptoms: [
            "Tiredness",
            "Weakness",
            "Pale skin",
            "Shortness of breath",
            "Dizziness"
        ],
        prevention: [
            "Eat nutrient-rich foods",
            "Include iron-containing foods",
            "Address causes of blood loss",
            "Follow medical advice",
            "Have testing when recommended"
        ],
        action:
            "Do not self-diagnose anemia from symptoms alone. A healthcare professional may recommend blood tests to identify the cause."
    },


    {
        name: "Heart Disease",
        category: "Cardiovascular Disease",
        icon: "fa-heart",
        short: "A broad group of conditions affecting the heart and blood vessels.",
        causes: [
            "High blood pressure",
            "High cholesterol",
            "Smoking",
            "Diabetes",
            "Family history"
        ],
        symptoms: [
            "Chest discomfort",
            "Shortness of breath",
            "Fatigue",
            "Dizziness",
            "Swelling in some conditions"
        ],
        prevention: [
            "Do not smoke",
            "Exercise regularly",
            "Eat a balanced diet",
            "Manage blood pressure",
            "Manage cholesterol and diabetes"
        ],
        action:
            "Chest pressure, severe breathing difficulty, fainting or other possible heart-emergency symptoms require immediate medical attention."
    },


    {
        name: "Obesity",
        category: "Metabolic Condition",
        icon: "fa-weight-scale",
        short: "Excess body fat that may increase health risks.",
        causes: [
            "Energy imbalance",
            "Physical inactivity",
            "Dietary patterns",
            "Genetic factors",
            "Certain medications or medical conditions"
        ],
        symptoms: [
            "Increased body weight",
            "Reduced physical stamina",
            "Breathing difficulties",
            "Joint discomfort",
            "Sleep problems in some people"
        ],
        prevention: [
            "Eat balanced meals",
            "Stay physically active",
            "Get adequate sleep",
            "Limit highly processed foods",
            "Seek professional guidance when needed"
        ],
        action:
            "Healthy weight management should be gradual and individualized. A healthcare professional or registered dietitian can provide appropriate guidance."
    },


    {
        name: "Migraine",
        category: "Neurological Condition",
        icon: "fa-brain",
        short: "A neurological condition that can cause recurring headaches.",
        causes: [
            "Genetic factors",
            "Stress",
            "Sleep changes",
            "Certain foods or drinks",
            "Hormonal changes"
        ],
        symptoms: [
            "Moderate to severe headache",
            "Nausea",
            "Sensitivity to light",
            "Sensitivity to sound",
            "Visual aura in some people"
        ],
        prevention: [
            "Maintain regular sleep",
            "Stay hydrated",
            "Identify personal triggers",
            "Manage stress",
            "Follow medical advice"
        ],
        action:
            "A sudden severe headache or headache with neurological symptoms needs urgent medical evaluation."
    },


    {
        name: "Food Poisoning",
        category: "Digestive Illness",
        icon: "fa-utensils",
        short: "Illness caused by contaminated food or beverages.",
        causes: [
            "Bacteria",
            "Viruses",
            "Parasites",
            "Toxins",
            "Unsafe food handling"
        ],
        symptoms: [
            "Nausea",
            "Vomiting",
            "Diarrhea",
            "Abdominal pain",
            "Fever in some cases"
        ],
        prevention: [
            "Wash hands",
            "Cook food thoroughly",
            "Keep food refrigerated appropriately",
            "Avoid contaminated water",
            "Prevent cross-contamination"
        ],
        action:
            "Maintaining hydration is important. Severe dehydration, blood in stool, persistent vomiting or serious symptoms require medical care."
    }

];


/* ================= DONOR DATA ================= */

const donors = [

    {
        name: "Arjun Kumar",
        age: 24,
        blood: "O+",
        area: "Rajahmundry",
        status: "Available"
    },

    {
        name: "Priya Sharma",
        age: 26,
        blood: "A+",
        area: "Rajahmundry",
        status: "Available"
    },

    {
        name: "Rahul Reddy",
        age: 29,
        blood: "B+",
        area: "Kakinada",
        status: "Available"
    },

    {
        name: "Sneha Rao",
        age: 23,
        blood: "O-",
        area: "Vijayawada",
        status: "Available"
    },

    {
        name: "Kiran Varma",
        age: 31,
        blood: "AB+",
        area: "Visakhapatnam",
        status: "Available"
    },

    {
        name: "Anjali Devi",
        age: 27,
        blood: "B-",
        area: "Rajahmundry",
        status: "Available"
    },

    {
        name: "Vamsi Krishna",
        age: 25,
        blood: "A-",
        area: "Kakinada",
        status: "Available"
    },

    {
        name: "Meghana Das",
        age: 30,
        blood: "AB-",
        area: "Visakhapatnam",
        status: "Available"
    },

    {
        name: "Sai Teja",
        age: 28,
        blood: "O+",
        area: "Vijayawada",
        status: "Available"
    }

];


/* ================= HOSPITAL DATA ================= */

const hospitals = [

    {
        name: "City General Hospital",
        area: "Rajahmundry",
        purpose:
            "Provides general medical care, emergency services and common diagnostic services.",
        services: [
            "Emergency Care",
            "General Medicine",
            "Diagnostics",
            "Surgery"
        ]
    },

    {
        name: "Community Health Centre",
        area: "Kakinada",
        purpose:
            "Provides primary and community healthcare services, routine consultations and preventive care.",
        services: [
            "Primary Care",
            "Vaccination",
            "Health Checkups",
            "Pharmacy"
        ]
    },

    {
        name: "Advanced Heart Care Centre",
        area: "Vijayawada",
        purpose:
            "Specialized facility focused on cardiovascular evaluation, treatment and follow-up.",
        services: [
            "Cardiology",
            "ECG",
            "Heart Care",
            "Diagnostics"
        ]
    },

    {
        name: "Regional Medical Institute",
        area: "Visakhapatnam",
        purpose:
            "Large medical facility offering multiple specialties, diagnostics and specialist consultations.",
        services: [
            "Multiple Specialties",
            "ICU",
            "Diagnostics",
            "Surgery"
        ]
    },

    {
        name: "Women's Health Centre",
        area: "Rajahmundry",
        purpose:
            "Focused on women's health, maternity services and related medical care.",
        services: [
            "Maternity",
            "Gynecology",
            "Diagnostics",
            "Counselling"
        ]
    },

    {
        name: "Children's Care Hospital",
        area: "Kakinada",
        purpose:
            "Provides pediatric consultations and healthcare services for children.",
        services: [
            "Pediatrics",
            "Vaccination",
            "Emergency Care",
            "Diagnostics"
        ]
    }

];


/* ================= INITIALIZATION ================= */

document.addEventListener("DOMContentLoaded", function () {

    renderDiseases(diseases);

    renderDonors(donors);

    renderHospitals(hospitals);

    setupKeyboardEvents();

});


/* ================= LOGIN ================= */

function enterWebsite() {

    const usernameInput =
        document.getElementById("username");

    const username =
        usernameInput.value.trim();

    const error =
        document.getElementById("loginError");


    if (username.length < 2) {

        error.textContent =
            "Please enter your name to continue.";

        usernameInput.focus();

        return;
    }


    if (!/^[a-zA-Z\s]+$/.test(username)) {

        error.textContent =
            "Please enter a valid name.";

        usernameInput.focus();

        return;
    }


    localStorage.setItem(
        "healthCareUsername",
        username
    );


    document.getElementById("welcomeScreen")
        .classList.add("hidden");

    document.getElementById("mainWebsite")
        .classList.remove("hidden");


    document.getElementById("displayUsername")
        .textContent = username;

    document.getElementById("heroUsername")
        .textContent = username;


    showSection("home");

}


/* ================= LOGOUT ================= */

function logout() {

    localStorage.removeItem(
        "healthCareUsername"
    );

    document.getElementById("mainWebsite")
        .classList.add("hidden");

    document.getElementById("welcomeScreen")
        .classList.remove("hidden");

    document.getElementById("username")
        .value = "";

}


/* ================= NAVIGATION ================= */

function showSection(sectionId) {

    const sections =
        document.querySelectorAll(".page-section");


    sections.forEach(section => {

        section.classList.remove(
            "active-section"
        );

    });


    const target =
        document.getElementById(sectionId);


    if (target) {

        target.classList.add(
            "active-section"
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


/* ================= DISEASE RENDERING ================= */

function renderDiseases(data) {

    const grid =
        document.getElementById("diseaseGrid");


    if (!data.length) {

        grid.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-magnifying-glass"></i>
                <h3>No diseases found</h3>
                <p>Try searching with another disease name.</p>
            </div>
        `;

        return;
    }


    grid.innerHTML = data.map((disease, index) => `

        <article
            class="disease-item"
            onclick="openDisease(${diseases.indexOf(disease)})">

            <div class="disease-icon">
                <i class="fa-solid ${disease.icon}"></i>
            </div>

            <div>
                <h3>${disease.name}</h3>

                <p>
                    ${disease.category}
                </p>
            </div>

            <i class="fa-solid fa-chevron-right disease-arrow"></i>

        </article>

    `).join("");

}


/* ================= DISEASE SEARCH ================= */

function searchDiseases() {

    const query =
        document.getElementById("diseaseSearch")
            .value
            .toLowerCase()
            .trim();


    const filtered =
        diseases.filter(disease =>

            disease.name
                .toLowerCase()
                .includes(query)

            ||

            disease.category
                .toLowerCase()
                .includes(query)

        );


    renderDiseases(filtered);

}


/* ================= DISEASE MODAL ================= */

function openDisease(index) {

    const disease =
        diseases[index];


    if (!disease) return;


    const content =
        document.getElementById(
            "diseaseModalContent"
        );


    content.innerHTML = `

        <div class="disease-modal-title">

            <div class="disease-modal-icon">

                <i class="fa-solid ${disease.icon}"></i>

            </div>

            <div>

                <h2>${disease.name}</h2>

                <p>${disease.category}</p>

            </div>

        </div>


        <div class="detail-section">

            <h3>
                <i class="fa-solid fa-circle-info"></i>
                What is it?
            </h3>

            <p>
                ${disease.short}
            </p>

        </div>


        <div class="detail-section">

            <h3>
                <i class="fa-solid fa-triangle-exclamation"></i>
                How can it occur?
            </h3>

            <ul class="detail-list">

                ${disease.causes.map(cause => `
                    <li>${cause}</li>
                `).join("")}

            </ul>

        </div>


        <div class="detail-section">

            <h3>
                <i class="fa-solid fa-stethoscope"></i>
                Common signs and symptoms
            </h3>

            <ul class="detail-list">

                ${disease.symptoms.map(symptom => `
                    <li>${symptom}</li>
                `).join("")}

            </ul>

        </div>


        <div class="detail-section">

            <h3>
                <i class="fa-solid fa-shield-heart"></i>
                How can risk be reduced?
            </h3>

            <ul class="detail-list">

                ${disease.prevention.map(item => `
                    <li>${item}</li>
                `).join("")}

            </ul>

        </div>


        <div class="warning-box">

            <strong>
                <i class="fa-solid fa-user-doctor"></i>
                What should you do?
            </strong>

            <br>

            ${disease.action}

        </div>

    `;


    openModal("diseaseModal");

}


/* ================= DONOR RENDERING ================= */

function renderDonors(data) {

    const grid =
        document.getElementById("donorGrid");


    if (!data.length) {

        grid.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-droplet"></i>
                <h3>No matching donors</h3>
                <p>
                    Try another blood group or area.
                </p>
            </div>
        `;

        return;
    }


    grid.innerHTML = data.map(donor => `

        <article class="donor-card">

            <div class="donor-top">

                <div class="donor-avatar">

                    ${getInitials(donor.name)}

                </div>

                <div>

                    <h3>${donor.name}</h3>

                    <span>
                        ${donor.age} years old
                    </span>

                </div>

                <div class="blood-group">
                    ${donor.blood}
                </div>

            </div>


            <div class="donor-info">

                <div>

                    <small>
                        <i class="fa-solid fa-location-dot"></i>
                        Area
                    </small>

                    <strong>
                        ${donor.area}
                    </strong>

                </div>


                <div>

                    <small>
                        Blood Group
                    </small>

                    <strong>
                        ${donor.blood}
                    </strong>

                </div>

            </div>


            <div class="available">

                <i class="fa-solid fa-circle-check"></i>

                ${donor.status}

            </div>

        </article>

    `).join("");

}


/* ================= DONOR FILTER ================= */

function filterDonors() {

    const blood =
        document.getElementById("bloodGroup").value;

    const area =
        document.getElementById("donorArea").value;


    const filtered =
        donors.filter(donor => {

            const bloodMatch =
                blood === "all" ||
                donor.blood === blood;

            const areaMatch =
                area === "all" ||
                donor.area === area;

            return bloodMatch && areaMatch;

        });


    renderDonors(filtered);

}


/* ================= HOSPITAL RENDERING ================= */

function renderHospitals(data) {

    const grid =
        document.getElementById("hospitalGrid");


    if (!data.length) {

        grid.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-hospital"></i>
                <h3>No hospitals found</h3>
                <p>
                    Try searching another hospital or area.
                </p>
            </div>
        `;

        return;
    }


    grid.innerHTML = data.map(hospital => `

        <article class="hospital-card-item">

            <div class="hospital-top">

                <div class="hospital-icon">

                    <i class="fa-solid fa-hospital"></i>

                </div>

                <div>

                    <h3>
                        ${hospital.name}
                    </h3>

                    <div class="location">

                        <i class="fa-solid fa-location-dot"></i>

                        ${hospital.area}

                    </div>

                </div>

            </div>


            <div class="hospital-purpose">

                <strong>
                    <i class="fa-solid fa-circle-info"></i>
                    Purpose / Main Services
                </strong>

                <p>
                    ${hospital.purpose}
                </p>

            </div>


            <div class="services">

                ${hospital.services.map(service => `
                    <span class="service-tag">
                        ${service}
                    </span>
                `).join("")}

            </div>

        </article>

    `).join("");

}


/* ================= HOSPITAL SEARCH ================= */

function searchHospitals() {

    const query =
        document.getElementById("hospitalSearch")
            .value
            .toLowerCase()
            .trim();


    const filtered =
        hospitals.filter(hospital => {

            const fullText =
                `
                ${hospital.name}
                ${hospital.area}
                ${hospital.purpose}
                ${hospital.services.join(" ")}
                `.toLowerCase();


            return fullText.includes(query);

        });


    renderHospitals(filtered);

}


/* ================= BMI ================= */

function openBMI() {

    document.getElementById("bmiResult")
        .innerHTML = "";

    document.getElementById("weight")
        .value = "";

    document.getElementById("height")
        .value = "";

    openModal("bmiModal");

}


function calculateBMI() {

    const weight =
        parseFloat(
            document.getElementById("weight").value
        );

    const height =
        parseFloat(
            document.getElementById("height").value
        );


    const result =
        document.getElementById("bmiResult");


    if (!weight || !height || weight <= 0 || height <= 0) {

        result.innerHTML = `
            <div class="warning-box">
                Please enter valid height and weight values.
            </div>
        `;

        return;
    }


    const heightMeters =
        height / 100;


    const bmi =
        weight /
        (heightMeters * heightMeters);


    let category = "";


    if (bmi < 18.5) {

        category = "Below the commonly used healthy BMI range.";

    } else if (bmi < 25) {

        category = "Within the commonly used healthy BMI range.";

    } else if (bmi < 30) {

        category = "Above the commonly used healthy BMI range.";

    } else {

        category = "In the obesity BMI category.";

    }


    result.innerHTML = `

        <div class="bmi-result">

            <h3>
                ${bmi.toFixed(1)}
            </h3>

            <p>
                ${category}
            </p>

            <br>

            <small>
                BMI is a screening measure and does not diagnose
                individual health conditions.
            </small>

        </div>

    `;

}


/* ================= HEALTH TIPS ================= */

function openTips() {

    openModal("tipsModal");

}


/* ================= FIRST AID ================= */

function openFirstAid() {

    openModal("firstAidModal");

}


/* ================= MODAL FUNCTIONS ================= */

function openModal(id) {

    const modal =
        document.getElementById(id);

    if (modal) {

        modal.classList.add("show");

        document.body.style.overflow =
            "hidden";

    }

}


function closeModal(id) {

    const modal =
        document.getElementById(id);

    if (modal) {

        modal.classList.remove("show");

        document.body.style.overflow =
            "";

    }

}


/* Close modal by clicking outside */

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("modal")) {

        event.target.classList.remove("show");

        document.body.style.overflow = "";

    }

});


/* ================= UTILITY ================= */

function getInitials(name) {

    return name
        .split(" ")
        .map(word => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

}


/* ================= KEYBOARD EVENTS ================= */

function setupKeyboardEvents() {

    const username =
        document.getElementById("username");


    if (username) {

        username.addEventListener(
            "keypress",
            function (event) {

                if (event.key === "Enter") {

                    enterWebsite();

                }

            }
        );

    }


    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                document.querySelectorAll(
                    ".modal.show"
                ).forEach(modal => {

                    modal.classList.remove("show");

                });

                document.body.style.overflow = "";

            }

        }
    );

}


/* ================= LOAD SAVED USER ================= */

const savedUsername =
    localStorage.getItem(
        "healthCareUsername"
    );


if (savedUsername) {

    const welcomeScreen =
        document.getElementById("welcomeScreen");

    const mainWebsite =
        document.getElementById("mainWebsite");


    if (welcomeScreen && mainWebsite) {

        welcomeScreen.classList.add("hidden");

        mainWebsite.classList.remove("hidden");


        document.getElementById(
            "displayUsername"
        ).textContent = savedUsername;


        document.getElementById(
            "heroUsername"
        ).textContent = savedUsername;

    }

}