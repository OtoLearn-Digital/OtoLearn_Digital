const FALLBACK_STUDENTS = [
    { no: 1, nis: "240267", nama: "ADITYA WARMAN", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 2, nis: "240305", nama: "AIDIL AQSA WAHYUDDIN", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 3, nis: "240238", nama: "ARIL", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 4, nis: "240308", nama: "ASWAN ASWAR", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 5, nis: "240342", nama: "BATARA UCIHA AUGHIE", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 6, nis: "240309", nama: "FIRMANSYAH", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 7, nis: "240311", nama: "HAERUL", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 8, nis: "240314", nama: "M. IKBAL NUR", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 9, nis: "240350", nama: "M. ZAKY FAUZAN", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 10, nis: "240386", nama: "MARSUQ WAL IKRAM", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 11, nis: "240317", nama: "MUH. ALIM DERMAWAN. B", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 12, nis: "240282", nama: "MUH. FAJAR", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 13, nis: "240320", nama: "MUH. GAZY GHIFARI", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 14, nis: "240286", nama: "MUH. REYHAN", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 15, nis: "240255", nama: "MUHAMMAD ALIF", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 16, nis: "240290", nama: "MUHAMMAD ARDYANSYA", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 17, nis: "240325", nama: "MUHAMMAD BAGUS ABDILLAH", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 18, nis: "240292", nama: "MUHAMMAD RISMAN", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 19, nis: "240294", nama: "RAHMAT AKBAR", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 20, nis: "240265", nama: "RISAL", jk: "L", pass: "1234", kelas: "XII TBKR 1" },
    { no: 21, nis: "240299", nama: "SAWAL", jk: "L", pass: "1234", kelas: "XII TBKR 1" }
];
const ACTIVE_STUDENTS = (typeof STUDENTS_DATA !== "undefined" && Array.isArray(STUDENTS_DATA)) ? STUDENTS_DATA : FALLBACK_STUDENTS;

const STORAGE_KEY = "LMS_TBKR_SMKN2PANGKEP_2026_ASMAR";
const TEACHER_PHOTO_KEY = "LMS_TBKR_TEACHER_PHOTO_V2";
let currentRole = null; // 'siswa' | 'guru'
let currentStudent = null;
let gradingStudentNis = null;
let calDate = new Date(2026, 11, 2); // Desember 2026

