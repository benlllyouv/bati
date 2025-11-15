const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const currentEl = document.getElementById('current');
const resetBtn = document.getElementById('reset');
const romanticBtn = document.getElementById('romantic');

let board = Array(9).fill(null);
let xPlayer = '💖';   // player X
let oPlayer = '🌙';   // player O
let current = xPlayer;
let romanticMode = false;
const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function renderBoard(){
  boardEl.innerHTML = '';
  board.forEach((cell, i) => {
    const div = document.createElement('div');
    div.className = 'cell';
    div.dataset.index = i;
    div.innerText = cell || '';
    div.addEventListener('click', onClickCell);
    boardEl.appendChild(div);
  });
  updateStatus();
}

function updateStatus(msg){
  if(msg){
    statusEl.innerHTML = msg;
    currentEl.textContent = '';
  } else {
    statusEl.innerHTML = 'Player: ';
    currentEl.textContent = current;
  }
}

function onClickCell(e){
  const idx = Number(e.currentTarget.dataset.index);
  if(board[idx] || checkWinner(board) || boardFilled(board)) return;
  board[idx] = current;
  // small romantic effect
  if(romanticMode){
    e.currentTarget.style.transform = 'scale(1.02) rotate(-2deg)';
    setTimeout(()=> e.currentTarget.style.transform = '', 180);
  }
  renderBoard();
  const winner = checkWinner(board);
  if(winner){
    highlightWin(winner);
    updateStatus(`<strong>${winner.player} wins! 💕</strong>`);
    return;
  }
  if(boardFilled(board)){
    updateStatus("It's a tie — cuddle time 🤍");
    return;
  }
  current = current === xPlayer ? oPlayer : xPlayer;
  updateStatus();
}

function checkWinner(b){
  for(const line of wins){
    const [a,b1,c] = line;
    if(board[a] && board[a] === board[b1] && board[a] === board[c]){
      return {line, player: board[a]};
    }
  }
  return null;
}

function highlightWin(winObj){
  if(!winObj) return;
  const {line} = winObj;
  line.forEach(i => {
    const cell = boardEl.querySelector(`.cell[data-index="${i}"]`);
    if(cell) cell.classList.add('win');
  });
}

function boardFilled(b){ return b.every(Boolean); }

resetBtn.addEventListener('click', ()=>{
  board = Array(9).fill(null);
  current = xPlayer;
  romanticMode = false;
  romanticBtn.textContent = 'Romantic Mode';
  renderBoard();
});

romanticBtn.addEventListener('click', ()=>{
  romanticMode = !romanticMode;
  romanticBtn.textContent = romanticMode ? 'Romantic: ON' : 'Romantic Mode';
  // small theme switch
  document.documentElement.style.setProperty('--accent', romanticMode ? '#ff7ab6' : '#9b59ff');
});

renderBoard();
