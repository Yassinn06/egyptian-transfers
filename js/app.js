// ==========================================
// PLAYER SHIRT NUMBERS
// ==========================================

const playerNumbers = {
    // Pyramids FC
    "eyad el-askalani": 34,
    "ahmed abdel kader": 9,
    "khaled awad": 24,

    // Al Ahly
    "ali mahmoud": 21,
    "oktay abdullah": 27,
    "sofiane bendjedida": 9,
    "moncef bekrar": 10,
    "akram tawfik": 12,
    "mahmoud salah": 39,
    "tawfik mohamed": 24,

    // Ceramica Cleopatra
    "nets gradisar": 9,
    "nejc gradisar": 9,
    "mohamed alaa": 23,
    "fathy mohamed": 3,
    "fawzy el-hennawy": 32,
    "khaled el-nabris": 22,
    "moaz ahmed": 31,
    "mohamed emad": 30,
    "samir el-iraqi": 15,

    // Al Masry
    "abdallah ziani": 27,
    "mostafa el-ash": 33,
    "mostafa el-aash": 33,
    "mohamed shokry": 3,
    "kheireddine toual": 20,
    "khair el-din toual": 20,
    "mohamed ahmed seha": 26,
    "yassin el-mallah": 4,
    "ali sulieman": 21,

    // Ittihad Alexandria
    "mohamed tony": 8,
    "kenneth semakula": 44,
    "ahmed hamdi": 21,
    "nour alaa": 22,
    "youssry waheed": 11,
    "yousry waheed": 11,
    "islam abdallah": 4,
    "hossam hassan": 10
};


// ==========================================
// CLUB NAME MATCHING
// ==========================================

// Convert club names to a standard format
function normalizeName(name) {
    return String(name || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]/g, "");
}


// Alternative names for clubs
const clubAliases = {
    "alahly": "Al Ahly",
    "alahlysc": "Al Ahly",
    "alahlly": "Al Ahly",

    "zamaleksc": "Zamalek",
    "zamalekscclub": "Zamalek",

    "pyramids": "Pyramids FC",
    "pyramidsfc": "Pyramids FC",

    "almasrysc": "Al Masry",
    "masry": "Al Masry",
    "almasri": "Al Masry",
    "almasry": "Al Masry",

    "alittihad": "Ittihad Alexandria",
    "ittihad": "Ittihad Alexandria",
    "ittihadalexandria": "Ittihad Alexandria",
    "alittihadalexandria": "Ittihad Alexandria",

    "smouhasc": "Smouha",
    "smouhascclub": "Smouha",

    "enppisc": "ENPPI",
    "enppi": "ENPPI",

    "nationalbank": "National Bank of Egypt",
    "nationalbankofegypt": "National Bank of Egypt",
    "nbe": "National Bank of Egypt",
    "bankelahly": "National Bank of Egypt",

    "elgounafc": "El Gouna",
    "elgouna": "El Gouna",

    "modernfc": "Modern Sport",
    "modernfuture": "Modern Sport",

    "elmokawloon": "El Mokawloon Al Arab",
    "mokawloon": "El Mokawloon Al Arab",
    "arabcontractors": "El Mokawloon Al Arab",

    "ghazelemahalla": "Ghazl El Mahalla",
    "ghazl": "Ghazl El Mahalla",

    "talaeaelgaish": "Tala'ea El Gaish",
    "talaeaelegaish": "Tala'ea El Gaish",
    "elgeish": "Tala'ea El Gaish",

    "wadidegla": "Wadi Degla",

    "zed": "ZED FC",
    "zedfc": "ZED FC",

    "elqanah": "El Qanah",
    "qanah": "El Qanah",

    "asyutpetroleum": "Asyut Petroleum",
    "asyut": "Asyut Petroleum",

"abuqirfertilizers": "Abu Qir Fertilizers",    // Additional club name variations
"elqanahfc": "El Qanah",
"qanahfc": "El Qanah",

"suezpetrojet": "Petrojet",
"petrojetfc": "Petrojet",

"enppiclub": "ENPPI",

"abuqir": "Abu Qir Fertilizers",
"abuqirfertilizer": "Abu Qir Fertilizers",
"abuqirsemad": "Abu Qir Fertilizers"
};


// Find a club even if its name is written differently
function findClub(clubName, clubs) {
    const normalized = normalizeName(clubName);

    // First, check exact normalized names
    let club = clubs.find(item =>
        normalizeName(item.name) === normalized
    );

    if (club) return club;

    // Then, check alternative names
    const standardName = clubAliases[normalized];

    if (standardName) {
        club = clubs.find(item =>
            normalizeName(item.name) === normalizeName(standardName)
        );
    }

    return club || null;
}


// ==========================================
// LOAD CLUBS
// ==========================================

