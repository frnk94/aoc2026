import run from "aocrunner"

const parseInput = (rawInput: string) => rawInput.trim().split("\n").map(Number);

const findTop = (occurences: Map<number, number>, inverse?: boolean) => {
  const top = []
  for (const entry of occurences) {
    top.push(entry);
    top.sort((a, b) => (inverse ? b[1] - a[1] : a[1] - b[1]));
    if (top.length > 3) top.pop();
  }

  return top;
}

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput)
  const occurences = new Map<number, number>();

  for (const n of input) {
    occurences.set(n, (occurences.get(n) ?? 0) + 1)
  }

  return findTop(occurences).reduce((acc, [curr]) => acc *= curr, 1);
}

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput)
  const occurences = new Map<number, number>();

  for (const n of input) {
    occurences.set(n, (occurences.get(n) ?? 0) + 1)
  }

  return findTop(occurences, true).reduce((acc, [curr]) => acc *= curr, 1);
}

run({
  part1: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
})
