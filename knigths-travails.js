const shifts = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
  [-1, 2],
];

function getValidMoves(arr) {
  return shifts
    .map((d) => {
      const move = [d[0] + arr[0], d[1] + arr[1]];
      return isSquareValid(move) ? move : undefined;
    })
    .filter((obj) => obj !== undefined);
}

function isSquareValid(arr) {
  let result = true;
  if (arr[0] > 7 || arr[0] < 0) result = false;
  debugger;
  if (arr[1] > 7 || arr[1] < 0) result = false;
  return result;
}

function knightMoves(start, destination) {
  if (!isSquareValid(start) || !isSquareValid(destination)) return;

  const queue = [{ position: start, path: [start] }];
  const visited = new Set();
  visited.add(start.toString());

  while (queue.length > 0) {
    const { position, path } = queue.shift();

    if (position[0] === destination[0] && position[1] === destination[1]) {
      console.log(
        `You made it in ${path.length - 1} moves! Here is your path:`,
      );
      path.forEach((pos) => console.log(pos));
      return path;
    }

    const nextMoves = getValidMoves(position);

    for (const move of nextMoves) {
      if (!visited.has(move.toString())) {
        visited.add(move.toString());
        queue.push({ position: move, path: [...path, move] });
      }
    }
  }
}
