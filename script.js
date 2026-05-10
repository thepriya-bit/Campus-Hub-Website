// ══════════════ DATA ══════════════

const notices = [
    {
        title: "Hackathon Registrations Open",
        desc: "Registrations are now open for the inter-school AI Hackathon.",
        category: "event"
    },

    {
        title: "Mid Semester Exam Notice",
        desc: "Mid semester exams will begin from 18th September.",
        category: "exam"
    },

    {
        title: "Campus WiFi Maintenance",
        desc: "Internet services may be interrupted tonight from 11 PM.",
        category: "general"
    }
];

const lostFound = [
    {
        title: "Lost Calculator",
        desc: "Black Casio calculator lost near CSE Lab.",
        type: "lost"
    },

    {
        title: "Found ID Card",
        desc: "An AKU student ID card was found near cafeteria.",
        type: "found"
    }
];

const schools = [
    {
        name: "School of Engineering & Technology",
        count: "14 active opportunities"
    },

    {
        name: "School of Business",
        count: "8 active opportunities"
    },

    {
        name: "School of Pharmacy",
        count: "5 active opportunities"
    },

    {
        name: "School of Health Sciences",
        count: "6 active opportunities"
    },

    {
        name: "School of Basic Sciences",
        count: "4 active opportunities"
    },

    {
        name: "School of Social Sciences",
        count: "7 active opportunities"
    },

    {
        name: "School of Computing Sciences",
        count: "7 active opportunities"
    },

    {
        name: "School of Nursing",
        count: "2 active opportunities"
    }
];

const schoolOpportunities = {

    "School of Computing Sciences":[

        {
            type:"internship",
            title:"Web Dev Internship Team",
            desc:"Need MERN stack students for startup project."
        }

    ],

    "School of Engineering & Technology":[

        {
            type:"event",
            title:"Robotics Workshop",
            desc:"Need volunteers for robotics exhibition."
        },

        {
            type:"hackathon",
            title:"Circuit Design Competition",
            desc:"Looking for electronics enthusiasts."
        }

    ],

    "School of Nursing":[],

    "School of Pharmacy":[],

    "School of Business":[

        {
            type:"internship",
            title:"Marketing Internship",
            desc:"Need social media and branding students."
        }

    ],

    "School of Health Sciences":[

        {
            type:"volunteer",
            title:"Blood Donation Drive",
            desc:"Volunteers needed for awareness campaign."
        }

    ],

    "School of Basic Sciences":[

        {
            type:"event",
            title:"Science Exhibition",
            desc:"Physics and Chemistry models invited."
        }

    ],

    "School of Social Sciences":[

        {
            type:"event",
            title:"Debate Competition",
            desc:"Open for students interested in public speaking."
        }

    ]

};

let currentOpps = [];
let currentSchoolName = "";

// ══════════════ LOAD USER-POSTED DATA FROM LOCALSTORAGE ══════════════
// Runs once. Any item the user posted before gets merged into the
// live arrays so they appear alongside the demo data.

(function loadFromStorage(){

    const savedNotices =
    JSON.parse(localStorage.getItem("cp_notices_user") || "[]");

    savedNotices.forEach(function(n){ notices.unshift(n); });

    const savedLF =
    JSON.parse(localStorage.getItem("cp_lf_user") || "[]");

    savedLF.forEach(function(i){ lostFound.unshift(i); });

    const savedOpps =
    JSON.parse(localStorage.getItem("cp_opps_user") || "{}");

    Object.keys(savedOpps).forEach(function(schoolName){

        if(!schoolOpportunities[schoolName]){
            schoolOpportunities[schoolName] = [];
        }

        savedOpps[schoolName].forEach(function(o){
            schoolOpportunities[schoolName].unshift(o);
        });

    });

})();

// ══════════════ RENDER NOTICES ══════════════

function renderNotices(data){

    const grid = document.getElementById("notices-grid");

    grid.innerHTML = "";

    if(!data.length){

        grid.innerHTML = `
        <div class="empty-state">
            <div class="empty-icon"><i class="ti ti-speakerphone"></i></div>
            <div class="empty-title">No notices here yet</div>
            <div class="empty-desc">Post the first announcement.</div>
        </div>`;

        return;
    }

    data.forEach((item, index)=>{

        grid.innerHTML += `

        <div class="card">
        
            <div class="card-top">

                <div class="card-title">
                    ${item.title}
                </div>

                <div class="badge-badges">
                    ${item.urgent ? `<span class="badge badge-urgent">Urgent</span>` : ""}
                    <span class="badge badge-${item.category}">
                        ${capFirst(item.category)}
                    </span>
                </div>

            </div>

            <div class="card-desc">
                ${item.desc}
            </div>
            <button class="btn-delete" onclick="deleteNotice(${index})">
    <i class="ti ti-trash"></i> Delete
</button>

            <div class="card-meta">
                ${item.date ? `<span class="card-date"><i class="ti ti-calendar"></i> ${fmtDate(item.date)}</span>` : ""}
                ${item.by   ? `<span class="card-by"> · ${item.by}</span>` : ""}
            </div>

        </div>


        `;
    });
}

