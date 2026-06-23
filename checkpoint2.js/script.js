// ===============================
// 1. FONCTIONS DE CHAÎNES DE CARACTÈRES
// ===============================

// Inverser une chaîne
function inverserChaine(chaine) {
    return chaine.split("").reverse().join("");
}

console.log(inverserChaine("Bonjour")); // ruojnoB


// Compter les caractères
function compterCaracteres(chaine) {
    return chaine.length;
}

console.log(compterCaracteres("JavaScript")); // 10


// Mettre en majuscule la première lettre de chaque mot
function majusculeMots(phrase) {
    return phrase
        .split(" ")
        .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
        .join(" ");
}

console.log(majusculeMots("bonjour tout le monde"));
// Bonjour Tout Le Monde


// ===============================
// 2. FONCTIONS DE TABLEAUX
// ===============================

// Trouver le maximum
function trouverMaximum(tableau) {
    return Math.max(...tableau);
}

console.log(trouverMaximum([5, 2, 9, 1, 7])); // 9


// Trouver le minimum
function trouverMinimum(tableau) {
    return Math.min(...tableau);
}

console.log(trouverMinimum([5, 2, 9, 1, 7])); // 1


// Somme d'un tableau
function sommeTableau(tableau) {
    return tableau.reduce((somme, nombre) => somme + nombre, 0);
}

console.log(sommeTableau([1, 2, 3, 4, 5])); // 15


// Filtrer les nombres pairs
function filtrerPairs(tableau) {
    return tableau.filter(nombre => nombre % 2 === 0);
}

console.log(filtrerPairs([1, 2, 3, 4, 5, 6]));
// [2, 4, 6]


// ===============================
// 3. FONCTIONS MATHÉMATIQUES
// ===============================

// Factorielle
function factorielle(n) {
    let resultat = 1;

    for (let i = 1; i <= n; i++) {
        resultat *= i;
    }

    return resultat;
}

console.log(factorielle(5)); // 120


// Vérifier si un nombre est premier
function estPremier(nombre) {
    if (nombre < 2) {
        return false;
    }

    for (let i = 2; i < nombre; i++) {
        if (nombre % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(estPremier(7)); // true
console.log(estPremier(10)); // false


// Suite de Fibonacci
function fibonacci(n) {
    let suite = [];

    if (n >= 1) suite.push(0);
    if (n >= 2) suite.push(1);

    for (let i = 2; i < n; i++) {
        suite.push(suite[i - 1] + suite[i - 2]);
    }

    return suite;
}

console.log(fibonacci(10));
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]