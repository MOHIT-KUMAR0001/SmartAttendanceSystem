const courses = {
    UG001: "Bachelor of Technology (B.Tech)",
    UG002: "Bachelor of Science (B.Sc)",
    UG003: "Bachelor of Commerce (B.Com)",
    UG004: "Bachelor of Arts (B.A.)",
    UG005: "Bachelor of Business Administration (BBA)",
    UG006: "Bachelor of Management Studies (BMS)",
    UG007: "Bachelor of Architecture (B.Arch)",
    UG008: "Bachelor of Education (B.Ed)",
    UG009: "Bachelor of Computer Applications (CA)",
    PG001: "Master of Technology (M.Tech)",
    PG002: "Master of Science (M.Sc)",
    PG003: "Master of Commerce (M.Com)",
    PG004: "Master of Arts (M.A.)",
    PG005: "Master of Business Administration (MBA)",
    PG006: "Master of Computer Applications (MCA)"
};


const finder = (coursename) => {
    for (const id in courses) {
        if (courses[id] == coursename) {
            return id;
        }
    }
}
console.log(finder("Master of Business Administration (MBA)")); // Output: PG005