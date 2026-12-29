// Safari でも、質問への直リンクで閉じた答えが表示されるようにする。
function openLinkedAnswer() {
  let id;
  try {
    id = decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return;
  }
  const answer = document.getElementById(id)?.closest("details.faq-answer");
  if (answer) {
    answer.open = true;
    answer.scrollIntoView();
  }
}

openLinkedAnswer();
window.addEventListener("hashchange", openLinkedAnswer);
