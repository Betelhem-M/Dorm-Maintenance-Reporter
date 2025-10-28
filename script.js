function navigate(page) {
    window.location.href = `${page}.html`;
}


const reportForm = document.getElementById('reportForm');

if (reportForm && window.location.pathname.includes("report.html")) {
    const issueInput = document.getElementById('reportTitle');
    const issueSelect = document.getElementById('issues');

    
    if (issueSelect && issueInput) {
        issueSelect.addEventListener("change", () => {
            issueInput.value = issueSelect.value;
            issueInput.placeholder = "";
        });
    }


    reportForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const room = document.getElementById('room').value.trim();
        const issue = document.getElementById('reportTitle').value.trim();
        const description = document.getElementById('repo-desc').value.trim();

        if (!name || !room || !issue) {
            alert("⚠️ Please fill all required fields!");
            return;
        }

        const reports = JSON.parse(localStorage.getItem('reports')) || [];
        reports.push({
            id: Date.now(),
            name,
            room,
            issue,
            description,
            date: new Date().toLocaleString()
        });

        localStorage.setItem('reports', JSON.stringify(reports));
        alert("✅ Report submitted successfully!");
        reportForm.reset();
    });
}


if (reportForm && window.location.pathname.includes('request.html')) {
    reportForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = reportForm.querySelector('input[placeholder="Enter your name..."]').value.trim();
        const id = reportForm.querySelector('input[placeholder="Enter your student ID..."]').value.trim();
        const dorm = reportForm.querySelector('input[placeholder="e.g Dorm 12"]').value.trim();
        const reason = reportForm.querySelector('textarea').value.trim();

        if (!name || !id || !dorm) {
            alert("⚠️ Please fill all required fields!");
            return;
        }

        const requests = JSON.parse(localStorage.getItem("dormRequests")) || [];
        requests.push({
            id: Date.now(),
            name,
            studentId: id,
            dorm,
            reason,
            date: new Date().toLocaleString()
        });

        localStorage.setItem("dormRequests", JSON.stringify(requests));
        alert("✅ Dorm request submitted successfully!");
        reportForm.reset();
    });
}


const historyContainer = document.getElementById("historyContainer");

if (historyContainer) {
    const reports = JSON.parse(localStorage.getItem("reports")) || [];
    const requests = JSON.parse(localStorage.getItem("dormRequests")) || [];


    function createCard(title, content, type, id) {
        const card = document.createElement("div");
        card.className = "history-card";
        card.style.padding = "20px";
        card.style.margin = "10px 0";
        card.style.borderRadius = "10px";
        card.style.boxShadow = "0 4px 6px rgba(0,0,0,0.3)";
        card.style.lineHeight = "1.6";


        card.innerHTML = `
            <h3>${title}</h3>
            <p>${content}</p>
            <button class="delete-btn" data-type="${type}" data-id="${id}">🗑 Delete</button>
        `;

        const deleteBtn = card.querySelector(".delete-btn");
        deleteBtn.style.background = "rgb(228, 63, 90)";
        deleteBtn.style.border = "none";
        deleteBtn.style.padding = "8px 12px";
        deleteBtn.style.borderRadius = "6px";
        deleteBtn.style.color = "white";
        deleteBtn.style.cursor = "pointer";
        deleteBtn.style.marginTop = "10px";

        deleteBtn.addEventListener("click", () => {
            deleteEntry(type, id);
        });

        return card;
    }

    
    function deleteEntry(type, id) {
        if (confirm("Are you sure you want to delete this entry?")) {
            if (type === "report") {
                let reports = JSON.parse(localStorage.getItem("reports")) || [];
                reports = reports.filter(r => r.id !== id);
                localStorage.setItem("reports", JSON.stringify(reports));
            } else if (type === "request") {
                let requests = JSON.parse(localStorage.getItem("dormRequests")) || [];
                requests = requests.filter(r => r.id !== id);
                localStorage.setItem("dormRequests", JSON.stringify(requests));
            }
            alert("🗑 Entry deleted successfully!");
            location.reload();
        }
    }

 
    if (reports.length > 0) {
        const reportHeader = document.createElement("h2");
        reportHeader.textContent = "Maintenance Reports";
        historyContainer.appendChild(reportHeader);

        reports.forEach((r, i) => {
            const content = `
                <strong>Name:</strong> ${r.name}<br>
                <strong>Room:</strong> ${r.room}<br>
                <strong>Issue:</strong> ${r.issue}<br>
                <strong>Description:</strong> ${r.description}<br>
                <strong>Date:</strong> ${r.date}
            `;
            const card = createCard(`Report #${i + 1}`, content, "report", r.id);
            historyContainer.appendChild(card);
        });
    }

 
    if (requests.length > 0) {
        const requestHeader = document.createElement("h2");
        requestHeader.textContent = "Dorm Replacement Requests";
        historyContainer.appendChild(requestHeader);

        requests.forEach((r, i) => {
            const content = `
                <strong>Name:</strong> ${r.name}<br>
                <strong>Student ID:</strong> ${r.studentId}<br>
                <strong>Current Dorm:</strong> ${r.dorm}<br>
                <strong>Reason:</strong> ${r.reason}<br>
                <strong>Date:</strong> ${r.date}
            `;
            const card = createCard(`Request #${i + 1}`, content, "request", r.id);
            historyContainer.appendChild(card);
        });
    }


    if (reports.length === 0 && requests.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.textContent = "No history available yet.";
        emptyMsg.style.color = "rgb(204, 204, 204)";
        emptyMsg.style.marginTop = "20px";
        historyContainer.appendChild(emptyMsg);
    }
}
