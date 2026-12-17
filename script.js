
/* ========================================
   1. MARATHI AKSHARA SEGMENTATION
======================================== */

const segmenter = new Intl.Segmenter("mr", {
    granularity: "grapheme"
});

function getAksharas(text) {

    return Array.from(
        segmenter.segment(text.normalize("NFC")),
        item => item.segment
    );
}


/* ========================================
   2. MARATHI WORD BANK
======================================== */

const wordBank = [

    ["कमळ", "भारताचे राष्ट्रीय फूल"],

    ["मोर", "भारताचा राष्ट्रीय पक्षी"],

    ["नमन", "वंदन किंवा अभिवादन"],

    ["मगर", "पाण्यात राहणारा मोठा सरपटणारा प्राणी"],

    ["नगर", "शहराचा समानार्थी शब्द"],

    ["गगन", "आकाशाचा समानार्थी शब्द"],

    ["आकाश", "निळे दिसणारे नभ"],

    ["भारत", "आपला देश"],

    ["गुलाब", "सुगंधी फूल, ज्याला काटे असतात"],

    ["गाजर", "केशरी रंगाची भाजी"],

    ["घर", "राहण्याचे ठिकाण"],

    ["दरवाजा", "घरात प्रवेश करण्यासाठी असलेला भाग"],

    ["पाऊस", "ढगांतून पडणारे पाणी"],

    ["नदी", "वाहणारा नैसर्गिक जलप्रवाह"],

    ["समुद्र", "खाऱ्या पाण्याचा विशाल साठा"],

    ["सागर", "समुद्राचा समानार्थी शब्द"],

    ["सूर्य", "पृथ्वीला प्रकाश देणारा तारा"],

    ["चंद्र", "पृथ्वीचा नैसर्गिक उपग्रह"],

    ["मुंबई", "महाराष्ट्राची राजधानी"],

    ["पुणे", "शनिवारवाडा असलेले शहर"],

    ["घड्याळ", "वेळ दाखवणारे यंत्र"],

    ["आंबा", "फळांचा राजा"],

    ["दिवस", "रात्रीचा विरुद्धार्थी शब्द"],

    ["रात्र", "दिवसाचा विरुद्धार्थी शब्द"],

    ["जल", "पाण्याचा समानार्थी शब्द"],

    ["कान", "ऐकण्याचे इंद्रिय"],

    ["नाक", "वास घेण्याचे इंद्रिय"],

    ["कविता", "काव्यरचना"],

    ["कथा", "गोष्ट"],

    ["कागद", "लिहिण्यासाठी वापरला जाणारा पदार्थ"],

    ["कमर", "शरीराचा कंबरेचा भाग"],

    ["तारा", "रात्री आकाशात चमकणारी वस्तू"],

    ["बाग", "फुलझाडे लावण्याचे ठिकाण"],

    ["वाघ", "भारताचा राष्ट्रीय प्राणी"],

    ["हत्ती", "सोंड असलेला प्राणी"],

    ["ससा", "लांब कान असलेला छोटा प्राणी"],

    ["कासव", "पाठीवर कठीण कवच असलेला प्राणी"],

    ["धान्य", "गहू आणि तांदूळ यांचा प्रकार"],

    ["साखर", "गोड चव देणारा पदार्थ"],

    ["दूध", "गायीपासून मिळणारा पांढरा द्रव"],

    ["नारळ", "श्रीफळ"],

    ["फणस", "काटेरी सालीचे मोठे फळ"],

    ["मध", "मधमाश्यांपासून मिळणारा गोड पदार्थ"],

    ["मासा", "पाण्यात राहणारा कल्ले असलेला प्राणी"],

    ["रंग", "लाल, निळा, हिरवा यांचे सामान्य नाव"],

    ["बदल", "परिवर्तन"],

    ["दगड", "खडकाचा तुकडा"],

    ["डोंगर", "उंच भूभाग"],

    ["सडक", "रस्ता या अर्थाचा शब्द"],

    ["नाटक", "रंगमंचावरील अभिनयाची कलाकृती"],

    ["गणक", "गणना करणारा"],

    ["मन", "विचार आणि भावनांचे आंतरिक केंद्र"],

    ["वचन", "दिलेला शब्द किंवा आश्वासन"],

    ["वजन", "भाराचे सामान्य मोजमाप"],

    ["गजर", "जागे करण्यासाठी वाजणारा आवाज"],

    ["पवन", "वाऱ्याचा समानार्थी शब्द"],

    ["पान", "झाडाचा हिरवा भाग"],

    ["रान", "वन किंवा मोकळे शेत"],

    ["धन", "संपत्ती"],

    ["कलम", "लेखणी किंवा कायद्यातील विभाग"],

    ["मळा", "फळझाडे किंवा पिके लावलेली जागा"]

].map(([answer, clue]) => {

    return {
        answer,
        clue,
        letters: getAksharas(answer)
    };

}).filter(word => word.letters.length >= 2);


