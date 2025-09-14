function add(x: Nk, y: Nk) {
    const z: number[] = Array()
    const k = x.length

    if (k !== y.length) throw new Error("")

    for (let i = 0; i < k; i++) {
        z[i] = +x[i] + +y[i]
    }

    return z.join("")
}

function sub(x: Nk, y: Nk) {
    const z: number[] = Array()
    const k = x.length

    if (k !== y.length) throw new Error("")

    for (let i = 0; i < k; i++) {
        z[i] = +x[i] - +y[i]
    }

    return z.join("")
}

function createUnit(k: number, i: number) {
    const x: number[] = Array(k).fill(0)
    x[i] = 1

    return x.join("")
}

function* generateUnit(k: number) {
    for (let i = 0; i < k; i++) {
        yield createUnit(k, i)
    }
}

export default { add, sub, createUnit, generateUnit }
