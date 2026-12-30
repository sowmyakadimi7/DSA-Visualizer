/* =========================================
   DSA VISUALIZER
   Interactive JavaScript
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const algorithmSelect =
    document.getElementById("algorithmSelect");

const arrayInput =
    document.getElementById("arrayInput");

const visualizeButton =
    document.getElementById("visualizeButton");

const resetButton =
    document.getElementById("resetButton");

const visualArea =
    document.getElementById("visualArea");

const stepCount =
    document.getElementById("stepCount");

const comparisonCount =
    document.getElementById("comparisonCount");

const swapCount =
    document.getElementById("swapCount");

const statusText =
    document.getElementById("statusText");

const timeComplexity =
    document.getElementById("timeComplexity");

const spaceComplexity =
    document.getElementById("spaceComplexity");

const algorithmDescription =
    document.getElementById("algorithmDescription");


/* =========================================
   DATA
========================================= */

const algorithmInfo = {

    bubble: {
        time: "O(n²)",
        space: "O(1)",
        description:
            "Bubble Sort repeatedly compares adjacent values and swaps them when they are in the wrong order."
    },

    selection: {
        time: "O(n²)",
        space: "O(1)",
        description:
            "Selection Sort repeatedly finds the smallest value and places it in the correct position."
    },

    insertion: {
        time: "O(n²)",
        space: "O(1)",
        description:
            "Insertion Sort builds a sorted section by inserting each new value into its correct position."
    },

    merge: {
        time: "O(n log n)",
        space: "O(n)",
        description:
            "Merge Sort divides the array into smaller sections, sorts them and merges them together."
    },

    quick: {
        time: "O(n log n)",
        space: "O(log n)",
        description:
            "Quick Sort selects a pivot and partitions values around the pivot before recursively sorting them."
    },

    binary: {
        time: "O(log n)",
        space: "O(1)",
        description:
            "Binary Search repeatedly divides a sorted array in half to find the target value."
    }

};


/* =========================================
   STATE
========================================= */

let values = [5, 2, 8, 1, 3];

let animationTimer = null;

let currentStep = 0;

let comparisons = 0;

let swaps = 0;


/* =========================================
   PARSE INPUT
========================================= */

function getInputArray() {

    const input =
        arrayInput.value
            .split(",")
            .map(value => Number(value.trim()))
            .filter(value => Number.isFinite(value));

    if (input.length === 0) {

        alert(
            "Please enter numbers like: 5, 2, 8, 1, 3"
        );

        return null;
    }

    return input.slice(0, 18);
}


/* =========================================
   RENDER ARRAY
========================================= */

function renderArray(
    array,
    active = [],
    swapping = [],
    sorted = []
) {

    visualArea.innerHTML = "";

    if (!array.length) {
        return;
    }

    const maximum =
        Math.max(...array.map(value => Math.abs(value)), 1);

    array.forEach((value, index) => {

        const bar =
            document.createElement("div");

        bar.className = "array-bar";

        const height =
            Math.max(
                35,
                (Math.abs(value) / maximum) * 240
            );

        bar.style.setProperty(
            "--bar-height",
            `${height}px`
        );

        bar.textContent = value;

        if (sorted.includes(index)) {

            bar.classList.add("sorted");

        } else if (swapping.includes(index)) {

            bar.classList.add("swap");

        } else if (active.includes(index)) {

            bar.classList.add("compare");

        }

        bar.style.animationDelay =
            `${index * 0.03}s`;

        visualArea.appendChild(bar);

    });

}


/* =========================================
   RESET STATS
========================================= */

function resetStats() {

    currentStep = 0;

    comparisons = 0;

    swaps = 0;

    stepCount.textContent = "0";

    comparisonCount.textContent = "0";

    swapCount.textContent = "0";

    statusText.textContent = "Ready";

}


/* =========================================
   UPDATE ALGORITHM INFO
========================================= */

function updateAlgorithmInfo() {

    const type =
        algorithmSelect.value;

    const info =
        algorithmInfo[type];

    timeComplexity.textContent =
        info.time;

    spaceComplexity.textContent =
        info.space;

    algorithmDescription.textContent =
        info.description;
}

algorithmSelect.addEventListener(
    "change",
    updateAlgorithmInfo
);


/* =========================================
   CREATE SORT STEPS
========================================= */