/* ========================================
   3. CONFIGURATION
======================================== */

const SIZE = 13;

const TARGET = 13;

const directions = {
    across: [0, 1],
    down: [1, 0]
};


/* ========================================
   4. CREATE EMPTY 2D GRID
======================================== */

function emptyGrid(size) {

    return Array.from(
        { length: size },
        () => Array(size).fill(null)
    );
}


function inside(board, row, col) {

    return (
        row >= 0 &&
        col >= 0 &&
        row < board.length &&
        col < board[0].length
    );
}


function occupied(board, row, col) {

    return (
        inside(board, row, col) &&
        board[row][col] !== null
    );
}


/* ========================================
   5. CHECK WHETHER A WORD CAN BE PLACED
======================================== */

function canPlace(
    board,
    word,
    row,
    col,
    direction,
    owners,
    requireCross = true
) {

    const [dr, dc] = directions[direction];

    const length = word.letters.length;

    const endRow = row + dr * (length - 1);

    const endCol = col + dc * (length - 1);


    // Check whether the word fits inside the grid

    if (
        !inside(board, row, col) ||
        !inside(board, endRow, endCol)
    ) {
        return -1;
    }


    // Check the cell before and after the word

    if (
        occupied(board, row - dr, col - dc) ||

        occupied(
            board,
            row + dr * length,
            col + dc * length
        )
    ) {
        return -1;
    }


    let crosses = 0;


    for (let i = 0; i < length; i++) {

        const r = row + dr * i;

        const c = col + dc * i;

        const current = board[r][c];


        // If the current cell already contains an अक्षर

        if (current !== null) {

            if (current !== word.letters[i]) {
                return -1;
            }


            // Prevent overlapping words in the same direction

            if (owners[r][c].has(direction)) {
                return -1;
            }

            crosses++;

        } else {

            // Prevent unintended adjacent words

            if (
                occupied(board, r - dc, c - dr) ||

                occupied(board, r + dc, c + dr)
            ) {
                return -1;
            }
        }
    }


    // Prevent completely overlapping words

    if (crosses === length) {
        return -1;
    }


    // Every new word must connect with an existing word

    if (requireCross && crosses === 0) {
        return -1;
    }


    return crosses;
}


/* ========================================
   6. PLACE WORD INSIDE GRID
======================================== */

function placeWord(
    board,
    owners,
    placements,
    word,
    row,
    col,
    direction
) {

    const [dr, dc] = directions[direction];


    word.letters.forEach((letter, index) => {

        const r = row + dr * index;

        const c = col + dc * index;

        board[r][c] = letter;

        owners[r][c].add(direction);

    });


    placements.push({
        ...word,
        r: row,
        c: col,
        direction
    });
}


/* ========================================
   7. GENERATE CROSSWORD PUZZLE
======================================== */

