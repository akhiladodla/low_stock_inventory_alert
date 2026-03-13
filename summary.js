function summarizeWorkOrders(workOrders) {
    const total = workOrders.length;

    let open = 0;
    let closed = 0;
    let sumLabour = 0;

    for (const wo of workOrders) {
        if (wo.status === "OPEN") open++;
        if (wo.status === "CLOSE") closed++;
        sumLabour += wo.labourHours;
    }

    const avgLabourHours = Number((sumLabour / total).toFixed(1));

    return { total, open, closed, avgLabourHours };
}

const wos = [
    { id: "WO1001", status: "OPEN", labourHours: 3.5 },
    { id: "WO1002", status: "CLOSE", labourHours: 6.0 },
    { id: "WO1003", status: "OPEN", labourHours: 2.0 }
];

console.log(summarizeWorkOrders(wos));
//An array of work order objects,with id,status and workorder labourhours
//the goal is to return the summary with total,open,closed and average labour hours
//by the adding the labour hours we need to caluclate the average labour hours by dividing the total labour hours by the total number of work orders and rounding to one decimal place.