function createSortSteps(array, type) {

    const data = [...array];

    const steps = [];

    function save(
        active = [],
        swapping = [],
        sorted = []
    ) {

        steps.push({

            array: [...data],

            active: [...active],

            swapping: [...swapping],

            sorted: [...sorted]

        });

    }


    /* =====================================
       BUBBLE SORT
    ===================================== */

    if (type === "bubble") {

        const sorted = [];

        for (
            let i = 0;
            i < data.length;
            i++
        ) {

            for (
                let j = 0;
                j < data.length - i - 1;
                j++
            ) {

                comparisons++;

                save(
                    [j, j + 1],
                    [],
                    sorted
                );

                if (
                    data[j] >
                    data[j + 1]
                ) {

                    [
                        data[j],
                        data[j + 1]
                    ] = [
                        data[j + 1],
                        data[j]
                    ];

                    swaps++;

                    save(
                        [],
                        [j, j + 1],
                        sorted
                    );

                }

            }

            sorted.unshift(
                data.length - i - 1
            );

        }

    }


    /* =====================================
       SELECTION SORT
    ===================================== */

    else if (type === "selection") {

        const sorted = [];

        for (
            let i = 0;
            i < data.length;
            i++
        ) {

            let minimum = i;

            for (
                let j = i + 1;
                j < data.length;
                j++
            ) {

                comparisons++;

                save(
                    [minimum, j],
                    [],
                    sorted
                );

                if (
                    data[j] <
                    data[minimum]
                ) {

                    minimum = j;

                }

            }

            if (minimum !== i) {

                [
                    data[i],
                    data[minimum]
                ] = [
                    data[minimum],
                    data[i]
                ];

                swaps++;

                save(
                    [],
                    [i, minimum],
                    sorted
                );

            }

            sorted.push(i);

        }

    }


    /* =====================================
       INSERTION SORT
    ===================================== */

    else if (type === "insertion") {

        const sorted = [0];

        for (
            let i = 1;
            i < data.length;
            i++
        ) {

            let j = i;

            while (j > 0) {

                comparisons++;

                save(
                    [j - 1, j],
                    [],
                    sorted
                );

                if (
                    data[j - 1] <=
                    data[j]
                ) {

                    break;

                }

                [
                    data[j - 1],
                    data[j]
                ] = [
                    data[j],
                    data[j - 1]
                ];

                swaps++;

                save(
                    [],
                    [j - 1, j],
                    sorted
                );

                j--;

            }

            sorted.push(i);

        }

    }


    /* =====================================
       MERGE SORT
    ===================================== */

    else if (type === "merge") {

        function merge(
            left,
            middle,
            right
        ) {

            const leftPart =
                data.slice(
                    left,
                    middle + 1
                );

            const rightPart =
                data.slice(
                    middle + 1,
                    right + 1
                );

            let i = 0;

            let j = 0;

            let position = left;


            while (
                i < leftPart.length &&
                j < rightPart.length
            ) {

                comparisons++;

                save(
                    [
                        left + i,
                        middle + 1 + j
                    ]
                );

                if (
                    leftPart[i] <=
                    rightPart[j]
                ) {

                    data[position] =
                        leftPart[i];

                    i++;

                } else {

                    data[position] =
                        rightPart[j];

                    j++;

                }

                save([], [position]);

                position++;

            }


            while (
                i < leftPart.length
            ) {

                data[position] =
                    leftPart[i];

                i++;

                save([], [position]);

                position++;

            }


            while (
                j < rightPart.length
            ) {

                data[position] =
                    rightPart[j];

                j++;

                save([], [position]);

                position++;

            }

        }


        function mergeSort(
            left,
            right
        ) {

            if (left >= right) {
                return;
            }

            const middle =
                Math.floor(
                    (left + right) / 2
                );

            mergeSort(
                left,
                middle
            );

            mergeSort(
                middle + 1,
                right
            );

            merge(
                left,
                middle,
                right
            );

        }


        mergeSort(
            0,
            data.length - 1
        );

    }


    /* =====================================
       QUICK SORT
    ===================================== */

    else if (type === "quick") {

        function quickSort(
            left,
            right
        ) {

            if (left >= right) {
                return;
            }

            const pivot =
                data[right];

            let position = left;


            for (
                let i = left;
                i < right;
                i++
            ) {

                comparisons++;

                save(
                    [i, right]
                );

                if (
                    data[i] < pivot
                ) {

                    if (
                        position !== i
                    ) {

                        [
                            data[position],
                            data[i]
                        ] = [
                            data[i],
                            data[position]
                        ];

                        swaps++;

                        save(
                            [],
                            [
                                position,
                                i
                            ]
                        );

                    }

                    position++;

                }

            }


            [
                data[position],
                data[right]
            ] = [
                data[right],
                data[position]
            ];

            swaps++;

            save(
                [],
                [
                    position,
                    right
                ]
            );


            quickSort(
                left,
                position - 1
            );

            quickSort(
                position + 1,
                right
            );

        }


        quickSort(
            0,
            data.length - 1
        );

    }


    steps.push({

        array: [...data],

        active: [],

        swapping: [],

        sorted:
            data.map(
                (_, index) => index
            )

    });

    return steps;

}