function buildAttempt() {

    const board = emptyGrid(SIZE);


    const owners = Array.from(
        { length: SIZE },

        () => Array.from(
            { length: SIZE },
            () => new Set()
        )
    );


    const placements = [];


    // Select a random starting word

    const randomIndex = Math.floor(
        Math.random() * wordBank.length
    );

    const firstWord = wordBank[randomIndex];


    // Place first word in the middle

    const startCol = Math.floor(
        (SIZE - firstWord.letters.length) / 2
    );

    placeWord(
        board,
        owners,
        placements,
        firstWord,
        Math.floor(SIZE / 2),
        startCol,
        "across"
    );


    // Continue finding suitable words

    while (placements.length < TARGET) {

        let best = null;


        const usedWords = new Set(
            placements.map(word => word.answer)
        );


        for (const word of wordBank) {

            if (usedWords.has(word.answer)) {
                continue;
            }


            for (let y = 0; y < SIZE; y++) {

                for (let x = 0; x < SIZE; x++) {


                    if (board[y][x] === null) {
                        continue;
                    }


                    word.letters.forEach((letter, index) => {


                        // Find matching अक्षर

                        if (letter !== board[y][x]) {
                            return;
                        }


                        for (const direction of ["across", "down"]) {

                            const [dr, dc] =
                                directions[direction];


                            const row = y - dr * index;

                            const col = x - dc * index;


                            const crosses = canPlace(
                                board,
                                word,
                                row,
                                col,
                                direction,
                                owners
                            );


                            if (crosses < 0) {
                                continue;
                            }


                            // Prefer more intersections
                            // and positions closer to the centre

                            const score =

                                crosses * 5

                                - (
                                    Math.abs(row - SIZE / 2) +
                                    Math.abs(col - SIZE / 2)
                                ) * 0.12

                                + Math.random() * 1.5;


                            if (!best || score > best.score) {

                                best = {
                                    word,
                                    row,
                                    col,
                                    direction,
                                    score
                                };
                            }
                        }
                    });
                }
            }
        }


        // Stop when no suitable word remains

        if (!best) {
            break;
        }


        placeWord(
            board,
            owners,
            placements,
            best.word,
            best.row,
            best.col,
            best.direction
        );
    }


    return {
        board,
        placements
    };
}


/* ========================================
   8. REMOVE UNUSED OUTER ROWS AND COLUMNS
======================================== */

function cropPuzzle({ board, placements }) {

    const filledCells = placements.flatMap(placement => {

        const [dr, dc] = directions[placement.direction];


        return placement.letters.map((_, index) => [

            placement.r + dr * index,

            placement.c + dc * index

        ]);
    });


    const minRow = Math.min(
        ...filledCells.map(cell => cell[0])
    );


    const maxRow = Math.max(
        ...filledCells.map(cell => cell[0])
    );


    const minCol = Math.min(
        ...filledCells.map(cell => cell[1])
    );


    const maxCol = Math.max(
        ...filledCells.map(cell => cell[1])
    );


    const solution = board
        .slice(minRow, maxRow + 1)
        .map(row => row.slice(minCol, maxCol + 1));


    return {

        solution,

        placements: placements.map(placement => ({

            ...placement,

            r: placement.r - minRow,

            c: placement.c - minCol

        }))
    };
}


function generatePuzzle() {

    let bestPuzzle = null;


    // Try multiple layouts and keep the best one

    for (let attempt = 0; attempt < 12; attempt++) {

        const result = buildAttempt();


        if (
            !bestPuzzle ||

            result.placements.length >
            bestPuzzle.placements.length
        ) {

            bestPuzzle = result;
        }


        if (result.placements.length === TARGET) {
            break;
        }
    }


    return cropPuzzle(bestPuzzle);
}


/* ========================================
   9. AUTOMATIC NUMBERING AND CLUES
======================================== */

function numberPuzzle(solution, placements) {


    const labels = solution.map(row =>
        row.map(() => null)
    );


    const entries = [];


    let number = 1;


    for (let row = 0; row < solution.length; row++) {


        for (let col = 0; col < solution[0].length; col++) {


            // Skip black cells

            if (solution[row][col] === null) {
                continue;
            }


            const starts = [];


            // Across starting position

            if (

                !occupied(solution, row, col - 1) &&

                occupied(solution, row, col + 1)

            ) {

                starts.push("across");
            }


            // Down starting position

            if (

                !occupied(solution, row - 1, col) &&

                occupied(solution, row + 1, col)

            ) {

                starts.push("down");
            }


            if (!starts.length) {
                continue;
            }


            labels[row][col] = number;


            for (const direction of starts) {


                const placement = placements.find(p =>

                    p.r === row &&

                    p.c === col &&

                    p.direction === direction

                );


                if (!placement) {
                    throw new Error("Unintended word run");
                }


                const [dr, dc] = directions[direction];


                const cells = placement.letters.map(
                    (_, index) => [

                        row + dr * index,

                        col + dc * index

                    ]
                );


                entries.push({

                    ...placement,

                    number,

                    cells,

                    id: direction + "-" + number

                });
            }


            number++;
        }
    }


    return {
        labels,
        entries
    };
}


/* ========================================
   10. APPLICATION STATE AND DOM
======================================== */

const $ = id => document.getElementById(id);

const crossword = $("crossword");


let solution;

