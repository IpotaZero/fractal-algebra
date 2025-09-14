function* generatePermutation(k: number): Generator<string> {
    if (k === 1) {
        yield "0"
        return
    }

    for (let i = 0; i < k; i++) {
        for (const sn of generatePermutation(k - 1)) {
            yield sn.slice(0, i) + (k - 1) + sn.slice(i)
        }
    }
}

function multiply(a: Sk, b: Sk) {
    const k = a.length

    return Array(k)
        .keys()
        .map((n) => a.charAt(+b.charAt(n)))
        .toArray()
        .join("")
}

function action(s: Sk, y: Nk) {
    const k = s.length

    return Array(k)
        .keys()
        .map((n) => y[s.indexOf(n + "")])
        .toArray()
        .join("")
}

function inverse(s: Sk) {
    const k = s.length

    return Array(k)
        .keys()
        .map((n) => s[n])
        .toArray()
        .join("")
}

export default { generatePermutation, multiply, action, inverse }
