const FAIL_MESSAGES = [
    "Mmm ok",
    "You tried",
    "Next time",
    "Hmm",
    ":/",
];

const NAME_THRESHOLD = 3;
var albumName = null;
var albums = null;
var failed = false;
var streak = 0;
var lives = 3;

const textInput = document.getElementById("input");
const cover = document.getElementById("cover");
const endMessage = document.getElementById("end-msg");
const inputSubmitDiv = document.getElementById("input-submit-div");
const submitButton = document.getElementById("submit");
// const streakCounter = document.getElementById("streak-counter");

submitButton.onclick = function (_) {
    if (lives == 0) {
        reset();
    } else {
        submit();
    }
}

textInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        submit();
    }
});

/**
 * Enables the text input and changes the button's text.
 * Also triggers fetching the album covers and starting the game.
 */
function start() {
    submitButton.children[0].innerHTML = "SUBMIT";
    textInput.disabled = false;
    reset();

    submitButton.onclick = function (_) {
        if (lives == 0) {
            reset();
            // TODO: or done
        } else {
            submit();
        }
    }
}

/**
 * Game entrypoint. Sets every parameter to their starting values.
 */
function reset() {
    albumName = null;
    albums = null;
    failed = false;
    streak = 0;
    lives = 3;

    endMessage.style.opacity = 0;
    textInput.style.opacity = 1;
    submitButton.children[0].innerHTML = "SUBMIT";
    endMessage.children[0].innerHTML = "";

    fetch(location.origin + "/covers/covers.json")
        .then(re => re.json())
        .then(json => {
            shuffle(json);
            albums = json;
            nextAlbum();
        });
}

/**
 * Submits the user's input. If correct, advances to the next round, otherwise
 * informs the user is wrong.
 */
function submit() {
    if (failed) {
        return;
    }

    const input = textInput.value.trim();
    if (input.length === 0) {
        return;
    }

    textInput.value = "";

    const comp = checkSimilarity(input, albumName);
    if (comp < NAME_THRESHOLD) {
        ++streak;
        nextAlbum();
    } else {
        failed = (--lives) == 0;
        displayError();
    }
}

/**
 * Displays the error animation.
 */
function displayError() {
    const WIGGLE = [
        { translate: "1rem 0" },
        { translate: "-1rem 0" },
        { translate: "0 0" },
    ];
    const WIGGLE_TIMING = {
        duration: 200,
        iterations: 1,
    };

    inputSubmitDiv.animate(WIGGLE, WIGGLE_TIMING);

    if (failed) {
        displayEnd(false);
    }
}

/**
 * Shows the "Nice" message at the end.
 *
 * @param {boolean} win
 */
function displayEnd(win) {
    if (win) {
        endMessage.children[1].innerHTML = "NICE!";
    } else {
        endMessage.children[1].innerHTML = FAIL_MESSAGES[Math.floor(Math.random() * FAIL_MESSAGES.length)];
    }

    cover.style.opacity = 0;
    endMessage.style.opacity = 1;
    endMessage.children[0].innerHTML = "STREAK: " + streak;
    textInput.style.opacity = 0;
    submitButton.children[0].innerHTML = "PLAY AGAIN";

    // TODO: add streak counter
    // TODO: add live counter
}

/**
 * Checks how similar strings `a` and `b` are.
 *
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
function checkSimilarity(a, b) {
    const A = a.toUpperCase().replaceAll(" ", "");
    const B = b.toUpperCase().replaceAll(" ", "");

    /**
     * Levenshtein distance optimized
     * https://www.digitalocean.com/community/tutorials/levenshtein-distance-python
     *
     * Initial values for i and j must be the lengths of the strings A and B, respectively
     * @param {number} i
     * @param {number} j
     * @param {number} k
     * @return {number}
     */
    function D(i, j, k) {
        if (k >= NAME_THRESHOLD) { return NAME_THRESHOLD; }
        if (j === 0) { return i; }
        if (i === 0) { return j; }
        if (A[i] === B[j]) { return D(i - 1, j - 1, k); }
        return 1 + Math.min(
            D(i - 1, j, k + 1),
            D(i, j - 1, k + 1),
            D(i - 1, j - 1, k + 1),
        );
    }

    return D(A.length - 1, B.length - 1, 0);
}

/**
 * Switches to the next album.
 */
function nextAlbum() {
    const albumData = albums.pop();
    if (!albumData) {
        displayEnd(true);
        return;
    }

    // streakCounter.innerHTML = streak;

    const FADEOUTIN = [
        { opacity: cover.style.opacity },
        { opacity: 0 },
        { opacity: 1 },
    ];
    const TIMING = {
        duration: 300,
        iterations: 1,
    };

    cover.animate(FADEOUTIN, TIMING);
    cover.style.opacity = 1;

    setTimeout(() => {
        cover.src = location.origin + "/covers/pixelated/" + albumData.filename;
        albumName = albumData.name;
    }, TIMING.duration / 2);
}

/**
 * Shuffles the passed array.
 * https://stackoverflow.com/questions/2450954/how-to-randomize-shuffle-a-javascript-array
 *
 * @param {Array} array
 */
function shuffle(array) {
    let currentIndex = array.length;

    while (currentIndex != 0) {
        let randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
}
