document.getElementById('encryptBtn').addEventListener('click', () => processCipher('encrypt'));
document.getElementById('decryptBtn').addEventListener('click', () => processCipher('decrypt'));
document.getElementById('clearBtn').addEventListener('click', clearFields);

function generatePlaintext() {
    const name = document.getElementById('fullName').value.trim().toUpperCase();
    const year = document.getElementById('year').value.trim();
    const course = document.getElementById('course').value.trim().toUpperCase();

    return `${name} | ${year} | ${course}`;
}

function shiftText(text, shift) {
    let result = '';

    for (let index = 0; index < text.length; index++) {
        const char = text[index];

        if (char >= 'A' && char <= 'Z') {
            const code = ((char.charCodeAt(0) - 65 + shift) % 26) + 65;
            result += String.fromCharCode(code);
        } else {
            result += char;
        }
    }

    return result;
}

function setOutput(text, targetId) {
    document.getElementById(targetId).value = text;
}

function processCipher(mode) {
    const plaintext = generatePlaintext();
    const rawShift = parseInt(document.getElementById('shift').value, 10);
    const shift = Number.isInteger(rawShift) ? rawShift : 0;

    setOutput(plaintext, 'plaintextDisplay');

    if (shift < 1 || shift > 25) {
        setOutput('Enter a key from 1 to 25.', 'ciphertextDisplay');
        setOutput('-', 'decryptedDisplay');
        return;
    }

    const normalizedShift = shift % 26;
    const ciphertext = shiftText(plaintext, normalizedShift);
    const decrypted = shiftText(ciphertext, (26 - normalizedShift) % 26);

    if (mode === 'decrypt') {
        setOutput(decrypted, 'ciphertextDisplay');
    } else {
        setOutput(ciphertext, 'ciphertextDisplay');
    }

    setOutput(decrypted, 'decryptedDisplay');
}

function clearFields() {
    document.getElementById('fullName').value = '';
    document.getElementById('year').value = '';
    document.getElementById('course').value = '';
    document.getElementById('shift').value = '';
    setOutput('-', 'plaintextDisplay');
    setOutput('-', 'ciphertextDisplay');
    setOutput('-', 'decryptedDisplay');
}

processCipher('encrypt');