async function loadClubs() {
    try {
        const response = await fetch("data/clubs.json");

        if (!response.ok) {
            throw new Error("Could not load clubs.json");
        }

        const clubs = await response.json();

        const container = document.getElementById("clubs-container");

        container.innerHTML = "";

        clubs.forEach(club => {
            const card = document.createElement("div");

            card.classList.add("club-card");

           card.innerHTML =
    "<img src='" + club.logo +
    "' alt='" + club.name +
    "' onerror=\"this.style.display='none'\">" +
    "<h3>" + club.name + "</h3>";

            container.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading clubs:", error);
    }
}


// ==========================================
// LOAD TRANSFERS
// ==========================================

async function loadTransfers() {
    try {
        const response = await fetch("data/transfers.json");
        const clubsResponse = await fetch("data/clubs.json");

        if (!response.ok || !clubsResponse.ok) {
            throw new Error("Could not load project data");
        }

        const transfersData = await response.json();
        const transfers = transfersData.transfers;
        const clubs = await clubsResponse.json();


        // ==================================
        // STATISTICS
        // ==================================

        document.getElementById("total-transfers").textContent =
            transfers.length;

        const completed = transfers.filter(transfer =>
            ["confirmed", "completed"].includes(
                String(transfer.status || "").toLowerCase()
            )
        ).length;

        document.getElementById("completed-transfers").textContent =
            completed;

        const incoming = transfers.filter(transfer =>
            findClub(transfer.to, clubs)
        ).length;

        const outgoing = transfers.filter(transfer =>
            findClub(transfer.from, clubs)
        ).length;

        document.getElementById("incoming-transfers").textContent =
            incoming;

        document.getElementById("outgoing-transfers").textContent =
            outgoing;


        // ==================================
        // DISPLAY TRANSFERS
        // ==================================

        const tableBody = document.querySelector(
            ".transfers-section tbody"
        );

        tableBody.innerHTML = "";

      
        
    transfers.forEach(transfer => {
    const row = document.createElement("tr");

    const fromClub = findClub(transfer.from, clubs);
    const toClub = findClub(transfer.to, clubs);
if (
    normalizeName(transfer.from).includes("suez") ||
    normalizeName(transfer.from).includes("qanah") ||
    normalizeName(transfer.from).includes("abuqir") ||
    normalizeName(transfer.from).includes("enppi")
) {
    console.log("CLUB CHECK:", transfer.from, fromClub);
}

    const playerName = transfer.player || "Unknown Player";

    const number =
        playerNumbers[normalizeName(playerName)] ??
        playerNumbers[playerName.toLowerCase().trim()];
const fromLogo = fromClub
    ? '<img src="' + fromClub.logo + '" alt="' + fromClub.name + '">'
    : "";

const toLogo = toClub
    ? '<img src="' + toClub.logo + '" alt="' + toClub.name + '">'
    : "";

row.innerHTML =
    "<td>" +
        playerName +
        '<span class="player-number">' +
        (number ?? "—") +
        "</span>" +
    "</td>" +

    '<td class="club-cell">' +
        fromLogo +
        (transfer.from || "Unknown") +
    "</td>" +

    '<td class="movement-arrow">→</td>' +

    '<td class="club-cell">' +
        toLogo +
        (transfer.to || "Unknown") +
    "</td>" +

    '<td><span class="status-badge">Reported</span></td>';

    tableBody.appendChild(row);
});

        // Build a small "Most Active Clubs" list (transfer volume only; no fees).
        const activity = {};
        transfers.forEach(transfer => {
            [transfer.from, transfer.to].forEach(name => {
                const club = findClub(name, clubs);
                if (!club) return;
                activity[club.name] = (activity[club.name] || 0) + 1;
            });
        });
        const activeList = document.getElementById("active-clubs-list");
        if (activeList) {
            activeList.innerHTML = "";
            Object.entries(activity).sort((a, b) => b[1] - a[1]).slice(0, 5).forEach(([name, count], index) => {
                const club = clubs.find(item => item.name === name);
                const item = document.createElement("li");
                const logo = club && club.logo ? '<img src="' + club.logo + '" alt="">' : "";
                item.innerHTML = '<span class="rank">' + (index + 1) + '</span>' + logo + '<span>' + name + '</span><span class="count">' + count + '</span>';
                activeList.appendChild(item);
            });
        }

        // Search players and clubs in the rendered transfers table.
        const searchInput = document.getElementById("site-search");
        if (searchInput) {
            searchInput.addEventListener("input", function () {
                const query = this.value.trim().toLowerCase();
                tableBody.querySelectorAll("tr").forEach(row => {
                    row.hidden = !row.textContent.toLowerCase().includes(query);
                });
            });
        }

    } catch (error) {
        console.error("Error loading transfers:", error);
    }
}


// ==========================================
// START WEBSITE
// ==========================================

loadClubs();
loadTransfers();