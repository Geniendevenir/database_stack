/* ==========================================================================
   Reusable quiz widget. Shared across all lessons — do not inline copies.

   Markup contract:

     <div class="quiz" data-answer="2">
       <p class="quiz-q">Question text?</p>
       <div class="quiz-opts">
         <button>Option one text</button>
         <button>Option two text</button>
         <button>Option three text</button>
       </div>
       <div class="quiz-feedback" data-correct="Shown on right answer."
                                  data-wrong="Shown on wrong answer."></div>
     </div>

   data-answer is the 0-indexed correct option.

   Authoring rule (from SKILL.md): every option must be the same word count, and
   as close to the same character count as possible. Formatting must never leak
   the answer — no option longer, hedgier, or more precise than its siblings.
   ========================================================================== */

(function () {
  function initQuiz(quiz) {
    var answer = parseInt(quiz.dataset.answer, 10);
    var opts = Array.prototype.slice.call(
      quiz.querySelectorAll('.quiz-opts button')
    );
    var feedback = quiz.querySelector('.quiz-feedback');

    opts.forEach(function (btn, i) {
      btn.className = 'quiz-opt';
      btn.addEventListener('click', function () {
        if (quiz.dataset.answered) return;
        quiz.dataset.answered = 'true';

        var right = i === answer;
        btn.classList.add(right ? 'correct' : 'incorrect');
        // Always reveal the correct option, so a wrong guess still teaches.
        if (!right) opts[answer].classList.add('correct');
        opts.forEach(function (b) { b.disabled = true; });

        if (feedback) {
          var msg = right ? feedback.dataset.correct : feedback.dataset.wrong;
          feedback.innerHTML =
            '<strong>' + (right ? 'Correct. ' : 'Not quite. ') + '</strong>' +
            (msg || '');
          feedback.classList.add('show');
        }
      });
    });
  }

  function init() {
    document.querySelectorAll('.quiz').forEach(initQuiz);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
