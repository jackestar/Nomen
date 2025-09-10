let config = {
    component: "R",
    type: "THT",
};

let getSvg = (bandNumber = 4) => {
    let position = [];
    switch (bandNumber) {
        case 3:
            position = [5.5, 7.1, 8.7];
            break;
        case 4:
            position = [4.7, 6.3, 7.9, 9.5];
            break;
        case 5:
            position = [3.9, 5.5, 7.1, 8.7, 10.3];
            break;
        default:
            position = [4.7, 6.3, 7.9, 9.5];
            break;
    }
    let svg_raw = `<svg
   width="15mm"
   height="3.2mm"
   viewBox="0 0 15 3.2"
   version="1.1">
  <rect
     style="fill:#d9b578;fill-opacity:1;stroke:none;stroke-width:0.4;paint-order:markers stroke fill"
     id="base"
     width="9"
     height="3.2"
     x="3"
     y="0"
     rx="0.5" />
  <rect
     style="fill:#868584;fill-opacity:1;stroke:none;stroke-width:0.4;paint-order:markers stroke fill"
     id="cond-r"
     width="3"
     height="0.5"
     x="12"
     y="1.35" />
  <rect
     style="fill:#868584;fill-opacity:1;stroke:none;stroke-width:0.4;paint-order:markers stroke fill"
     id="cond-l"
     width="3"
     height="0.5"
     x="0"
     y="1.35" />
${position
    .map(
        (a, i) =>
            `<rect
     style="fill:#ff0000;fill-opacity:1;stroke:none;stroke-width:0.357771;paint-order:markers stroke fill"
     id="band${i + 1}"
     width="0.8"
     height="3.2"
     x="${a}"
     y="0" />`
    )
    .join("")}
</svg>`;
    return svg_raw;
};

let values = {
    R: {
        value: 1,
        tolerance: 1,
        bands: 5,
    },
    L: 1e-3,
    C: 1e-6,
    lang: "eng",
};

let colors = {
    black: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "black";
                case "esp":
                    return "black";
                default:
                    return "black";
            }
        },
        color: "#3c3c3c",
        value: 0,
        multiplier: 1,
        tolerance: 0,
        letter: "",
    },
    brown: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "brown";
                case "esp":
                    return "marron";
                default:
                    return "brown";
            }
        },
        color: "#875A41",
        value: 1,
        multiplier: 1e1,
        tolerance: 1,
        letter: "F",
    },
    red: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "red";
                case "esp":
                    return "rojo";
                default:
                    return "red";
            }
        },
        color: "#ab413d",
        value: 2,
        multiplier: 1e2,
        tolerance: 2,
        letter: "G",
    },
    orange: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "orange";
                case "esp":
                    return "naranja";
                default:
                    return "orange";
            }
        },
        color: "#f67f43",
        value: 3,
        multiplier: 1e3,
        tolerance: 0.05,
        letter: "W",
    },
    yellow: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "yellow";
                case "esp":
                    return "amarillo";
                default:
                    return "yellow";
            }
        },
        color: "#f8b900",
        value: 4,
        multiplier: 1e4,
        tolerance: 0.02,
        letter: "P",
    },
    green: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "green";
                case "esp":
                    return "verde";
                default:
                    return "green";
            }
        },
        color: "#699e4b",
        value: 5,
        multiplier: 1e5,
        tolerance: 0.5,
        letter: "D",
    },
    blue: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "blue";
                case "esp":
                    return "azul";
                default:
                    return "blue";
            }
        },
        color: "#0083b4",
        value: 6,
        multiplier: 1e6,
        tolerance: 0.25,
        letter: "C",
    },
    violet: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "violet";
                case "esp":
                    return "morado";
                default:
                    return "violet";
            }
        },
        color: "#8072a1",
        value: 7,
        multiplier: 1e7,
        tolerance: 0.1,
        letter: "B",
    },
    gray: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "gray";
                case "esp":
                    return "gris";
                default:
                    return "gray";
            }
        },
        color: "#828e94",
        value: 8,
        multiplier: 1e8,
        tolerance: 0.01,
        letter: "L",
    },
    white: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "white";
                case "esp":
                    return "blanco";
                default:
                    return "white";
            }
        },
        color: "#e5dccb",
        value: 9,
        multiplier: 1e9,
        tolerance: 0,
        letter: "",
    },
    gold: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "gold";
                case "esp":
                    return "dorado";
                default:
                    return "gold";
            }
        },
        color: "#ffc400",
        value: -1,
        multiplier: 1e-1,
        tolerance: 5,
        letter: "J",
    },
    silver: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "silver";
                case "esp":
                    return "silver";
                default:
                    return "silver";
            }
        },
        color: "#bbb",
        value: -1,
        multiplier: 1e-2,
        tolerance: 10,
        letter: "K",
    },
    pink: {
        name: (lang) => {
            switch ((lang = "eng")) {
                case "eng":
                    return "pink";
                case "esp":
                    return "rosado";
                default:
                    return "pink";
            }
        },
        color: "#DAA5AC",
        value: -1,
        multiplier: 1e-3,
        tolerance: 0,
        letter: "X",
    },
};