// ══════════════ FILTER NOTICES ══════════════

function filterNotices(type,btn){

    document.querySelectorAll("#filter-notices .filter-btn")
    .forEach(b=>b.classList.remove("active"));

    btn.classList.add("active");

    if(type==="all"){
        renderNotices(notices);
        return;
    }

    const filtered =
    notices.filter(n=>n.category===type);

    renderNotices(filtered);
}

// ══════════════ RENDER LOST FOUND ══════════════

function renderLF(data){

    const grid = document.getElementById("lf-grid");

    grid.innerHTML = "";

    if(!data.length){

        grid.innerHTML = `
        <div class="empty-state">
            <div class="empty-icon"><i class="ti ti-search"></i></div>
            <div class="empty-title">Nothing reported yet</div>
            <div class="empty-desc">Report a lost or found item above.</div>
        </div>`;

        return;
    }

    data.forEach((item, index)=>{

        grid.innerHTML += `

        <div class="card">

            <div class="card-top">

                <div class="card-title">
                    ${item.title}
                </div>

                <span class="badge badge-${item.type}">
                    ${item.type === "lost" ? "🔴 Lost" : "🟢 Found"}
                </span>

            </div>

            <div class="card-desc">
                ${item.desc || ""}
            </div>
            <button class="btn-delete" onclick="deleteLF(${index})">
    <i class="ti ti-trash"></i> Delete
</button>

            <div class="card-meta">
                ${item.location ? `<span class="card-date"><i class="ti ti-map-pin"></i> ${item.location}</span>` : ""}
                ${item.date     ? `<span class="card-date"> · ${fmtDate(item.date)}</span>` : ""}
            </div>

            ${item.contact ? `<div class="card-contact"><i class="ti ti-phone"></i> ${item.contact}</div>` : ""}

        </div>

        `;
    });
}

// ══════════════ FILTER LOST FOUND ══════════════

function filterLF(type,btn){

    document.querySelectorAll("#filter-lf .filter-btn")
    .forEach(b=>b.classList.remove("active"));

    btn.classList.add("active");

    if(type==="all"){
        renderLF(lostFound);
        return;
    }

    const filtered =
    lostFound.filter(item=>item.type===type);

    renderLF(filtered);
}

// ══════════════ RENDER SCHOOLS ══════════════

function renderSchools(){

    const grid =
    document.getElementById("schools-grid");

    grid.innerHTML = "";

    schools.forEach((school,index)=>{

        const oppCount =
        (schoolOpportunities[school.name] || []).length;

        grid.innerHTML += `

        <div class="school-card"
        onclick="openSchool(${index})">

            <div class="school-card-icon">
                <i class="ti ti-building"></i>
            </div>

            <div class="school-card-name">
                ${school.name}
            </div>

            <div class="school-card-count">
                ${oppCount} active opportunit${oppCount === 1 ? "y" : "ies"}
            </div>

            <div class="school-card-arrow">
                View opportunities →
            </div>

        </div>

        `;
    });
}

// ══════════════ OPEN SCHOOL ══════════════

function openSchool(index){

    const school = schools[index];

    currentSchoolName = school.name;

    currentOpps =
    schoolOpportunities[school.name] || [];

    // show the detail section (hidden by default in HTML)
    document
    .getElementById("school-detail-section")
    .style.display = "block";

    const header =
    document.getElementById("school-detail-header");

    header.innerHTML = `

    <div class="page-header">

        <div>

            <button class="btn-back"
            onclick="hideSchoolDetail()">
                <i class="ti ti-arrow-left"></i> All Schools
            </button>

            <div class="page-header-tag">
                School Opportunities
            </div>

            <div class="page-header-title">
                ${school.name}
            </div>

            <div class="page-header-sub">
                Student collaborations, recruitment and events
            </div>

        </div>

        <button class="btn-primary"
        onclick="openModal('modal-opp')">

            <i class="ti ti-plus"></i>
            Post Opportunity

        </button>

    </div>

    `;

    // reset opportunity filter buttons
    document.querySelectorAll("#filter-opps .filter-btn")
    .forEach((b,i)=>b.classList.toggle("active", i===0));

    renderOpps(currentOpps);

    document
    .getElementById("school-detail-section")
    .scrollIntoView({ behavior:"smooth" });
}

// ══════════════ HIDE SCHOOL DETAIL ══════════════

