const form = document.getElementById('comment-form');
const nameInput = document.getElementById('name-input');
const commentInput = document.getElementById('comment-input');
const errorMessage = document.getElementById('error-message');
const commentsList = document.getElementById('comments-list');
const commentsCount = document.getElementById('comments-count');

let comments = [];

function showError(message) {
  errorMessage.textContent = message;
}

function clearError() {
  errorMessage.textContent = '';
}

function updateCount() {
  commentsCount.textContent = comments.length;
}

function formatDate(date) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

function createCommentElement(comment) {
  const li = document.createElement('li');
  li.className = 'comment';
  li.dataset.id = comment.id;

  const header = document.createElement('div');
  header.className = 'comment-header';

  const author = document.createElement('span');
  author.className = 'comment-author';
  author.textContent = comment.name;

  const date = document.createElement('span');
  date.className = 'comment-date';
  date.textContent = formatDate(comment.date);

  header.append(author, date);

  const text = document.createElement('div');
  text.className = 'comment-text';
  text.textContent = comment.text;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'Удалить';
  deleteBtn.type = 'button';
  deleteBtn.setAttribute('aria-label', 'Удалить комментарий');
  
  deleteBtn.addEventListener('click', () => {
    comments = comments.filter(c => c.id !== comment.id);
    li.remove();
    updateCount();
  });

  li.append(header, text, deleteBtn);
  return li;
}

function renderComments() {
  commentsList.innerHTML = '';
  const fragment = document.createDocumentFragment();

  comments.forEach(comment => {
    fragment.appendChild(createCommentElement(comment));
  });

  commentsList.appendChild(fragment);
  updateCount();
}

function validateForm(name, text) {
  const trimmedName = name.trim();
  const trimmedText = text.trim();

  if (!trimmedName) {
    return { valid: false, error: 'Введите имя.' };
  }
  if (trimmedName.length < 2) {
    return { valid: false, error: 'Имя должно содержать минимум 2 символа.' };
  }
  if (trimmedName.length > 30) {
    return { valid: false, error: 'Имя не должно превышать 30 символов.' };
  }

  if (!trimmedText) {
    return { valid: false, error: 'Введите комментарий.' };
  }
  if (trimmedText.length > 200) {
    return { valid: false, error: 'Комментарий не должен превышать 200 символов.' };
  }

  return { 
    valid: true, 
    error: '', 
    data: { name: trimmedName, text: trimmedText } 
  };
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearError();

  console.log('Отправка формы. Сырые данные:', {
    name: nameInput.value,
    comment: commentInput.value
  });

  const validation = validateForm(nameInput.value, commentInput.value);

  if (!validation.valid) {
    showError(validation.error);
    return;
  }

  const newComment = {
    id: Date.now().toString(),
    name: validation.data.name,
    text: validation.data.text,
    date: new Date()
  };

  comments.push(newComment);
  renderComments();

  form.reset();
  nameInput.focus();

  console.log('Комментарий успешно добавлен:', newComment);
});