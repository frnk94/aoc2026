import run from "aocrunner"

const parseInput = (rawInput: string) => rawInput.trim().split("");
const pattern = "roygbv".split("");

const part1 = (rawInput: string) => {
  let position = 0;
  let distance = 0;

  for (const wp of rawInput.trim()) {
    const next = pattern.indexOf(wp);
    distance += (next - position + 5) % 6 + 1;
    position = next;
  }

  return distance;
};

const part2 = (rawInput: string) => {
  return rawInput.trim().length * 6 - 5;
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