const colorsAmount = Object.keys(colors);

document.addEventListener("DOMContentLoaded", (e) => {
    document
        .querySelector("aside .selector-R")
        .addEventListener("click", (e) => update((component = "R")));
    document
        .querySelector("aside .selector-L")
        .addEventListener("click", (e) => update((component = "L")));
    document
        .querySelector("aside .selector-C")
        .addEventListener("click", (e) => update((component = "C")));

    document
        .querySelector("aside .selector-THT")
        .addEventListener("click", (e) => update((type = "THT")));
    document
        .querySelector("aside .selector-SMD")
        .addEventListener("click", (e) => update((type = "SMD")));

    redraw();
});

let update = (component = "R", type = "THT") => {
    config.component = component;
    config.type = type;

    redraw();
};

let valueSimplified = (value) => {
    let baseString = "";
    if (value < 1e-6) {
        baseString = "p";
        value *= 1e9;
    } else if (value < 1e-3) {
        baseString = "μ";
        value *= 1e6;
    } else if (value < 1) {
        baseString = "m";
        value *= 1e3;
    } else if (value >= 1e9) {
        baseString = "G";
        value /= 1e9;
    } else if (value >= 1e6) {
        baseString = "M";
        value /= 1e6;
    } else if (value >= 1e3) {
        baseString = "K";
        value /= 1e3;
    }
    return Math.floor(value) + baseString;
};

let getValue = (value) => {
    const regex =
        /^\+?(?:(?:(?:\d+(?:[.,]\d*)?|[.,]\d+)[kKGmMunpμRr]?)|(?:\d+[kKGmMunpμRr]\d+))(?:[eE][+\-]?\d+)?(?:\s*(?:Ω|ohms?))?$/i;
    if (!regex.test(value)) return NaN;

    if (typeof value !== "string" || value.trim() === "") {
        return NaN;
    }

    const multipliers = {
        G: 1e9,
        M: 1e6,
        k: 1e3,
        K: 1e3,
        m: 1e-3,
        u: 1e-6,
        μ: 1e-6,
        n: 1e-9,
        p: 1e-12,
        // R/r are treated as decimal points (1)
        R: 1,
        r: 1,
    };

    // Normalize the string
    let cleanStr = value.trim().replace(/\s*(?:Ω|ohms?)$/i, "");

    // Standardize decimal separator
    cleanStr = cleanStr.replace(",", ".");

    let multiplier = 1;
    let numericPart = cleanStr;

    // Find the suffix and its position
    let suffix = null;
    let suffixIndex = -1;

    for (let i = 0; i < cleanStr.length; i++) {
        const char = cleanStr[i];
        if (multipliers.hasOwnProperty(char)) {
            // Ensure it's not part of an exponent (like 'e')
            const prevChar = i > 0 ? cleanStr[i - 1].toLowerCase() : "";
            if (prevChar !== "e") {
                suffix = char;
                suffixIndex = i;
                break; // Found the single allowed suffix
            }
        }
    }

    // Apply parsing logic based on suffix
    if (suffix) {
        // Get the multiplier for the found suffix
        multiplier = multipliers[suffix];

        // Check if the suffix is used as a decimal point (e.g., "4k7", "2R3")
        const isDecimalReplacement =
            suffixIndex > 0 &&
            suffixIndex < cleanStr.length - 1 &&
            !cleanStr.includes(".");

        if (isDecimalReplacement || suffix.toLowerCase() === "r") {
            // Replace suffix with a decimal point: "4k7" -> "4.7"
            numericPart =
                cleanStr.substring(0, suffixIndex) +
                "." +
                cleanStr.substring(suffixIndex + 1);
        } else {
            // Suffix is a multiplier at the end, so just remove it: ".1k" -> ".1"
            numericPart = cleanStr.substring(0, suffixIndex);
        }
    }

    // 4. Final conversion
    // parseFloat handles standard numbers, leading decimals, and exponents (e.g., "1e-3")
    const baseValue = parseFloat(numericPart);

    if (isNaN(baseValue)) {
        return NaN;
    }

    return baseValue * multiplier;
};

