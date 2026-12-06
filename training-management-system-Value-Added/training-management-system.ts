interface Trainee {
    traineeId: number;
    name: string;
}

interface LearningPathNode {
    courseName: string;
    children: LearningPathNode[];
}


// ==========================================
// Part 1 - Recently Viewed Courses (Stack)
// ==========================================

class RecentlyViewedCourses {
    private stack: string[] = [];

    push(course: string): void {
        this.stack.push(course);
    }

    pop(): string | undefined {
        return this.stack.pop();
    }
}


// ==========================================
// Part 1 - Doubt Resolution Queue
// ==========================================

class DoubtQueue {
    private queue: string[] = [];

    enqueue(question: string): void {
        this.queue.push(question);
    }

    dequeue(): string | undefined {
        return this.queue.shift();
    }
}


// ==========================================
// Existing Dataset
// ==========================================

const trainees: Trainee[] = [
    { traineeId: 101, name: "Rahul" },
    { traineeId: 102, name: "Priya" },
    { traineeId: 103, name: "Arun" },
    { traineeId: 104, name: "Divya" }
];

const courses: string[] = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "Angular"
];


// ==========================================
// Stack Module
// ==========================================

const viewedCourses = new RecentlyViewedCourses();

viewedCourses.push("HTML");
viewedCourses.push("CSS");
viewedCourses.push("JavaScript");

const currentCourse = viewedCourses.pop();

if (currentCourse !== undefined) {
    console.log("Current Course:", currentCourse.toUpperCase());
}


// ==========================================
// Queue Module
// ==========================================

const doubts = new DoubtQueue();

doubts.enqueue("Angular Routing");
doubts.enqueue("RxJS");

const currentDoubt = doubts.dequeue();

if (currentDoubt !== undefined) {
    console.log("Current Doubt:", currentDoubt);
}


// ==========================================
// Bug-03 Fixed
// ==========================================

const traineeId: number = 102;

console.log("Trainee ID + 10:", traineeId + 10);


// ==========================================
// Requirement 1 - Binary Search
// ==========================================

function searchTraineeById(
    trainees: Trainee[],
    traineeId: number
): Trainee | null {

    let left: number = 0;
    let right: number = trainees.length - 1;

    while (left <= right) {

        const middle: number = Math.floor((left + right) / 2);
        const middleTrainee: Trainee = trainees[middle];

        if (middleTrainee.traineeId === traineeId) {
            return middleTrainee;
        }

        if (middleTrainee.traineeId < traineeId) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }

    return null;
}


// ==========================================
// Binary Search Output
// ==========================================

console.log("\n===== BINARY SEARCH =====");

const foundTrainee = searchTraineeById(trainees, 103);

console.log("Search 103:", foundTrainee);

const missingTrainee = searchTraineeById(trainees, 999);

console.log("Search 999:", missingTrainee);


// ==========================================
// Requirement 2 - Create Learning Path Tree
// ==========================================

function createLearningPathTree(): LearningPathNode {

    const angular: LearningPathNode = {
        courseName: "Angular",
        children: []
    };

    const typeScript: LearningPathNode = {
        courseName: "TypeScript",
        children: [angular]
    };

    const javaScript: LearningPathNode = {
        courseName: "JavaScript",
        children: [typeScript]
    };

    const html: LearningPathNode = {
        courseName: "HTML",
        children: []
    };

    const css: LearningPathNode = {
        courseName: "CSS",
        children: []
    };

    const frontend: LearningPathNode = {
        courseName: "Frontend",
        children: [
            html,
            css,
            javaScript
        ]
    };

    const nodeJs: LearningPathNode = {
        courseName: "Node.js",
        children: []
    };

    const expressJs: LearningPathNode = {
        courseName: "Express.js",
        children: []
    };

    const backend: LearningPathNode = {
        courseName: "Backend",
        children: [
            nodeJs,
            expressJs
        ]
    };

    const root: LearningPathNode = {
        courseName: "Programming",
        children: [
            frontend,
            backend
        ]
    };

    return root;
}


// ==========================================
// Requirement 3 - Preorder Traversal
// ==========================================

function displayLearningPath(
    root: LearningPathNode
): void {

    console.log(root.courseName);

    for (const child of root.children) {
        displayLearningPath(child);
    }
}


// ==========================================
// Helper Function for Learning Path Report
// ==========================================

function getAllCourses(
    node: LearningPathNode,
    coursesList: string[]
): void {

    coursesList.push(node.courseName);

    for (const child of node.children) {
        getAllCourses(child, coursesList);
    }
}


// ==========================================
// Requirement 4 - Learning Path Report
// ==========================================

function generateLearningPathReport(
    root: LearningPathNode
): void {

    const frontend: LearningPathNode = root.children[0];
    const backend: LearningPathNode = root.children[1];

    const frontendCourses: string[] = [];

    for (const child of frontend.children) {
        getAllCourses(child, frontendCourses);
    }

    const backendCourses: string[] = [];

    for (const child of backend.children) {
        getAllCourses(child, backendCourses);
    }

    console.log("\n===== LEARNING PATH REPORT =====");

    console.log(`\n${frontend.courseName} Courses\n`);

    for (const course of frontendCourses) {
        console.log(course);
    }

    console.log(`\n${backend.courseName} Courses\n`);

    for (const course of backendCourses) {
        console.log(course);
    }
}


// ==========================================
// Create Learning Path Tree
// ==========================================

const learningPath = createLearningPathTree();


// ==========================================
// Tree Traversal Output
// ==========================================

console.log("\n===== TREE TRAVERSAL =====");

displayLearningPath(learningPath);


// ==========================================
// Learning Path Report
// ==========================================

generateLearningPathReport(learningPath);