function getDefaultAvatar(name, bg = "1d63dc") {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=fff&bold=true&size=128`;
}

function getTeacherPhoto() {
    return localStorage.getItem(TEACHER_PHOTO_KEY) || "asmarfoto.jpg";
}

function getDB() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);

    const initialDB = {};
    ACTIVE_STUDENTS.forEach(s => {
        initialDB[s.nis] = {
            nis: s.nis,
            nama: s.nama,
            kelas: s.kelas,
            photo: "",
            completedTPs: [],
            pgScore: null,
            pgAnswers: {},
            esaiAnswers: {},
            esaiScore: null,
            praktekData: null,
            praktekScore: null,
            catatanGuru: ""
        };
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialDB));
    return initialDB;
}

function saveDB(db) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

window.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("select-siswa");
    ACTIVE_STUDENTS.forEach(s => {
        const opt = document.createElement("option");
        opt.value = s.nis;
        opt.textContent = `${s.no}. ${s.nama} (${s.nis})`;
        select.appendChild(opt);
    });

    const loginGuruImg = document.getElementById("login-guru-avatar");
    loginGuruImg.src = getTeacherPhoto();
    loginGuruImg.onerror = function() {
        this.onerror = null;
        this.src = getDefaultAvatar("Asmar S.Pd M.Pd");
    };

    renderCalendar();
});

function switchLoginRole(role) {
    const btns = document.querySelectorAll(".role-btn");
    const formSiswa = document.getElementById("form-login-siswa");
    const formGuru = document.getElementById("form-login-guru");

    if (role === "siswa") {
        btns[0].classList.add("active");
        btns[1].classList.remove("active");
        formSiswa.classList.remove("hidden");
        formGuru.classList.add("hidden");
    } else {
        btns[1].classList.add("active");
        btns[0].classList.remove("active");
        formGuru.classList.remove("hidden");
        formSiswa.classList.add("hidden");
    }
}

function handleLoginSiswa(e) {
    e.preventDefault();
    const nis = document.getElementById("select-siswa").value;
    const pass = document.getElementById("pass-siswa").value;
    const student = ACTIVE_STUDENTS.find(s => s.nis === nis);

    if (!student) return alert("Silakan pilih nama Anda terlebih dahulu.");
    if (pass !== student.pass) return alert("Password salah! Default: 1234");

    currentRole = "siswa";
    currentStudent = student;

    document.getElementById("login-view").classList.add("hidden");
    document.getElementById("app-shell").classList.remove("hidden");
    document.getElementById("student-sidebar-nav").classList.remove("hidden");
    document.getElementById("teacher-sidebar-nav").classList.add("hidden");
    document.getElementById("student-pages").classList.remove("hidden");
    document.getElementById("teacher-pages").classList.add("hidden");
    document.getElementById("btn-quick-cert").classList.remove("hidden");
    document.getElementById("sidebar-role-badge").innerHTML = `<i class="fa-solid fa-user-graduate"></i> <span>Student</span>`;

    initStudentDashboard();
}

function handleLoginGuru(e) {
    e.preventDefault();
    const pin = document.getElementById("pass-guru").value;
    if (pin !== "guru2026") return alert("PIN Guru salah! Default: guru2026");

    currentRole = "guru";
    currentStudent = null;

    document.getElementById("login-view").classList.add("hidden");
    document.getElementById("app-shell").classList.remove("hidden");
    document.getElementById("student-sidebar-nav").classList.add("hidden");
    document.getElementById("teacher-sidebar-nav").classList.remove("hidden");
    document.getElementById("student-pages").classList.add("hidden");
    document.getElementById("teacher-pages").classList.remove("hidden");
    document.getElementById("btn-quick-cert").classList.add("hidden");
    document.getElementById("sidebar-role-badge").innerHTML = `<i class="fa-solid fa-chalkboard-user"></i> <span>Teacher</span>`;

    document.getElementById("right-profile-name").textContent = "Asmar, S.Pd., M.Pd";
    document.getElementById("right-profile-role").textContent = "Guru Pengampu TBKR";
    const rightImg = document.getElementById("right-profile-avatar");
    rightImg.src = getTeacherPhoto();
    rightImg.onerror = function() {
        this.onerror = null;
        this.src = getDefaultAvatar("Asmar S.Pd M.Pd");
    };

    renderTeacherDashboard();
}

function logout() {
    currentRole = null;
    currentStudent = null;
    document.getElementById("app-shell").classList.add("hidden");
    document.getElementById("login-view").classList.remove("hidden");
}

function triggerProfileUpload() {
    document.getElementById("profile-file-input").click();
}

function handleProfilePhotoChange(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement("canvas");
            const maxDim = 240;
            let w = img.width, h = img.height;
            if (w > h) { if (w > maxDim) { h *= maxDim / w; w = maxDim; } }
            else { if (h > maxDim) { w *= maxDim / h; h = maxDim; } }
            canvas.width = w;
            canvas.height = h;
            canvas.getContext("2d").drawImage(img, 0, 0, w, h);
            const dataUrl = canvas.toDataURL("image/jpeg", 0.82);

            document.getElementById("right-profile-avatar").src = dataUrl;
            if (currentRole === "siswa" && currentStudent) {
                const db = getDB();
                db[currentStudent.nis].photo = dataUrl;
                saveDB(db);
                document.getElementById("cert-photo-img").src = dataUrl;
                alert("Foto profil siswa berhasil diperbarui!");
            } else if (currentRole === "guru") {
                localStorage.setItem(TEACHER_PHOTO_KEY, dataUrl);
                document.getElementById("login-guru-avatar").src = dataUrl;
                alert("Foto profil guru berhasil diperbarui!");
            }
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function calculateProgress(rec) {
    const tpWeight = (rec.completedTPs.length / 17) * 40;
    const pgWeight = rec.pgScore !== null ? 20 : 0;
    const esaiWeight = Object.keys(rec.esaiAnswers || {}).length > 0 ? 20 : 0;
    const praktekWeight = rec.praktekData !== null ? 20 : 0;
    return Math.round(tpWeight + pgWeight + esaiWeight + praktekWeight);
}

function initStudentDashboard() {
    const db = getDB();
    const rec = db[currentStudent.nis];
    const avatarUrl = rec.photo || getDefaultAvatar(currentStudent.nama);

    document.getElementById("hero-student-name").textContent = `Halo, ${currentStudent.nama}!`;
    document.getElementById("right-profile-name").textContent = currentStudent.nama;
    document.getElementById("right-profile-role").textContent = `Student • NIS ${currentStudent.nis}`;
    document.getElementById("right-profile-avatar").src = avatarUrl;

    renderCoursesGrid();
    renderPGQuestions();
    renderEsaiQuestions();
    updateStudentMetrics();
}

function updateStudentMetrics() {
    const db = getDB();
    const rec = db[currentStudent.nis];
    const tpDone = rec.completedTPs.length;
    const tpPct = Math.round((tpDone / 17) * 100);

    let taskDone = 0;
    if (rec.pgScore !== null) taskDone++;
    if (Object.keys(rec.esaiAnswers || {}).length > 0) taskDone++;
    if (rec.praktekData !== null) taskDone++;
    const taskPct = Math.round((taskDone / 3) * 100);

    const totalPct = calculateProgress(rec);

    document.getElementById("metric-tp-count").textContent = String(tpDone).padStart(2, "0");
    document.getElementById("metric-tp-sub").textContent = `dari 17 TP selesai`;
    document.getElementById("ring-tp").style.setProperty("--pct", `${tpPct}%`);
    document.getElementById("ring-tp-text").textContent = `${tpPct}%`;

    document.getElementById("metric-task-count").textContent = String(taskDone).padStart(2, "0");
    document.getElementById("metric-task-sub").textContent = `dari 3 asesmen selesai`;
    document.getElementById("ring-task").style.setProperty("--pct", `${taskPct}%`);
    document.getElementById("ring-task-text").textContent = `${taskPct}%`;

    document.getElementById("metric-total-num").textContent = `${totalPct}%`;
    document.getElementById("ring-total").style.setProperty("--pct", `${totalPct}%`);
    document.getElementById("ring-total-text").textContent = `${totalPct}%`;

    if (rec.pgScore !== null) {
        document.getElementById("pg-score-pill").textContent = `Nilai PG: ${rec.pgScore}`;
    }

    // Certificate unlock logic
    if (totalPct >= 75) {
        document.getElementById("cert-locked-box").classList.add("hidden");
        document.getElementById("cert-unlocked-box").classList.remove("hidden");
        document.getElementById("cert-name-text").textContent = currentStudent.nama;
        document.getElementById("cert-nis-text").textContent = `NIS: ${currentStudent.nis} • Kelas: ${currentStudent.kelas}`;
        document.getElementById("cert-photo-img").src = rec.photo || getDefaultAvatar(currentStudent.nama);
        const avg = Math.round(((rec.pgScore || 80) + (rec.esaiScore || 80) + (rec.praktekScore || 85)) / 3);
        document.getElementById("cert-predikat").textContent = `KOMPETEN (NILAI: ${avg})`;
    } else {
        document.getElementById("cert-locked-box").classList.remove("hidden");
        document.getElementById("cert-unlocked-box").classList.add("hidden");
    }
}

function switchPage(pageName) {
    document.querySelectorAll(".page-view").forEach(p => p.classList.add("hidden"));
    document.querySelectorAll("#student-sidebar-nav .nav-item").forEach(n => n.classList.remove("active"));

    document.getElementById(`page-${pageName}`).classList.remove("hidden");
    const menuBtn = document.getElementById(`menu-${pageName}`);
    if (menuBtn) menuBtn.classList.add("active");

    if (pageName === "modul") {
        document.getElementById("modul-tp-detail").classList.add("hidden");
        document.getElementById("modul-elemen-selector").classList.remove("hidden");
    }
}

function renderCoursesGrid() {
    const db = getDB();
    const completed = db[currentStudent.nis].completedTPs;
    const icons = ["fa-car-side", "fa-bolt", "fa-spray-can-sparkles", "fa-couch"];

    const buildHtml = () => MODUL_ELEMEN.map((el, i) => {
        const done = el.tps.filter(tp => completed.includes(tp.kode)).length;
        const pct = Math.round((done / el.tps.length) * 100);
        return `
            <div class="course-card" onclick="openCourseElemen('${el.id}')">
                <div class="course-banner-illus">
                    <span class="badge-soft-blue">${el.kode}</span>
                    <i class="fa-solid ${icons[i]}"></i>
                </div>
                <h4>${el.judul}</h4>
                <p>${el.cp.substring(0, 95)}...</p>
                <div class="course-progress-bar">
                    <div class="course-progress-fill" style="width:${pct}%"></div>
                </div>
                <div class="course-foot">
                    <span>Selesai ${pct}%</span>
                    <span>${done}/${el.tps.length} TP</span>
                </div>
            </div>
        `;
    }).join("");

    document.getElementById("dashboard-courses-grid").innerHTML = buildHtml();
    document.getElementById("modul-elemen-selector").innerHTML = buildHtml();
}

function openCourseElemen(elemenId) {
    switchPage("modul");
    const el = MODUL_ELEMEN.find(e => e.id === elemenId);
    const db = getDB();
    const completed = db[currentStudent.nis].completedTPs;

    const tpsHtml = el.tps.map(tp => {
        const isDone = completed.includes(tp.kode);
        const items = tp.ringkasan.map(r => `<li>${r}</li>`).join("");
        return `
            <div class="tp-item-box">
                <h4>${tp.kode} — ${tp.judul}</h4>
                <ul>${items}</ul>
                <div class="tp-btn-row">
                    <a href="${tp.videoUrl}" target="_blank" class="btn-yt">
                        <i class="fa-brands fa-youtube"></i> Video Tutorial ${tp.kode}
                    </a>
                    <button type="button" class="btn-check-tp ${isDone ? 'done' : ''}" onclick="toggleTP('${tp.kode}', '${el.id}')">
                        <i class="fa-solid ${isDone ? 'fa-circle-check' : 'fa-check'}"></i>
                        ${isDone ? 'Materi Selesai Dipelajari' : 'Tandai Selesai'}
                    </button>
                </div>
            </div>
        `;
    }).join("");

    const detailEl = document.getElementById("modul-tp-detail");
    detailEl.innerHTML = `
        <button type="button" class="btn-soft-blue mb-3" onclick="backToElemenList()">
            <i class="fa-solid fa-arrow-left"></i> Kembali ke 4 Elemen
        </button>
        <div class="k3-box">
            <strong>${el.kode}: ${el.judul} — Capaian Pembelajaran (CP)</strong>
            <p>${el.cp}</p>
        </div>
        ${tpsHtml}
    `;
    document.getElementById("modul-elemen-selector").classList.add("hidden");
    detailEl.classList.remove("hidden");
}

function backToElemenList() {
    document.getElementById("modul-tp-detail").classList.add("hidden");
    document.getElementById("modul-elemen-selector").classList.remove("hidden");
    renderCoursesGrid();
}

function toggleTP(tpKode, elemenId) {
    const db = getDB();
    const rec = db[currentStudent.nis];
    if (rec.completedTPs.includes(tpKode)) {
        rec.completedTPs = rec.completedTPs.filter(x => x !== tpKode);
    } else {
        rec.completedTPs.push(tpKode);
    }
    saveDB(db);
    updateStudentMetrics();
    renderCoursesGrid();
    openCourseElemen(elemenId);
}

function renderPGQuestions() {
    const db = getDB();
    const saved = db[currentStudent.nis].pgAnswers || {};
    document.getElementById("pg-questions-list").innerHTML = SOAL_PG.map((item, idx) => {
        const opts = item.options.map((opt, oIdx) => `
            <label class="opt-row">
                <input type="radio" name="pg_${idx}" value="${oIdx}" ${saved[idx] === oIdx ? 'checked' : ''} required>
                <span>${opt}</span>
            </label>
        `).join("");
        return `<div class="q-box"><p>${item.q}</p>${opts}</div>`;
    }).join("");
}

function submitPG(e) {
    e.preventDefault();
    let correct = 0;
    const answers = {};
    SOAL_PG.forEach((item, idx) => {
        const sel = document.querySelector(`input[name="pg_${idx}"]:checked`);
        if (sel) {
            const val = parseInt(sel.value);
            answers[idx] = val;
            if (val === item.answer) correct++;
        }
    });
    const score = Math.round((correct / SOAL_PG.length) * 100);
    const db = getDB();
    db[currentStudent.nis].pgScore = score;
    db[currentStudent.nis].pgAnswers = answers;
    saveDB(db);
    updateStudentMetrics();
    alert(`Evaluasi Selesai! Nilai Anda: ${score} (Benar ${correct} dari ${SOAL_PG.length} soal)`);
}

function renderEsaiQuestions() {
    const db = getDB();
    const saved = db[currentStudent.nis].esaiAnswers || {};
    document.getElementById("esai-questions-list").innerHTML = SOAL_ESAI.map((q, idx) => `
        <div class="q-box">
            <p>${q}</p>
            <textarea id="esai_input_${idx}" rows="3" placeholder="Tuliskan jawaban analisis Anda..." required>${saved[idx] || ""}</textarea>
        </div>
    `).join("");
}

function submitEsai(e) {
    e.preventDefault();
    const ans = {};
    SOAL_ESAI.forEach((_, idx) => {
        ans[idx] = document.getElementById(`esai_input_${idx}`).value;
    });
    const db = getDB();
    db[currentStudent.nis].esaiAnswers = ans;
    saveDB(db);
    updateStudentMetrics();
    alert("Jawaban soal tertulis berhasil dikirim ke Portal Guru!");
}

function previewPraktekImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = evt => {
        const img = document.getElementById("praktek-preview");
        img.src = evt.target.result;
        img.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
}

function submitPraktek(e) {
    e.preventDefault();
    const elemen = document.getElementById("praktek-elemen").value;
    const laporan = document.getElementById("praktek-laporan").value;
    const db = getDB();
    db[currentStudent.nis].praktekData = {
        elemen,
        laporan,
        tanggal: new Date().toLocaleDateString("id-ID")
    };
    saveDB(db);
    updateStudentMetrics();
    alert("Laporan praktik & checklist K3LH berhasil dikirim ke Portal Guru!");
}

function handleSearchFilter() {
    const q = document.getElementById("global-search").value.toLowerCase();
    document.querySelectorAll(".course-card").forEach(card => {
        card.style.display = card.textContent.toLowerCase().includes(q) ? "flex" : "none";
    });
}

// ================= MINI CALENDAR =================
function renderCalendar() {
    const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    document.getElementById("cal-month-year").textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const grid = document.getElementById("cal-days-grid");
    grid.innerHTML = "";

    for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<span></span>`;
    }
    for (let d = 1; d <= daysInMonth; d++) {
        const isToday = (d === 2 && month === 11 && year === 2026);
        grid.innerHTML += `<span class="${isToday ? 'today' : ''}">${d}</span>`;
    }
}

