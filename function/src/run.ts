import Vect from "./Vect.js"
import Perm from "./Perm.js"

const k = 4

console.log(generateF(k).filter(testForUnit).toArray())
// console.log(inverse("0231"))

function testForUnit(f: F) {
    for (const x of Vect.generateUnit(k)) {
        for (const y of Vect.generateUnit(k)) {
            const fx = getValue(f, x)

            const fxy = Perm.action(fx, y)

            const z = Vect.add(x, fxy)

            const left = getValue(f, z)
            const right = Perm.multiply(fx, getValue(f, y))

            if (left !== right) {
                return false
            }
        }
    }

    return true
}

function* generateF(k: number) {
    const Sn = Perm.generatePermutation(k).toArray()

    for (const subset of repeatedPermutations(Sn, k)) {
        const f = new Map<Nk, Sk>()
        const units = Array.from(Vect.generateUnit(k))

        for (let i = 0; i < k; i++) {
            f.set(units[i], subset[i])
        }

        yield f
    }
}

// 重複順列: n^k 通り
function* repeatedPermutations<T>(arr: T[], k: number): Generator<T[]> {
    const n = arr.length
    const result: T[] = []

    function* backtrack(depth: number): Generator<T[]> {
        if (depth === k) {
            yield [...result]
            return
        }
        for (let i = 0; i < n; i++) {
            result[depth] = arr[i]
            yield* backtrack(depth + 1)
        }
    }

    yield* backtrack(0)
}

function getValue(f: F, nk: Nk): Sk {
    const k = nk.length

    const v = f.get(nk)
    if (v) return v

    const i = [...nk].findIndex((c) => c !== "0")

    const e = Vect.createUnit(k, i)
    const fe = f.get(e)!
    const y = Vect.sub(nk, e)

    const value = Perm.multiply(fe, getValue(f, Perm.action(Perm.inverse(fe), y)))
    f.set(nk, value)

    return value
}
