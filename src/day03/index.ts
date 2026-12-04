import run from "aocrunner"

const parseInput = (rawInput: string) => rawInput.trim().split("\n").map((l) => {
  const row = l.split("");
  return row
});

const hasTree = (forest:string[][], row: number, col: number): boolean => {
  return forest[row]?.[col] === "#";
}

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  let squares = 0;

  const treesByRow = input.map(row => {
    const trees: number[] = [];

    for (let j = 0; j < row.length; j++) {
      if (row[j] === "#") trees.push(j);
    }

    return trees;
  });

  for (let i = 0; i < input.length - 1; i++) {
    const trees = treesByRow[i];

    for (let j = 0; j < trees.length; j++) {
      for (let k = j + 1; k < trees.length; k++) {
        const left = trees[j];
        const right = trees[k];
        const bottom = i + right - left;
        if (bottom >= input.length) break;

        if (
          hasTree(input, bottom, left) &&
          hasTree(input, bottom, right)
        ) {
          squares++;
        }
      }
    }
  }

  return squares;
};

interface ICoord { x:number, y: number }

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const trees: ICoord[] = [];
  let squares = 0;

  input.forEach((r, y) => {
    r.forEach((p, x) => {
      if (p === "#") trees.push({ x, y });
    });
  });

  for (let i = 0; i < trees.length; i++) {
    const a = trees[i];

    for (let j = i + 1; j < trees.length; j++) {
      const b = trees[j];

      const dx = b.x - a.x;
      const dy = b.y - a.y;

      if (dx <= 0) continue;

      if (
        hasTree(input, b.y + dx, b.x - dy) &&
        hasTree(input, a.y + dx, a.x - dy)
      ) {
        squares++;
      }
    }
  }

  return squares;
};

run({
  part1: {
    tests: [
      {
        input: `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
        expected: 2,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `.#...
....#
.....
#....
...#.`,
        expected: 1,
      },
      {
        input: `#######
#######
#######
#######
#######
#######
#######`,
        expected: 196,
      }
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
})