/* =========================================
   RUN SORT
========================================= */

function runSortingAlgorithm() {

    const array =
        getInputArray();

    if (!array) {
        return;
    }

    clearInterval(
        animationTimer
    );

    values = [...array];

    resetStats();

    statusText.textContent =
        "Running...";


    const type =
        algorithmSelect.value;


    const steps =
        createSortSteps(
            values,
            type
        );


    let position = 0;


    animationTimer =
        setInterval(() => {

            if (
                position >=
                steps.length
            ) {

                clearInterval(
                    animationTimer
                );

                animationTimer = null;

                statusText.textContent =
                    "Complete ✓";

                return;
            }


            const step =
                steps[position];


            values =
                step.array;


            renderArray(
                step.array,
                step.active,
                step.swapping,
                step.sorted
            );


            currentStep =
                position + 1;


            stepCount.textContent =
                currentStep;

            comparisonCount.textContent =
                comparisons;

            swapCount.textContent =
                swaps;


            position++;

        }, 450);

}


/* =========================================
   BINARY SEARCH
========================================= */

function runBinarySearch() {

    const array =
        getInputArray();

    if (!array) {
        return;
    }


    clearInterval(
        animationTimer
    );

    const sorted =
        [...array].sort(
            (a, b) => a - b
        );

    values = sorted;

    resetStats();

    renderArray(sorted);

    const target =
        Number(
            prompt(
                "Enter the number to search for:"
            )
        );


    if (
        !Number.isFinite(target)
    ) {

        statusText.textContent =
            "Cancelled";

        return;

    }


    statusText.textContent =
        "Searching...";


    let left = 0;

    let right =
        sorted.length - 1;

    let found = -1;


    animationTimer =
        setInterval(() => {

            if (left > right) {

                clearInterval(
                    animationTimer
                );

                animationTimer = null;

                statusText.textContent =
                    found !== -1
                        ? "Found ✓"
                        : "Not Found";

                if (found !== -1) {

                    renderArray(
                        sorted,
                        [],
                        [],
                        [found]
                    );

                }

                return;
            }


            const middle =
                Math.floor(
                    (left + right) / 2
                );


            comparisons++;

            currentStep++;

            stepCount.textContent =
                currentStep;

            comparisonCount.textContent =
                comparisons;


            renderArray(
                sorted,
                [middle]
            );


            if (
                sorted[middle] ===
                target
            ) {

                found = middle;

                left = 1;

                right = 0;

            }

            else if (
                sorted[middle] <
                target
            ) {

                left =
                    middle + 1;

            }

            else {

                right =
                    middle - 1;

            }

        }, 700);

}


/* =========================================
   VISUALIZE BUTTON
========================================= */

visualizeButton.addEventListener(
    "click",
    () => {

        const algorithm =
            algorithmSelect.value;


        if (
            algorithm === "binary"
        ) {

            runBinarySearch();

        } else {

            runSortingAlgorithm();

        }

    }
);


/* =========================================
   RESET BUTTON
========================================= */

resetButton.addEventListener(
    "click",
    () => {

        clearInterval(
            animationTimer
        );

        animationTimer = null;

        const array =
            getInputArray();

        if (!array) {
            return;
        }

        values = [...array];

        resetStats();

        renderArray(values);

    }
);


/* =========================================
   ENTER KEY
========================================= */

arrayInput.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Enter"
        ) {

            visualizeButton.click();

        }

    }
);


/* =========================================
   THEME
========================================= */

const themeButton =
    document.getElementById(
        "themeButton"
    );


const savedTheme =
    localStorage.getItem(
        "dsa-theme"
    );


if (
    savedTheme === "light"
) {

    document.body.classList.add(
        "light"
    );

    themeButton.textContent =
        "🌙";

} else {

    themeButton.textContent =
        "☀️";

}


themeButton.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light"
        );


        const light =
            document.body.classList.contains(
                "light"
            );


        localStorage.setItem(
            "dsa-theme",
            light
                ? "light"
                : "dark"
        );


        themeButton.textContent =
            light
                ? "🌙"
                : "☀️";

    }
);