let grid;

let userAnswers;

let numbers;

let clues;

let activeClue;

let activeCell;

let cellElements;

let checked = false;


function key(row, col) {

    return row + "," + col;
}


/* ========================================
   11. CREATE NEW PUZZLE
======================================== */

function newPuzzle() {


    const result = generatePuzzle();


    solution = result.solution;


    const numberedPuzzle = numberPuzzle(
        solution,
        result.placements
    );


    numbers = numberedPuzzle.labels;

    clues = numberedPuzzle.entries;


    // Convert solution to black and white cells

    grid = solution.map(row =>

        row.map(letter =>
            letter === null ? 1 : 0
        )
    );


    // Store user's answers separately

    userAnswers = grid.map(row =>

        row.map(cell =>
            cell === 1 ? null : ""
        )
    );


    checked = false;


    activeClue = clues[0];

    activeCell = activeClue.cells[0];


    render();


    selectClue(activeClue, false);


    $("status").textContent = "";
}


/* ========================================
   12. RENDER THE CROSSWORD GRID
======================================== */

function render() {


    crossword.replaceChildren();


    crossword.style.setProperty(
        "--cols",
        grid[0].length
    );


    cellElements = new Map();


    grid.forEach((line, row) => {


        line.forEach((value, col) => {


            const cell = document.createElement("div");


            cell.className = "cell";


            cell.dataset.row = row;

            cell.dataset.col = col;


            // Black cell

            if (value === 1) {


                cell.classList.add("blocked");


            } else {


                // White cell

                const input = document.createElement("input");


                input.type = "text";

                input.className = "cell-input";

                input.lang = "mr";

                input.autocomplete = "off";

                input.spellcheck = false;


                input.setAttribute(

                    "aria-label",

                    "ओळ " + (row + 1) +
                    ", स्तंभ " + (col + 1)

                );


                // User input

                input.addEventListener("input", event => {


                    if (!event.isComposing) {

                        commitInput(row, col, input);
                    }
                });


                // Marathi keyboard composition

                input.addEventListener("compositionend", () => {

                    commitInput(row, col, input);

                });


                // Cell selection

                input.addEventListener("focus", () => {

                    chooseCell(row, col);

                });


                // Clicking a selected crossing changes direction

                input.addEventListener("pointerdown", () => {


                    if (

                        document.activeElement === input &&

                        activeCell[0] === row &&

                        activeCell[1] === col

                    ) {

                        toggleDirection();
                    }
                });


                // Keyboard navigation

                input.addEventListener("keydown", event => {

                    navigateKey(event, row, col);

                });


                // Paste a complete Marathi word

                input.addEventListener("paste", event => {


                    const text = event.clipboardData
                        .getData("text")
                        .trim();


                    const letters = getAksharas(text);


                    if (

                        letters.length < 2 ||

                        !letters.every(isMarathi)

                    ) {

                        return;
                    }


                    event.preventDefault();


                    const startIndex = activeClue.cells.findIndex(
                        ([r, c]) => r === row && c === col
                    );


                    if (startIndex < 0) {
                        return;
                    }


                    const targets = activeClue.cells.slice(

                        startIndex,

                        startIndex + letters.length

                    );


                    targets.forEach(([r, c], index) => {


                        userAnswers[r][c] = letters[index];


                        cellElements
                            .get(key(r, c))
                            .querySelector("input")
                            .value = letters[index];

                    });


                    clearCheck();

                    updateProgress();


                    if (targets.length) {

                        focusCell(
                            ...targets[targets.length - 1]
                        );
                    }
                });


                cell.appendChild(input);


                // Add clue number

                if (numbers[row][col] !== null) {


                    const number = document.createElement("span");


                    number.className = "number";


                    number.textContent = numbers[row][col]
                        .toLocaleString("mr-IN");


                    cell.appendChild(number);

                }


                cellElements.set(
                    key(row, col),
                    cell
                );
            }


            crossword.appendChild(cell);

        });
    });


    renderClues();

    updateProgress();
}


/* ========================================
   13. RENDER ACROSS AND DOWN CLUES
======================================== */