function hideSchoolDetail(){

    document
    .getElementById("school-detail-section")
    .style.display = "none";

    currentSchoolName = "";
    currentOpps = [];

    document.getElementById("schools-section")
    .scrollIntoView({ behavior:"smooth" });
}

// ══════════════ RENDER OPPORTUNITIES ══════════════

function renderOpps(data){

    const grid = document.getElementById("opps-grid");

    grid.innerHTML = "";

    if(!data.length){

        grid.innerHTML = `
        <div class="empty-state">
            <div class="empty-icon"><i class="ti ti-bulb"></i></div>
            <div class="empty-title">No opportunities posted yet</div>
            <div class="empty-desc">Be the first to post one for this school.</div>
        </div>`;

        return;
    }

    data.forEach((item,index)=>{

        const skillsHtml = item.skills && item.skills.length
            ? `<div class="skills-list">
                ${item.skills.map(sk=>`<span class="badge badge-skill">${sk}</span>`).join("")}
               </div>`
            : "";

        grid.innerHTML += `

        <div class="card">

            <div class="card-top">

                <div class="card-title">
                    ${item.title}
                </div>

                ${item.type && item.type !== "none"
                    ? `<span class="badge badge-type">${capFirst(item.type)}</span>`
                    : ""}

            </div>

            <div class="card-desc">
                ${item.desc || ""}
            </div>
            <button class="btn-delete" onclick="deleteOpp(${index})">
    <i class="ti ti-trash"></i> Delete
</button>

            ${skillsHtml}

            <div class="opp-footer">
                ${item.seats
                    ? `<span class="seats-text"><i class="ti ti-users"></i> ${item.seats} seat${item.seats != 1 ? "s" : ""} available</span>`
                    : ""}
                ${item.deadline
                    ? `<span class="deadline-text">Deadline: ${fmtDate(item.deadline)}</span>`
                    : ""}
            </div>

            ${item.contact
                ? `<div class="card-contact"><i class="ti ti-mail"></i> ${item.contact}</div>`
                : ""}

            ${item.by
                ? `<div class="card-by" style="margin-top:4px;font-size:11px">Posted by: ${item.by}</div>`
                : ""}

        </div>

        `;
    });
}

// ══════════════ FILTER OPPORTUNITIES ══════════════

function filterOpps(type,btn){

    document.querySelectorAll("#filter-opps .filter-btn")
    .forEach(b=>b.classList.remove("active"));

    btn.classList.add("active");

    if(type==="all"){
        renderOpps(currentOpps);
        return;
    }

    const filtered =
    currentOpps.filter(item=>item.type===type);

    renderOpps(filtered);
}

// ══════════════ MODALS ══════════════

function openModal(id){

    document
    .getElementById(id)
    .style.display = "flex";
}

function closeModal(id){

    document
    .getElementById(id)
    .style.display = "none";
}

// close when clicking the dark overlay behind the modal
function overlayClose(e, id){

    if(e.target === document.getElementById(id)){
        closeModal(id);
    }
}

// ══════════════ LOST & FOUND TYPE TOGGLE ══════════════

let _lfType = "lost";

function setLFType(t){

    _lfType = t;

    document.getElementById("lft-lost")
    .classList.toggle("active", t === "lost");

    document.getElementById("lft-found")
    .classList.toggle("active", t === "found");
}

// ══════════════ SUBMIT: NOTICE ══════════════

function submitNotice(){

    const title = getVal("n-title");
    const desc  = getVal("n-desc");

    if(!title || !desc){
        alert("Please fill in title and description.");
        return;
    }

    const newNotice = {
        title:    title,
        desc:     desc,
        category: document.getElementById("n-type").value,
        date:     getVal("n-date"),
        urgent:   document.getElementById("n-urgent").checked,
        by:       getVal("n-by") || "Anonymous"
    };

    // add to live array
    notices.unshift(newNotice);

    // save to localStorage
    const saved =
    JSON.parse(localStorage.getItem("cp_notices_user") || "[]");
    saved.unshift(newNotice);
    localStorage.setItem("cp_notices_user", JSON.stringify(saved));

    // clear form
    ["n-title","n-desc","n-by","n-date"].forEach(id=>{
        document.getElementById(id).value = "";
    });
    document.getElementById("n-urgent").checked = false;

    closeModal("modal-notice");
    updateHomeCounts();

    document.querySelectorAll("#filter-notices .filter-btn")
    .forEach((b,i)=>b.classList.toggle("active", i===0));

    renderNotices(notices);
}

// ══════════════ SUBMIT: LOST & FOUND ══════════════