/* =========================================
   STACK
========================================= */

let stack = [];


const stackInput =
    document.getElementById(
        "stackInput"
    );

const stackArea =
    document.getElementById(
        "stackArea"
    );

const pushButton =
    document.getElementById(
        "pushButton"
    );

const popButton =
    document.getElementById(
        "popButton"
    );


function renderStack() {

    stackArea.innerHTML = "";


    if (stack.length === 0) {

        stackArea.innerHTML =
            '<span style="color:var(--muted)">Stack is empty</span>';

        return;

    }


    [...stack]
        .reverse()
        .forEach(value => {

            const node =
                document.createElement(
                    "div"
                );

            node.className =
                "structure-node";

            node.textContent =
                value;

            stackArea.appendChild(
                node
            );

        });

}


pushButton.addEventListener(
    "click",
    () => {

        const value =
            stackInput.value.trim();

        if (!value) {

            alert(
                "Enter a value first."
            );

            return;

        }

        stack.push(value);

        stackInput.value = "";

        renderStack();

    }
);


popButton.addEventListener(
    "click",
    () => {

        if (stack.length === 0) {

            alert(
                "Stack is empty."
            );

            return;

        }

        stack.pop();

        renderStack();

    }
);


/* =========================================
   QUEUE
========================================= */

let queue = [];


const queueInput =
    document.getElementById(
        "queueInput"
    );

const queueArea =
    document.getElementById(
        "queueArea"
    );

const enqueueButton =
    document.getElementById(
        "enqueueButton"
    );

const dequeueButton =
    document.getElementById(
        "dequeueButton"
    );


function renderQueue() {

    queueArea.innerHTML = "";


    if (queue.length === 0) {

        queueArea.innerHTML =
            '<span style="color:var(--muted)">Queue is empty</span>';

        return;

    }


    queue.forEach(value => {

        const node =
            document.createElement(
                "div"
            );

        node.className =
            "structure-node queue-node";

        node.textContent =
            value;

        queueArea.appendChild(
            node
        );

    });

}


enqueueButton.addEventListener(
    "click",
    () => {

        const value =
            queueInput.value.trim();

        if (!value) {

            alert(
                "Enter a value first."
            );

            return;

        }

        queue.push(value);

        queueInput.value = "";

        renderQueue();

    }
);


dequeueButton.addEventListener(
    "click",
    () => {

        if (queue.length === 0) {

            alert(
                "Queue is empty."
            );

            return;

        }

        queue.shift();

        renderQueue();

    }
);


/* =========================================
   LINKED LIST
========================================= */

let linkedList = [];


const linkedListInput =
    document.getElementById(
        "linkedListInput"
    );

const linkedListArea =
    document.getElementById(
        "linkedListArea"
    );

const addNodeButton =
    document.getElementById(
        "addNodeButton"
    );

const removeNodeButton =
    document.getElementById(
        "removeNodeButton"
    );


function renderLinkedList() {

    linkedListArea.innerHTML = "";


    if (
        linkedList.length === 0
    ) {

        linkedListArea.innerHTML =
            '<span style="color:var(--muted)">List is empty</span>';

        return;

    }


    linkedList.forEach(
        (value, index) => {

            const node =
                document.createElement(
                    "div"
                );

            node.className =
                "structure-node linked-node";

            node.textContent =
                value;

            linkedListArea.appendChild(
                node
            );


            if (
                index <
                linkedList.length - 1
            ) {

                const arrow =
                    document.createElement(
                        "span"
                    );

                arrow.className =
                    "link-arrow";

                arrow.textContent =
                    "→";

                linkedListArea.appendChild(
                    arrow
                );

            }

        }
    );

}


addNodeButton.addEventListener(
    "click",
    () => {

        const value =
            linkedListInput.value.trim();

        if (!value) {

            alert(
                "Enter a value first."
            );

            return;

        }

        linkedList.push(value);

        linkedListInput.value = "";

        renderLinkedList();

    }
);


removeNodeButton.addEventListener(
    "click",
    () => {

        if (
            linkedList.length === 0
        ) {

            alert(
                "Linked List is empty."
            );

            return;

        }

        linkedList.pop();

        renderLinkedList();

    }
);


/* =========================================
   INITIALIZE
========================================= */

updateAlgorithmInfo();

renderArray(values);

renderStack();

renderQueue();

renderLinkedList();