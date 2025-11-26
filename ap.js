function daysUntilRamzan() {

    let ramzanDate = new Date("2026-02-19");


    let today = new Date();


    let diff = ramzanDate.getTime() - today.getTime();


    let oneDay = 24 * 60 * 60 * 1000;


    let daysLeft = Math.floor(diff / oneDay);

    if (daysLeft > 0) {
        return "Ramzan me " + daysLeft + " din baqi hain.";
    } else (daysLeft === 0) 
}

console.log(daysUntilRamzan());
