 
//  code sfor the stage 
 const levelMap = [
    "111111111111111111111111111111",
    "122222222222222122222222222221",
    "121111211111111111121111112121",
    "122222222222122222222222222221",
    "121111211111121111112111112121",
    "122222222222222122222222222221",
    "121111111111121111111111112121",
    "122222222222222222222222222221",
    "111111211111111111111121111111",
    "122222222222122222222222222221",
    "121111211111121111112111112121",
    "122222222222222222222222222221",
    "111111111111121111111111111111",
    "122222222222222122222222222221",
    "121111111111121111111111112121",
    "122222222222222222222222222221",
    "111111211111111111111221111111",
    "122222222222122222222222222221",
    "121111211111121111112111112121",
    "122222222222222222222222222221",
    "111111111111121111111111111111",
    "122222222222222122222222222221",
    "121111211111121111112111112121",
    "122222222222222222222222222221",
    "111111221111111111111121111111",
    "122222222222122222222222222221",
    "121111211111121111112111112121",
    "122222222222222222222222222221",
    "122222222222222222222222222221",
    "111111111111111111111111111111"
    ];

    const gridSize = levelMap.length;
    const playGround = document.getElementById("playGround");

    const stage = levelMap.map(row => row.split('').map(cell => parseInt(cell)));

    function renderStage() {
      playGround.innerHTML = "";
      for (let row = 0; row < gridSize; row++) {
        for (let col = 0; col < gridSize; col++) {
          const cell = document.createElement("div");
          cell.classList.add("cell");

          if (stage[row][col] === 1) {
            cell.classList.add("wall");
          } else {
            cell.classList.add("path");

            if (stage[row][col] === 2) {
              const pellet = document.createElement("div");
              pellet.classList.add("pellet");
              cell.appendChild(pellet);
            }
          }

          playGround.appendChild(cell);
        }
      }
    }

    renderStage();

    // pacman and ghost

      function Pacman() {
            this.x = 0;
            this.y = 0;
            this.step = 10;
            this.element = document.querySelector('.pacman');
            this.img = document.getElementById('pacman-img');
            this.directions = {
                ArrowLeft: 'pacmanLeft.png',
                ArrowRight: 'pacmanRight.png',
                ArrowUp: 'pacmanUp.png',
                ArrowDown: 'pacmanDown.png'
            };
        }
        const pacman = new Pacman();
        function updatePosition() {
            pacman.element.style.left = pacman.x + 'px';
            pacman.element.style.top = pacman.y + 'px';
        }
        document.addEventListener('keydown', function(e) {
            if (e.key in pacman.directions) {
                pacman.img.src = pacman.directions[e.key];
            }
            switch(e.key) {
                case 'ArrowUp':
                    pacman.y -= pacman.step;
                    break;
                case 'ArrowDown':
                    pacman.y += pacman.step;
                    break;
                case 'ArrowLeft':
                    pacman.x -= pacman.step;
                    break;
                case 'ArrowRight':
                    pacman.x += pacman.step;
                    break;
            }
            updatePosition();
        });
        updatePosition();


        // ghos section

          function Ghost(id) {
            this.x = Math.floor(Math.random() * 400);
            this.y = Math.floor(Math.random() * 400);
            this.step = 10;
            this.element = document.getElementById(id);
            this.move = function(targetX, targetY) {
                // Move towards Pac-Man
                if (Math.abs(targetX - this.x) > Math.abs(targetY - this.y)) {
                    if (targetX > this.x) this.x += this.step;
                    else if (targetX < this.x) this.x -= this.step;
                } else {
                    if (targetY > this.y) this.y += this.step;
                    else if (targetY < this.y) this.y -= this.step;
                }
                // Keep ghosts within window bounds (0-400px)
                this.x = Math.max(0, Math.min(400, this.x));
                this.y = Math.max(0, Math.min(400, this.y));
                this.element.style.position = 'absolute';
                this.element.style.left = this.x + 'px';
                this.element.style.top = this.y + 'px';
            }
        }
        const ghosts = [
            new Ghost('redGhost'),
            new Ghost('pinkGhost'),
            new Ghost('orangeGhost'),
            new Ghost('blueGhost')
        ];
        function moveGhosts() {
            ghosts.forEach(g => g.move(pacman.x, pacman.y));
        }
        setInterval(moveGhosts, 300);