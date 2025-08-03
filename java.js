function inverserChaine(chaine) {
    return chaine.split('').reverse().join('');
}
function compterCaracteres(chaine) {
    return chaine.length;
}
function majusculePremiereLettre(phrase) {
    return phrase.split(' ').map(mot => 
        mot.charAt(0).toUpperCase() + mot.slice(1)
    ).join(' ');
}
function trouverMax(tableau) {
    return Math.max(...tableau);
}

function trouverMin(tableau) {
    return Math.min(...tableau);
}
function sommeTableau(tableau) {
    return tableau.reduce((acc, val) => acc + val, 0);
}
function filtrerTableau(tableau, condition) {
    return tableau.filter(condition);
}
function factorielle(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorielle(n - 1);
}
function estPremier(n) {
    if (n <= 1) return false;
    if (n === 2) return true;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
