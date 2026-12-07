// EventSphere - Event Booking Analytics Engine

const bookings = [
    {
        bookingId: 1,
        customerName: "Rahul",
        eventName: "Angular Summit",
        tickets: 2,
        ticketPrice: 500,
        attended: true
    },
    {
        bookingId: 2,
        customerName: "Priya",
        eventName: "NodeJS Bootcamp",
        tickets: 1,
        ticketPrice: 700,
        attended: false
    },
    {
        bookingId: 3,
        customerName: "Arun",
        eventName: "Angular Summit",
        tickets: 3,
        ticketPrice: 500,
        attended: true
    },
    {
        bookingId: 4,
        customerName: "Divya",
        eventName: "React Conference",
        tickets: 4,
        ticketPrice: 600,
        attended: true
    }
];


// 1. Generate Event Revenue Report

const generateRevenueReport = (bookings) => {
    const revenueMap = {};

    bookings.forEach((booking) => {
        const revenue = booking.tickets * booking.ticketPrice;

        if (!revenueMap[booking.eventName]) {
            revenueMap[booking.eventName] = 0;
        }

        revenueMap[booking.eventName] += revenue;
    });

    return revenueMap;
};


// 2. Generate Top Revenue Event

const getTopRevenueEvent = (bookings) => {
    const revenueReport = generateRevenueReport(bookings);

    let topEvent = "";
    let topRevenue = 0;

    for (const eventName in revenueReport) {
        if (revenueReport[eventName] > topRevenue) {
            topRevenue = revenueReport[eventName];
            topEvent = eventName;
        }
    }

    return {
        eventName: topEvent,
        revenue: topRevenue
    };
};


// 3. Generate Attendance Report

const generateAttendanceReport = (bookings) => {
    const attendedBookings = bookings.filter(
        (booking) => booking.attended === true
    );

    const percentage =
        bookings.length === 0
            ? 0
            : (attendedBookings.length / bookings.length) * 100;

    return Number(percentage.toFixed(2));
};


// 4. Generate Customer Spending Report

const generateCustomerSpending = (bookings) => {
    const spendingMap = {};

    bookings.forEach((booking) => {
        spendingMap[booking.customerName] =
            booking.tickets * booking.ticketPrice;
    });

    return spendingMap;
};


// 5. Generate VIP Customers

const generateVipCustomers = (bookings) => {
    const spendingReport = generateCustomerSpending(bookings);

    return Object.entries(spendingReport)
        .filter(([customerName, spending]) => spending >= 1500)
        .map(([customerName]) => customerName);
};


// 6. Booking Validation

const validateBooking = (booking) => {
    const errors = [];

    if (!booking.customerName || booking.customerName.trim() === "") {
        errors.push("Customer Name Required");
    }

    if (!Number.isInteger(booking.tickets) || booking.tickets <= 0) {
        errors.push("Invalid Ticket Count");
    }

    if (
        booking.ticketPrice === null ||
        booking.ticketPrice === undefined ||
        booking.ticketPrice <= 0
    ) {
        errors.push("Ticket Price Required");
    }

    return {
        isValid: errors.length === 0,
        errors: errors
    };
};


// 7. Generate Analytics Dashboard

const generateDashboard = (bookings) => {
    const revenueReport = generateRevenueReport(bookings);
    const topRevenueEvent = getTopRevenueEvent(bookings);
    const attendees = bookings.filter(
        (booking) => booking.attended === true
    );
    const vipCustomers = generateVipCustomers(bookings);

    return {
        totalRevenue: Object.values(revenueReport).reduce(
            (total, revenue) => total + revenue,
            0
        ),
        totalBookings: bookings.length,
        totalAttendees: attendees.length,
        attendancePercentage: generateAttendanceReport(bookings),
        topRevenueEvent: topRevenueEvent.eventName,
        vipCustomers: vipCustomers
    };
};


// ===============================
// OUTPUT / TESTING
// ===============================

console.log("===== REVENUE REPORT =====");

const revenueReport = generateRevenueReport(bookings);

for (const eventName in revenueReport) {
    console.log(`${eventName} : ${revenueReport[eventName]}`);
}


console.log("\n===== TOP REVENUE EVENT =====");

const topEvent = getTopRevenueEvent(bookings);

console.log(`Top Revenue Event:`);
console.log(topEvent.eventName);
console.log(`Revenue: ${topEvent.revenue}`);


console.log("\n===== ATTENDANCE REPORT =====");

console.log(`Attendance Percentage: ${generateAttendanceReport(bookings)}%`);


console.log("\n===== CUSTOMER SPENDING =====");

const spendingReport = generateCustomerSpending(bookings);

for (const customerName in spendingReport) {
    console.log(`${customerName} : ${spendingReport[customerName]}`);
}


console.log("\n===== VIP CUSTOMERS =====");

const vipCustomers = generateVipCustomers(bookings);

vipCustomers.forEach((customer) => {
    console.log(customer);
});


console.log("\n===== DASHBOARD OUTPUT =====");

const dashboard = generateDashboard(bookings);

console.log(dashboard);


console.log("\n===== VALIDATION OUTPUT =====");

const invalidBooking = {
    bookingId: 10,
    customerName: "",
    tickets: -2,
    ticketPrice: null
};

console.log(validateBooking(invalidBooking));