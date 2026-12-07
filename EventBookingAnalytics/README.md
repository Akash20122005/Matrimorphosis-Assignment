# Event Booking Analytics Engine

## 1. Project Overview

The Event Booking Analytics Engine is an event management analytics system developed for EventSphere. The project fixes the incorrect booking analytics in the existing implementation and adds reusable reporting and validation features.

The system processes booking data to calculate event revenue, identify the top revenue event, calculate attendance percentage, generate customer spending information, identify VIP customers, validate bookings, and generate an analytics dashboard.

## 2. Features Implemented

- Event Revenue Report
- Top Revenue Event identification
- Attendance Percentage calculation
- Customer Spending Report
- VIP Customer identification
- Booking validation with all validation errors
- Analytics Dashboard object
- Reusable functions for each business operation
- Use of JavaScript array methods such as `reduce()`, `filter()`, and `map()`
- Refactored code with reusable business logic and no duplicated calculations

## 3. Bugs Fixed

### BUG-01: Incorrect Revenue Calculation

The original `calculateRevenue()` function added only `ticketPrice` for each booking instead of calculating revenue using the number of tickets purchased.

**Fix:** Revenue is calculated using:

`tickets × ticketPrice`

### BUG-02: Incorrect Attendee Filtering

The original `getAttendees()` function used the assignment operator `=` instead of the comparison operator `===`.

**Fix:** Changed the condition to:

`booking.attended === true`

### BUG-03: Event Ticket Total Not Initialized

The original `getPopularEvent()` function attempted to add tickets to an event total before initializing the event value. This could result in `NaN`.

**Fix:** Each new event is initialized with a total of `0` before adding its ticket count.

### BUG-04: Popular Event Not Identified

The original `getPopularEvent()` function returned the complete event map instead of identifying the event with the highest total number of tickets sold.

**Fix:** Event-wise ticket totals are calculated and the event with the highest total ticket count is identified.

## 4. How To Execute

### Prerequisite

Node.js must be installed on the system.

### Steps

1. Open the `EventBookingAnalytics` project folder in Visual Studio Code.
2. Open the integrated terminal.
3. Make sure the terminal is in the project folder.
4. Run the following command:

```bash
node booking-analytics.js
```

5. The program displays the revenue report, top revenue event, attendance report, customer spending report, VIP customers, dashboard output, and validation output.

## 5. Sample Output

### Revenue Report

```text
===== REVENUE REPORT =====
Angular Summit : 2500
NodeJS Bootcamp : 700
React Conference : 2400
```

### Top Revenue Event

```text
===== TOP REVENUE EVENT =====
Top Revenue Event:
Angular Summit
Revenue: 2500
```

### Attendance Report

```text
===== ATTENDANCE REPORT =====
Attendance Percentage: 75%
```

### Customer Spending Report

```text
===== CUSTOMER SPENDING =====
Rahul : 1000
Priya : 700
Arun : 1500
Divya : 2400
```

### VIP Customers

```text
===== VIP CUSTOMERS =====
Arun
Divya
```

### Dashboard Output

```text
===== DASHBOARD OUTPUT =====
{
  totalRevenue: 5600,
  totalBookings: 4,
  totalAttendees: 3,
  attendancePercentage: 75,
  topRevenueEvent: 'Angular Summit',
  vipCustomers: [ 'Arun', 'Divya' ]
}
```

### Validation Output

```text
===== VALIDATION OUTPUT =====
{
  isValid: false,
  errors: [
    'Customer Name Required',
    'Invalid Ticket Count',
    'Ticket Price Required'
  ]
}
```
