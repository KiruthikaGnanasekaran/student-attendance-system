// ====== LOGIN PAGE LOGIC ======
const adminUsername = "admin";
const adminPassword = "admin123";

const loginForm = document.getElementById("loginForm");
if (loginForm) { // Runs only on login page
    const errorEl = document.getElementById("error");

    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        if (username === adminUsername && password === adminPassword) {
            // Successful login → redirect to attendance page
            window.location.href = "attendance.html";
        } else {
            errorEl.innerText = "Invalid username or password!";
        }
    });
}

// ====== ATTENDANCE PAGE LOGIC ======
if (document.getElementById("studentTable")) {

    // ====== Sample Student Data (Dynamic Dept & Year) ======
    const studentData = {
        "CSE": {
            "1st": [
                { regNo: "22CS001", name: "Alice" },
                { regNo: "22CS002", name: "Bob" },
                { regNo: "22CS003", name: "Dany" }

            ],
            "2nd": [
                { regNo: "21CS001", name: "Charlie" },
                { regNo: "21CS002", name: "Diana" },
                { regNo: "21CS003", name: "Jack" }

            ],
            "3rd":[
                { regNo: "20CS001", name: "Charlie" },
                { regNo: "20CS002", name: "Diana" },
                { regNo: "20CS003", name: "kiran" }


            ],
            "4th":[
                { regNo: "19CS001", name: "Charlie" },
                { regNo: "19CS002", name: "Diana" },
                { regNo: "19CS002", name: "George" }

            ]
        },
        
        "AGRI": {
            "1st": [
                { regNo: "22AG001", name: "Kiran" },
                { regNo: "22AG002", name: "Lila" },
                { regNo: "22AG003", name: "Hendry" }

            ],
            "2nd":[
                { regNo: "21AG001", name: "Kiran" },
                { regNo: "21AG002", name: "Lila" },
                { regNo: "21AG003", name: "Hendry" }

            ],
            "3rd":[
                 { regNo: "20AG001", name: "Kiran" },
                { regNo: "20AG002", name: "Lila" },
                { regNo: "20AG003", name: "Hendry" }

            ],
            "4th":[
                 { regNo: "19AG001", name: "Kiran" },
                { regNo: "19AG002", name: "Lila" },
                { regNo: "19AG003", name: "Hendry" }

            ]
        }
    };

    // ====== Select DOM Elements ======
    const departmentEl = document.getElementById("department");
    const yearEl = document.getElementById("year");
    const studentTableBody = document.querySelector("#studentTable tbody");
    const submitBtn = document.getElementById("submitAttendance");

    const presentListEl = document.getElementById("presentList");
    const absentListEl = document.getElementById("absentList");
    const odListEl = document.getElementById("odList");
    const attendanceDateEl = document.getElementById("attendanceDate");

    // ====== Load Students Based on Dept & Year ======
    function loadStudents() {
        const dept = departmentEl.value;
        const year = yearEl.value;

        const students = (studentData[dept] && studentData[dept][year]) || [];
        studentTableBody.innerHTML = "";

        students.forEach((student, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${student.regNo}</td>
                <td>${student.name}</td>
                <td><input type="radio" name="att${index}" value="Present"></td>
                <td><input type="radio" name="att${index}" value="Absent"></td>
                <td><input type="radio" name="att${index}" value="OD"></td>
            `;
            studentTableBody.appendChild(row);
        });

        // Save current students globally for submission
        window.currentStudents = students;
    }

    // ====== Submit Attendance ======
    function submitAttendance() {
        const presentStudents = [];
        const absentStudents = [];
        const odStudents = [];

        const students = window.currentStudents || [];

        students.forEach((student, index) => {
            const options = document.getElementsByName(`att${index}`);
            let marked = false;
            options.forEach(option => {
                if(option.checked){
                    marked = true;
                    if(option.value === "Present") presentStudents.push(student.name);
                    else if(option.value === "Absent") absentStudents.push(student.name);
                    else if(option.value === "OD") odStudents.push(student.name);
                }
            });
            if(!marked) absentStudents.push(student.name); // default absent
        });

        // ===== Display Summary =====
        const today = new Date();
        const date = today.toLocaleDateString();
        const time = today.toLocaleTimeString();

        attendanceDateEl.innerText = `Date & Time: ${date} ${time}`;

        // attendanceDateEl.innerText = `Date: ${today.toLocaleDateString()}`;

        presentListEl.innerText = `Present (${presentStudents.length}): ${presentStudents.join(", ")}`;
        absentListEl.innerText = `Absent (${absentStudents.length}): ${absentStudents.join(", ")}`;
        odListEl.innerText = `OD (${odStudents.length}): ${odStudents.join(", ")}`;

        // ===== Store in LocalStorage =====
        const attendanceRecord = {
            date: today.toLocaleDateString(),
            department: departmentEl.value,
            year: yearEl.value,
            present: presentStudents,
            absent: absentStudents,
            od: odStudents
        };

        localStorage.setItem(`attendance-${departmentEl.value}-${yearEl.value}-${today.toDateString()}`, JSON.stringify(attendanceRecord));

        // alert("Attendance submitted successfully!");
    }

    // ====== Event Listeners ======
    departmentEl.addEventListener("change", loadStudents);
    yearEl.addEventListener("change", loadStudents);
    window.addEventListener("load", loadStudents);
    submitBtn.addEventListener("click", submitAttendance);
}
