const leadForm = document.getElementById("leadForm");
const leadTable = document.getElementById("leadTable");
const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");

let leads = JSON.parse(localStorage.getItem("leads")) || [];

// Display all leads
function displayLeads(filteredLeads = leads) {
    leadTable.innerHTML = "";

    filteredLeads.forEach((lead, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${lead.name}</td>
            <td>${lead.destination}</td>
            <td>${lead.packageType}</td>
            <td>
                <select class="status-select" onchange="updateStatus(${index}, this.value)">
                    <option value="New" ${lead.status === "New" ? "selected" : ""}>New</option>
                    <option value="Contacted" ${lead.status === "Contacted" ? "selected" : ""}>Contacted</option>
                    <option value="Converted" ${lead.status === "Converted" ? "selected" : ""}>Converted</option>
                </select>
            </td>
            <td>${lead.notes}</td>
            <td>
                <button class="delete-btn" onclick="deleteLead(${index})">
                    Delete
                </button>
            </td>
        `;

        leadTable.appendChild(row);
    });

    updateDashboard();
}

// Add new lead
leadForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const newLead = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        destination: document.getElementById("destination").value,
        packageType: document.getElementById("packageType").value,
        source: document.getElementById("source").value,
        notes: document.getElementById("notes").value,
        status: "New",
        createdAt: new Date().toLocaleString()
    };

    leads.push(newLead);

    localStorage.setItem("leads", JSON.stringify(leads));

    displayLeads();

    leadForm.reset();
});

// Update lead status
function updateStatus(index, status) {
    leads[index].status = status;

    localStorage.setItem("leads", JSON.stringify(leads));

    updateDashboard();
}

// Delete lead
function deleteLead(index) {
    if (confirm("Delete this lead?")) {
        leads.splice(index, 1);

        localStorage.setItem("leads", JSON.stringify(leads));

        displayLeads();
    }
}

// Dashboard cards
function updateDashboard() {

    document.getElementById("totalLeads").textContent = leads.length;

    document.getElementById("newLeads").textContent =
        leads.filter(lead => lead.status === "New").length;

    document.getElementById("contactedLeads").textContent =
        leads.filter(lead => lead.status === "Contacted").length;

    document.getElementById("convertedLeads").textContent =
        leads.filter(lead => lead.status === "Converted").length;
}

// Search
searchInput.addEventListener("keyup", () => {

    const keyword = searchInput.value.toLowerCase();

    const filtered = leads.filter(lead =>
        lead.name.toLowerCase().includes(keyword) ||
        lead.destination.toLowerCase().includes(keyword)
    );

    displayLeads(filtered);

});

// Filter by status
filterStatus.addEventListener("change", () => {

    if (filterStatus.value === "All") {

        displayLeads();

    } else {

        const filtered = leads.filter(
            lead => lead.status === filterStatus.value
        );

        displayLeads(filtered);

    }

});

// Load leads when page opens
displayLeads();

let currentSlide = 0;

function showSlide(index) {
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".dot");

    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    currentSlide = index;
}

function nextSlide() {
    const slides = document.querySelectorAll(".carousel-slide");
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function goSlide(index) {
    showSlide(index);
}

// auto play
setInterval(nextSlide, 3000);

// init
showSlide(0);