function changeMonth(delta) {
    calDate.setMonth(calDate.getMonth() + delta);
    renderCalendar();
}

// ================= TEACHER PORTAL =================
function switchTeacherSub(sub) {
    document.querySelectorAll("#teacher-sidebar-nav .nav-item").forEach(n => n.classList.remove("active"));
    document.getElementById(`menu-guru-${sub}`).classList.add("active");
    document.getElementById("teacher-sub-monitor").classList.toggle("hidden", sub !== "monitor");
    document.getElementById("teacher-sub-kurikulum").classList.toggle("hidden", sub !== "kurikulum");
}

function renderTeacherDashboard() {
    const db = getDB();
    const tbody = document.getElementById("teacher-tbody");
    tbody.innerHTML = "";

    let totalProg = 0;
    let certCount = 0;

    ACTIVE_STUDENTS.forEach(s => {
        const rec = db[s.nis];
        const prog = calculateProgress(rec);
        totalProg += prog;
        if (prog >= 75) certCount++;

        const avatar = rec.photo || getDefaultAvatar(s.nama);
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${s.no}</td>
            <td>
                <div style="display:flex; align-items:center; gap:8px;">
                    <img src="${avatar}" class="avatar-sm">
                    <div><strong>${s.nama}</strong><br><small class="muted">NIS: ${s.nis}</small></div>
                </div>
            </td>
            <td><span class="badge-soft-blue">${prog}%</span></td>
            <td>${rec.pgScore !== null ? rec.pgScore : "-"}</td>
            <td>${rec.esaiScore !== null ? rec.esaiScore : (Object.keys(rec.esaiAnswers).length > 0 ? "Perlu Nilai" : "-")}</td>
            <td>${rec.praktekScore !== null ? rec.praktekScore : (rec.praktekData ? "Perlu Nilai" : "-")}</td>
            <td>
                <button type="button" class="btn-soft-blue" onclick="openGradingModal('${s.nis}')">Periksa & Nilai</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    const avg = Math.round(totalProg / ACTIVE_STUDENTS.length);
    document.getElementById("t-stat-total").textContent = ACTIVE_STUDENTS.length;
    document.getElementById("t-stat-avg").textContent = `${avg}%`;
    document.getElementById("t-ring-avg").style.setProperty("--pct", `${avg}%`);
    document.getElementById("t-ring-avg-txt").textContent = `${avg}%`;
    document.getElementById("t-stat-cert").textContent = certCount;
}

function openGradingModal(nis) {
    gradingStudentNis = nis;
    const db = getDB();
    const rec = db[nis];

    document.getElementById("modal-avatar").src = rec.photo || getDefaultAvatar(rec.nama);
    document.getElementById("modal-title").textContent = `${rec.nama} (${rec.nis})`;

    const eKeys = Object.keys(rec.esaiAnswers || {});
    document.getElementById("modal-esai-text").textContent = eKeys.length > 0
        ? eKeys.map(k => `Soal ${parseInt(k)+1}: ${rec.esaiAnswers[k]}`).join("\n\n")
        : "Siswa belum mengirimkan jawaban tertulis.";

    document.getElementById("modal-praktek-text").textContent = rec.praktekData
        ? `Elemen: ${rec.praktekData.elemen}\nTanggal: ${rec.praktekData.tanggal}\nLaporan Kerja:\n${rec.praktekData.laporan}`
        : "Siswa belum mengirimkan laporan praktik bengkel.";

    document.getElementById("input-nilai-esai").value = rec.esaiScore ?? "";
    document.getElementById("input-nilai-praktek").value = rec.praktekScore ?? "";
    document.getElementById("input-catatan-guru").value = rec.catatanGuru || "";

    document.getElementById("grading-modal").classList.remove("hidden");
}

function closeGradingModal() {
    document.getElementById("grading-modal").classList.add("hidden");
}

function saveTeacherGrade() {
    if (!gradingStudentNis) return;
    const db = getDB();
    const rec = db[gradingStudentNis];
    const nEsai = document.getElementById("input-nilai-esai").value;
    const nPraktek = document.getElementById("input-nilai-praktek").value;

    if (nEsai !== "") rec.esaiScore = parseInt(nEsai);
    if (nPraktek !== "") rec.praktekScore = parseInt(nPraktek);
    rec.catatanGuru = document.getElementById("input-catatan-guru").value;

    saveDB(db);
    closeGradingModal();
    renderTeacherDashboard();
    alert("Nilai siswa berhasil disimpan!");
}

function exportRekapCSV() {
    const db = getDB();
    let csv = "No,NIS,Nama Siswa,Kelas,Progres (%),Nilai PG,Nilai Tertulis,Nilai Praktik,Status Sertifikat\n";
    ACTIVE_STUDENTS.forEach(s => {
        const rec = db[s.nis];
        const prog = calculateProgress(rec);
        const st = prog >= 75 ? "LULUS SERTIFIKAT" : "BELUM TUNTAS";
        csv += `${s.no},${s.nis},"${s.nama}",${s.kelas},${prog},${rec.pgScore ?? 0},${rec.esaiScore ?? 0},${rec.praktekScore ?? 0},${st}\n`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", "Rekap_Nilai_LMS_XII_TBKR_1.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}


function populateStudentDropdown() {
    const select = document.getElementById("select-siswa");
    if (!select) return;
    select.innerHTML = '<option value="">-- Pilih Nama & NIS Anda --</option>';
    ACTIVE_STUDENTS.forEach(s => {
        const opt = document.createElement("option");
        opt.value = s.nis;
        opt.textContent = `${s.no}. ${s.nama} (${s.nis})`;
        select.appendChild(opt);
    });
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", populateStudentDropdown);
} else {
    populateStudentDropdown();
}