function renderClues() {


    for (const direction of ["across", "down"]) {


        const list = $(direction + "Clues");


        list.replaceChildren();


        clues

            .filter(clue => clue.direction === direction)

            .forEach(clue => {


                const li = document.createElement("li");


                const button = document.createElement("button");


                button.className = "clue-button";


                button.dataset.id = clue.id;


                const number = document.createElement("strong");


                number.textContent =
                    clue.number.toLocaleString("mr-IN");


                const text = document.createElement("span");


                text.textContent = clue.clue;


                const length = document.createElement("span");


                length.className = "length";


                length.textContent =

                    "(" +

                    clue.cells.length.toLocaleString("mr-IN") +

                    ")";


                button.append(number, text, length);


                button.addEventListener("click", () => {

                    selectClue(clue);

                });


                li.appendChild(button);


                list.appendChild(li);

            });
    }
}


/* ========================================
   14. WORD AND CELL SELECTION
======================================== */

function contains(clue, row, col) {


    return clue && clue.cells.some(

        cell =>
            cell[0] === row &&
            cell[1] === col

    );
}


function chooseCell(row, col) {


    if (!contains(activeClue, row, col)) {


        activeClue = clues.find(clue =>

            clue.direction === activeClue?.direction &&

            contains(clue, row, col)

        ) || clues.find(clue =>

            contains(clue, row, col)

        );
    }


    activeCell = [row, col];


    highlight();
}


function focusCell(row, col) {


    chooseCell(row, col);


    cellElements

        .get(key(row, col))

        ?.querySelector("input")

        .focus();
}


function selectClue(clue, focus = true) {


    activeClue = clue;


    activeCell = clue.cells.find(([row, col]) =>

        !userAnswers[row][col]

    ) || clue.cells[0];


    highlight();


    if (focus) {

        focusCell(...activeCell);
    }
}


/* ========================================
   15. HIGHLIGHT SELECTED WORD
======================================== */

function highlight() {


    cellElements.forEach((cell, position) => {


        const [row, col] = position
            .split(",")
            .map(Number);


        cell.classList.toggle(

            "highlight",

            contains(activeClue, row, col)

        );


        cell.classList.toggle(

            "selected",

            activeCell[0] === row &&

            activeCell[1] === col

        );
    });


    document

        .querySelectorAll(".clue-button")

        .forEach(button => {


            const selected =
                button.dataset.id === activeClue.id;


            button.classList.toggle(
                "active",
                selected
            );


            button.setAttribute(
                "aria-pressed",
                selected
            );

        });


    const directionName =

        activeClue.direction === "across"

            ? "आडवे"

            : "उभे";


    $("activeClue").textContent =

        directionName + " " +

        activeClue.number.toLocaleString("mr-IN") +

        " — " +

        activeClue.clue;


    $("direction").textContent =

        "दिशा: " + directionName;


    const index = activeClue.cells.findIndex(
        ([row, col]) =>

            row === activeCell[0] &&

            col === activeCell[1]
    );


    $("prevCell").disabled = index === 0;


    $("nextCell").disabled =

        index === activeClue.cells.length - 1;


    const crossing = clues.some(clue =>

        clue.id !== activeClue.id &&

        contains(clue, ...activeCell)

    );


    $("direction").disabled = !crossing;
}


/* ========================================
   16. CHANGE WORD DIRECTION
======================================== */

function toggleDirection() {


    const otherClue = clues.find(clue =>

        clue.id !== activeClue.id &&

        contains(clue, ...activeCell)

    );


    if (otherClue) {

        activeClue = otherClue;

        highlight();
    }
}


/* ========================================
   17. NAVIGATE BETWEEN CELLS
======================================== */

function moveInWord(step) {


    const index = activeClue.cells.findIndex(
        ([row, col]) =>

            row === activeCell[0] &&

            col === activeCell[1]
    );


    const target = activeClue.cells[index + step];


    if (target) {

        focusCell(...target);
    }
}


function navigateKey(event, row, col) {


    // Don't interrupt Marathi keyboard composition

    if (event.isComposing || event.keyCode === 229) {
        return;
    }


    // Enter moves forward

    if (event.key === "Enter") {


        event.preventDefault();


        moveInWord(
            event.shiftKey ? -1 : 1
        );


    } else if (

        event.key === "Backspace" &&

        !event.target.value

    ) {


        event.preventDefault();


        moveInWord(-1);


    } else if (

        [
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown"
        ].includes(event.key)

    ) {


        event.preventDefault();


        const movements = {

            ArrowLeft: [0, -1],

            ArrowRight: [0, 1],

            ArrowUp: [-1, 0],

            ArrowDown: [1, 0]

        };


        const [dr, dc] = movements[event.key];


        const nextRow = row + dr;

        const nextCol = col + dc;


        if (cellElements.has(key(nextRow, nextCol))) {


            const direction =
                dr ? "down" : "across";


            const targetClue = clues.find(clue =>

                clue.direction === direction &&

                contains(clue, nextRow, nextCol)

            );


            if (targetClue) {

                activeClue = targetClue;
            }


            focusCell(nextRow, nextCol);
        }
    }
}


