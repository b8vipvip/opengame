/** Canvas renderer and pointer mapping for the original Minesweeper 2.0 rules. */
const NUMBER_COLORS = Object.freeze({
  1: '#1565c0', 2: '#2e7d32', 3: '#d32f2f', 4: '#4527a0',
  5: '#6d4c41', 6: '#00838f', 7: '#212121', 8: '#616161',
});

export function getBoardLayout(snapshot, canvasWidth, canvasHeight, options = {}) {
  const padding = options.padding ?? 12;
  const top = options.top ?? 72;
  const bottom = options.bottom ?? 24;
  const availableWidth = Math.max(1, canvasWidth - padding * 2);
  const availableHeight = Math.max(1, canvasHeight - top - bottom);
  const cellSize = Math.floor(Math.min(availableWidth / snapshot.width, availableHeight / snapshot.height));
  const width = cellSize * snapshot.width;
  const height = cellSize * snapshot.height;
  return {
    x: Math.floor((canvasWidth - width) / 2), y: top + Math.floor((availableHeight - height) / 2),
    width, height, cellSize,
  };
}

export function hitTestCell(pointX, pointY, snapshot, layout) {
  if (pointX < layout.x || pointY < layout.y || pointX >= layout.x + layout.width || pointY >= layout.y + layout.height) return null;
  return {
    x: Math.floor((pointX - layout.x) / layout.cellSize),
    y: Math.floor((pointY - layout.y) / layout.cellSize),
  };
}

export function drawMinesweeperBoard(ctx, snapshot, canvasWidth, canvasHeight, options = {}) {
  const layout = getBoardLayout(snapshot, canvasWidth, canvasHeight, options);
  const { x, y, cellSize } = layout;
  ctx.save?.();
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.fillStyle = options.background ?? '#121212';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  ctx.fillStyle = '#e0e0e0';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`地雷 ${snapshot.totalMines}   旗帜 ${snapshot.flagsPlaced}   时间 ${snapshot.elapsedSeconds}s`, canvasWidth / 2, 28);

  ctx.fillStyle = '#333';
  ctx.fillRect(x - 2, y - 2, layout.width + 4, layout.height + 4);
  for (let row = 0; row < snapshot.height; row += 1) {
    for (let col = 0; col < snapshot.width; col += 1) {
      const cell = snapshot.board[row][col];
      const px = x + col * cellSize;
      const py = y + row * cellSize;
      ctx.fillStyle = cell.isRevealed ? (cell.hasMine ? '#b71c1c' : '#999') : (cell.isFlagged ? '#1565c0' : '#555');
      ctx.fillRect(px + 1, py + 1, cellSize - 2, cellSize - 2);
      if (cell.isFlagged && !cell.isRevealed) {
        ctx.fillStyle = '#fff';
        ctx.font = `bold ${Math.max(10, Math.floor(cellSize * 0.68))}px sans-serif`;
        ctx.fillText('⚑', px + cellSize / 2, py + cellSize / 2);
      } else if (cell.isRevealed && cell.hasMine) {
        ctx.fillStyle = '#fff';
        ctx.font = `${Math.max(10, Math.floor(cellSize * 0.68))}px sans-serif`;
        ctx.fillText('✹', px + cellSize / 2, py + cellSize / 2);
      } else if (cell.isRevealed && cell.adjacentMines > 0) {
        ctx.fillStyle = NUMBER_COLORS[cell.adjacentMines] ?? '#222';
        ctx.font = `bold ${Math.max(10, Math.floor(cellSize * 0.66))}px sans-serif`;
        ctx.fillText(String(cell.adjacentMines), px + cellSize / 2, py + cellSize / 2);
      }
    }
  }
  if (snapshot.status === 'ready' || snapshot.status === 'won' || snapshot.status === 'lost') {
    const message = snapshot.status === 'ready' ? '点击方格开始' : snapshot.status === 'won' ? '恭喜通关' : '游戏结束';
    ctx.fillStyle = 'rgba(0,0,0,.55)';
    ctx.fillRect(x, y + layout.height / 2 - cellSize, layout.width, cellSize * 2);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(message, canvasWidth / 2, y + layout.height / 2);
  }
  ctx.restore?.();
  return layout;
}
