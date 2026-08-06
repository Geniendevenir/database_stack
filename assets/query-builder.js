/* ==========================================================================
   Reusable "assemble the query" exercise. Shared across all lessons.

   The point is effortful retrieval: the learner reconstructs a query from
   scattered parts rather than reading a finished one. Feedback is immediate
   and per-slot, so a wrong answer localises the misunderstanding.

   Markup contract:

     <div class="qb" data-solution="memberships|users|teams">
       <p class="qb-prompt">Prompt text.</p>
       <div class="qb-slots">
         SELECT * FROM <span class="qb-slot"></span>
         JOIN <span class="qb-slot"></span> ...
       </div>
       <div class="qb-bank">
         <button>users</button><button>teams</button><button>memberships</button>
       </div>
       <div class="qb-actions">
         <button class="qb-btn" data-act="check">Check</button>
         <button class="qb-btn" data-act="reset">Reset</button>
       </div>
       <div class="qb-feedback" data-correct="..." data-wrong="..."></div>
     </div>

   data-solution is a pipe-separated list of the expected slot contents, in
   document order. Tiles fill the first empty slot; clicking a filled slot
   clears it and returns the tile to the bank.
   ========================================================================== */

(function () {
  function initBuilder(qb) {
    var solution = (qb.dataset.solution || '').split('|');
    var slots = Array.prototype.slice.call(qb.querySelectorAll('.qb-slot'));
    var tiles = Array.prototype.slice.call(qb.querySelectorAll('.qb-bank button'));
    var feedback = qb.querySelector('.qb-feedback');

    tiles.forEach(function (t) { t.className = 'qb-tile'; });

    function clearMarks() {
      slots.forEach(function (s) { s.classList.remove('correct', 'incorrect'); });
      if (feedback) feedback.classList.remove('show');
    }

    function syncBank() {
      // A tile is "used" when its text occupies at least as many slots as the
      // bank has copies of it — lets the same token legitimately appear twice.
      var filled = slots.map(function (s) { return s.textContent.trim(); });
      var seen = {};
      tiles.forEach(function (t) {
        var label = t.textContent.trim();
        seen[label] = (seen[label] || 0) + 1;
        var placed = filled.filter(function (f) { return f === label; }).length;
        t.classList.toggle('used', seen[label] <= placed);
      });
    }

    tiles.forEach(function (tile) {
      tile.addEventListener('click', function () {
        if (tile.classList.contains('used')) return;
        var empty = slots.find(function (s) { return !s.textContent.trim(); });
        if (!empty) return;
        empty.textContent = tile.textContent.trim();
        empty.classList.add('filled');
        clearMarks();
        syncBank();
      });
    });

    slots.forEach(function (slot) {
      slot.addEventListener('click', function () {
        if (!slot.textContent.trim()) return;
        slot.textContent = '';
        slot.classList.remove('filled');
        clearMarks();
        syncBank();
      });
    });

    qb.querySelectorAll('[data-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.dataset.act === 'reset') {
          slots.forEach(function (s) {
            s.textContent = '';
            s.classList.remove('filled');
          });
          clearMarks();
          syncBank();
          return;
        }

        var allRight = true;
        slots.forEach(function (s, i) {
          var right = s.textContent.trim() === (solution[i] || '').trim();
          s.classList.remove('filled');
          s.classList.add(right ? 'correct' : 'incorrect');
          if (!right) allRight = false;
        });

        if (feedback) {
          var msg = allRight ? feedback.dataset.correct : feedback.dataset.wrong;
          feedback.innerHTML =
            '<strong>' + (allRight ? 'Correct. ' : 'Not yet. ') + '</strong>' +
            (msg || '');
          feedback.classList.add('show');
        }
      });
    });

    syncBank();
  }

  function init() {
    document.querySelectorAll('.qb').forEach(initBuilder);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