function submitLF(){

    const itemName = getVal("lf-item");

    if(!itemName){
        alert("Please enter the item name.");
        return;
    }

    const newItem = {
        title:    itemName,
        desc:     getVal("lf-desc"),
        type:     _lfType,
        location: getVal("lf-location"),
        date:     getVal("lf-date"),
        contact:  getVal("lf-contact")
    };

    // add to live array
    lostFound.unshift(newItem);

    // save to localStorage
    const saved =
    JSON.parse(localStorage.getItem("cp_lf_user") || "[]");
    saved.unshift(newItem);
    localStorage.setItem("cp_lf_user", JSON.stringify(saved));

    // clear form
    ["lf-item","lf-desc","lf-location","lf-date","lf-contact"].forEach(id=>{
        document.getElementById(id).value = "";
    });
    setLFType("lost");

    closeModal("modal-lf");
    updateHomeCounts();

    document.querySelectorAll("#filter-lf .filter-btn")
    .forEach((b,i)=>b.classList.toggle("active", i===0));

    renderLF(lostFound);
}

// ══════════════ SUBMIT: OPPORTUNITY ══════════════

function submitOpp(){

    const title = getVal("o-title");
    const desc  = getVal("o-desc");

    if(!title || !desc){
        alert("Please fill in title and description.");
        return;
    }

    const skillsRaw = getVal("o-skills");

    const skills = skillsRaw
        ? skillsRaw.split(",").map(s=>s.trim()).filter(Boolean)
        : [];

    const newOpp = {
        title:    title,
        desc:     desc,
        type:     document.getElementById("o-type").value,
        skills:   skills,
        seats:    parseInt(getVal("o-seats")) || null,
        deadline: getVal("o-deadline"),
        contact:  getVal("o-contact"),
        by:       getVal("o-by") || "Anonymous"
    };

    // add to live array for current school
    if(!schoolOpportunities[currentSchoolName]){
        schoolOpportunities[currentSchoolName] = [];
    }
    schoolOpportunities[currentSchoolName].unshift(newOpp);
    currentOpps = schoolOpportunities[currentSchoolName];

    // save to localStorage
    const savedOpps =
    JSON.parse(localStorage.getItem("cp_opps_user") || "{}");
    if(!savedOpps[currentSchoolName]) savedOpps[currentSchoolName] = [];
    savedOpps[currentSchoolName].unshift(newOpp);
    localStorage.setItem("cp_opps_user", JSON.stringify(savedOpps));

    // clear form
    ["o-title","o-desc","o-skills","o-seats","o-deadline","o-contact","o-by"].forEach(id=>{
        document.getElementById(id).value = "";
    });

    closeModal("modal-opp");
    renderSchools(); // refresh opportunity counts on school cards
    renderOpps(currentOpps);

    document.querySelectorAll("#filter-opps .filter-btn")
    .forEach((b,i)=>b.classList.toggle("active", i===0));
}

// ══════════════ HOME COUNTS ══════════════

function updateHomeCounts(){

    document.getElementById("home-count-notices")
    .innerText = `${notices.length} active notices`;

    document.getElementById("home-count-lf")
    .innerText = `${lostFound.length} reports`;
}

// ══════════════ HELPERS ══════════════

function getVal(id){
    return document.getElementById(id).value.trim();
}

function capFirst(s){
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}

function fmtDate(d){
    if(!d) return "";
    try{
        return new Date(d).toLocaleDateString("en-IN",{
            day:"numeric", month:"short", year:"numeric"
        });
    }catch(e){
        return d;
    }
}

// ══════════════ INITIAL RENDER ══════════════

updateHomeCounts();

renderNotices(notices);

renderLF(lostFound);

renderSchools();

// ══════════════ LIVE COUNTERS ══════════════

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){

            counter.innerText =
            `${Math.ceil(current + increment)}`;

            setTimeout(updateCounter,20);

        }else{

            counter.innerText = target;
        }
    };

    updateCounter();

});
// ══════════════ DELETE FUNCTIONS ══════════════

function deleteNotice(index){
    if(!confirm("Delete this notice?")) return;
    notices.splice(index, 1);
    const saved = notices.filter(n => n._userPosted);
    localStorage.setItem("cp_notices_user", JSON.stringify(saved));
    renderNotices(notices);
    updateHomeCounts();
}

function deleteLF(index){
    if(!confirm("Delete this report?")) return;
    lostFound.splice(index, 1);
    const saved = lostFound.filter(i => i._userPosted);
    localStorage.setItem("cp_lf_user", JSON.stringify(saved));
    renderLF(lostFound);
    updateHomeCounts();
}

function deleteOpp(index){
    if(!confirm("Delete this opportunity?")) return;
    currentOpps.splice(index, 1);
    schoolOpportunities[currentSchoolName] = currentOpps;
    const savedOpps = JSON.parse(localStorage.getItem("cp_opps_user") || "{}");
    savedOpps[currentSchoolName] = currentOpps.filter(o => o._userPosted);
    localStorage.setItem("cp_opps_user", JSON.stringify(savedOpps));
    renderSchools();
    renderOpps(currentOpps);
}