/* ========================================
   18. MARATHI INPUT VALIDATION
======================================== */

function isMarathi(letter) {


    return (

        /^[\p{Script=Devanagari}\u200c\u200d]+$/u.test(letter)

        &&

        /\p{Letter}/u.test(letter)
    );
}


function commitInput(row, col, input) {


    const letters = getAksharas(input.value);


    const value = letters.find(isMarathi) || "";


    input.value = value;


    userAnswers[row][col] = value;


    clearCheck();


    updateProgress();
}


/* ========================================
   19. UPDATE PROGRESS
======================================== */

function updateProgress() {


    const total = solution.flat().filter(
        value => value !== null
    ).length;


    const filled = userAnswers.flat().filter(Boolean).length;


    $("progress").textContent =

        filled.toLocaleString("mr-IN") +

        " / " +

        total.toLocaleString("mr-IN") +

        " अक्षरे भरली";


    $("progressBar").max = total;


    $("progressBar").value = filled;
}


/* ========================================
   20. VALIDATE ANSWERS
======================================== */

function checkAnswers() {


    let correct = 0;

    let wrong = 0;

    let empty = 0;


    cellElements.forEach((cell, position) => {


        const [row, col] = position

            .split(",")

            .map(Number);


        const answer = userAnswers[row][col];


        const isCorrect =

            answer === solution[row][col];


        cell.classList.toggle(

            "correct",

            isCorrect

        );


        cell.classList.toggle(

            "incorrect",

            !!answer && !isCorrect

        );


        if (isCorrect) {

            correct++;

        } else if (answer) {

            wrong++;

        } else {

            empty++;
        }

    });


    // Check whether each complete word is correct

    clues.forEach(clue => {


        const solved = clue.cells.every(
            ([row, col]) =>

                userAnswers[row][col] === solution[row][col]
        );


        document

            .querySelector('[data-id="' + clue.id + '"]')

            .classList.toggle("solved", solved);

    });


    checked = true;


    if (wrong === 0 && empty === 0) {


        $("status").textContent =

            "अभिनंदन! संपूर्ण शब्दकोडे बरोबर सोडवले.";


    } else {


        $("status").textContent =

            "बरोबर: " + correct +

            " · चुकीची: " + wrong +

            " · रिकामी: " + empty;
    }
}


/* ========================================
   21. REMOVE VALIDATION COLORS
======================================== */

function clearCheck() {


    if (!checked) {
        return;
    }


    checked = false;


    cellElements.forEach(cell => {


        cell.classList.remove(

            "correct",

            "incorrect"

        );

    });


    document

        .querySelectorAll(".clue-button")

        .forEach(button =>

            button.classList.remove("solved")

        );


    $("status").textContent = "";
}


/* ========================================
   22. RESET CURRENT PUZZLE
======================================== */

function resetPuzzle() {


    userAnswers = grid.map(row =>

        row.map(value =>

            value === 1 ? null : ""

        )
    );


    cellElements.forEach(cell => {

        cell.querySelector("input").value = "";

    });


    clearCheck();


    updateProgress();


    selectClue(clues[0], false);


    $("status").textContent =

        "कोडे पुन्हा सुरू केले.";
}


/* ========================================
   23. BUTTON EVENT LISTENERS
======================================== */

$("newPuzzle").addEventListener(

    "click",

    newPuzzle
);


$("checkAnswers").addEventListener(

    "click",

    checkAnswers
);


$("resetPuzzle").addEventListener(

    "click",

    resetPuzzle
);


$("prevCell").addEventListener("click", () => {

    moveInWord(-1);

});


$("nextCell").addEventListener("click", () => {

    moveInWord(1);

});


$("direction").addEventListener("click", () => {

    toggleDirection();

    focusCell(...activeCell);

});


/* ========================================
   24. INITIALIZE APPLICATION
======================================== */

newPuzzle();
