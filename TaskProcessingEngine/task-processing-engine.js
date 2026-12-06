// TaskFlow Solutions - Task Processing Engine

// --------------------------------------------------
// Existing Task Dataset
// --------------------------------------------------

const tasks = [
    {
        taskId: 101,
        employee: "Rahul",
        taskName: "Create Login Module",
        status: "Pending",
        priority: "High"
    },
    {
        taskId: 102,
        employee: "Priya",
        taskName: "Design Dashboard",
        status: "Completed",
        priority: "Medium"
    },
    {
        taskId: 103,
        employee: "Arun",
        taskName: "API Integration",
        status: "Pending",
        priority: "High"
    }
];


// --------------------------------------------------
// Requirement 1 & 2: Reusable Callback Processor
// --------------------------------------------------

const processTasks = (tasks, callback) => {
    if (!Array.isArray(tasks)) {
        throw new TypeError("Tasks must be an array.");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function.");
    }

    tasks.forEach((task) => {
        callback(task);
    });
};


// --------------------------------------------------
// Callback: Display Complete Task Information
// --------------------------------------------------

const displayTask = (task) => {
    console.log(
        `${task.taskName} - ${task.status}`
    );
};


// --------------------------------------------------
// Requirement 5: Priority Callback
// --------------------------------------------------

const displayPriority = (task) => {
    console.log(`${task.priority} Priority`);
};


// --------------------------------------------------
// Additional Callback: Employee
// --------------------------------------------------

const displayEmployee = (task) => {
    console.log(task.employee);
};


// --------------------------------------------------
// Requirement 6: Status Callback
// --------------------------------------------------

const displayStatus = (task) => {
    console.log(task.status);
};


// --------------------------------------------------
// Requirement 3: Custom Iterator
// --------------------------------------------------

const createTaskIterator = (tasks) => {
    let index = 0;

    return {
        next: () => {
            if (index < tasks.length) {
                return {
                    value: tasks[index++],
                    done: false
                };
            }

            return {
                value: undefined,
                done: true
            };
        }
    };
};


// --------------------------------------------------
// Requirement 4: Task Counter Using Closure
// --------------------------------------------------

const createTaskCounter = () => {
    let count = 0;

    return () => {
        count++;
        console.log(`Processed Tasks: ${count}`);
        return count;
    };
};


// --------------------------------------------------
// Requirement 7: Task Summary Generator
// --------------------------------------------------

const generateTaskSummary = (tasks) => {
    const summary = {
        totalTasks: tasks.length,
        completedTasks: 0,
        pendingTasks: 0,
        highPriorityTasks: 0
    };

    tasks.forEach((task) => {
        if (task.status === "Completed") {
            summary.completedTasks++;
        }

        if (task.status === "Pending") {
            summary.pendingTasks++;
        }

        if (task.priority === "High") {
            summary.highPriorityTasks++;
        }
    });

    return summary;
};


// --------------------------------------------------
// Requirement 8: Generator Function
// --------------------------------------------------

// Generator functions cannot be written as arrow functions.
// Therefore, function* is required here.

function* taskGenerator(tasks) {
    for (const task of tasks) {
        yield task;
    }
}


// --------------------------------------------------
// Bonus Requirement: Generic Reporting Engine
// --------------------------------------------------

const generateTaskReport = (tasks, callback) => {
    processTasks(tasks, callback);
};


// ==================================================
// TESTING ALL FEATURES
// ==================================================


// --------------------------------------------------
// 1. Callback Execution
// --------------------------------------------------

console.log("===== CALLBACK EXECUTION =====");

processTasks(tasks, displayTask);

console.log("\n===== PRIORITY CALLBACK =====");

processTasks(tasks, displayPriority);

console.log("\n===== EMPLOYEE CALLBACK =====");

processTasks(tasks, displayEmployee);

console.log("\n===== STATUS CALLBACK =====");

processTasks(tasks, displayStatus);


// --------------------------------------------------
// 2. Custom Iterator Output
// --------------------------------------------------

console.log("\n===== CUSTOM ITERATOR =====");

const iterator = createTaskIterator(tasks);

let iteratorResult = iterator.next();

while (!iteratorResult.done) {
    console.log(
        `${iteratorResult.value.taskId} - ${iteratorResult.value.taskName}`
    );

    iteratorResult = iterator.next();
}


// --------------------------------------------------
// 3. Closure Counter Output
// --------------------------------------------------

console.log("\n===== CLOSURE COUNTER =====");

const counter = createTaskCounter();

counter();
counter();
counter();


// --------------------------------------------------
// 4. Generator Output
// --------------------------------------------------

console.log("\n===== GENERATOR OUTPUT =====");

const generator = taskGenerator(tasks);

let generatorResult = generator.next();

while (!generatorResult.done) {
    console.log(
        `${generatorResult.value.taskId} - ${generatorResult.value.taskName}`
    );

    generatorResult = generator.next();
}


// --------------------------------------------------
// 5. Task Summary
// --------------------------------------------------

console.log("\n===== TASK SUMMARY =====");

const summary = generateTaskSummary(tasks);

console.log(summary);


// --------------------------------------------------
// 6. Bonus: Generic Reporting Engine
// --------------------------------------------------

console.log("\n===== BONUS REPORT: STATUS =====");

generateTaskReport(tasks, displayStatus);

console.log("\n===== BONUS REPORT: PRIORITY =====");

generateTaskReport(tasks, displayPriority);