let redraw = () => {
    // Color Code

    const colorArray = Object.entries(colors);

    // Get Values
    // Numbers
    let band = [];
    let chain = values.R.value.toExponential(2).replace(".", "");
    band.push(colorArray[chain[0] / 1]);
    band.push(colorArray[chain[1] / 1]);
    if (values.R.bands > 4) {
        band.push(colorArray[chain[2] / 1]);
    }
    // Multiplier
    const multiplier = chain.split("e")[1] / 1;
    band.push(
        colorArray[
            chain[0] === "0"
                ? 0
                : multiplier - 1 > 0
                ? multiplier - 2
                : -multiplier + 11
        ]
    );

    // Tolerance
    for (let colorIndx = 0; colorIndx < colorArray.length; colorIndx++) {
        const color = colorArray[colorIndx];
        if (color[1].tolerance == values.R.tolerance) {
            band.push(color);
            break;
        }
    }

    let instance = document.querySelector(".contain .resistance .code");
    instance.innerHTML = "";

    let placeholder = document.createElement("input");
    placeholder.type = "text";
    placeholder.value = valueSimplified(values.R.value);
    let updateValue = e => {
        values.R.value = getValue(placeholder.value);
        redraw();
    }
    placeholder.oninput = updateValue;
    placeholder.onchange = updateValue;
    instance.appendChild(placeholder);

    // SVG
    instance.insertAdjacentHTML("beforeend", getSvg(values.R.bands));
    let svg = document.querySelector(".contain .resistance .code svg");
    console.log(band);
    band.forEach((a, i) => {
        svg.querySelector(`rect#band${i + 1}`).style.fill = a[1].color;
    });

    svg.querySelector("rect#base").style.fill =
        values.R.tolerance == 1 ? "#7BC6B8" : "#d9b578";

    // Table
    let table = document.createElement("table");
    for (const [k, value] of colorArray) {
        let tr = document.createElement("tr");
        tr.style.background = value.color;
        let td_name = document.createElement("td");
        let p_name = document.createElement("p");
        p_name.innerText = value.name(config.lang);

        td_name.appendChild(p_name);
        tr.appendChild(td_name);

        let td_value = document.createElement("td");
        td_value.classList.add("tdValue");
        let p_value = document.createElement("p");
        if (value.value >= 0) p_value.innerText = value.value;

        td_value.appendChild(p_value);
        td_value.addEventListener("click", (e) => {
            split_chain = chain.split("");
            split_chain[0] = value.value;
            values.R.value = split_chain.join("") / 100;
            redraw();
        });
        tr.appendChild(td_value);
        td_value2 = td_value.cloneNode(true);
        td_value2.addEventListener("click", (e) => {
            split_chain = chain.split("");
            split_chain[1] = value.value;
            values.R.value = split_chain.join("") / 100;
            redraw();
        });
        tr.appendChild(td_value2);
        if (values.R.bands > 4) {
            td_value3 = td_value.cloneNode(true);
            td_value3.addEventListener("click", (e) => {
                split_chain = chain.split("");
                split_chain[2] = value.value;
                values.R.value = split_chain.join("") / 100;
                redraw();
            });
            tr.appendChild(td_value3);
        }

        let td_multiplier = document.createElement("td");
        let p_multiplier = document.createElement("p");
        p_multiplier.innerText = value.multiplier;
        p_multiplier.addEventListener("click", (e) => {
            split_chain = chain.split("e");
            const exponent = value.multiplier.toExponential().split("e")[1];
            split_chain[1] = "e" + exponent;
            values.R.value = split_chain.join("") / 1;
            redraw();
        });

        td_multiplier.appendChild(p_multiplier);
        tr.appendChild(td_multiplier);

        if (values.R.bands > 3) {
            let td_tolerance = document.createElement("td");
            let p_tolerance = document.createElement("p");
            p_tolerance.innerText =
                value.tolerance > 0 ? `±${value.tolerance}%` : "";

            td_tolerance.appendChild(p_tolerance);
            td_tolerance.addEventListener("click", (e) => {
                values.R.tolerance = value.tolerance;
                redraw();
            });
            tr.appendChild(td_tolerance);
        }
        table.appendChild(tr);
    }
    instance.appendChild(table);
};
