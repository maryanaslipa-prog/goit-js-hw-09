const STORAGE_KEY = 'feedback-form-state';

const form = document.querySelector('.feedback-form');
const input = document.querySelector('.feedback-form input');
const textarea = document.querySelector('.feedback-form textarea');

const formState = {
  email: '',
  message: '',
};

const savedData = localStorage.getItem(STORAGE_KEY);
if (savedData) {
  const parsedData = JSON.parse(savedData);
  formState.email = parsedData.email || '';
  formState.message = parsedData.message || '';

  input.value = formState.email;
  textarea.value = formState.message;
}

form.addEventListener('input', e => {
  const fieldName = e.target.name;
  const fieldValue = e.target.value.trim();

  if (fieldName in formState) {
    formState[fieldName] = fieldValue;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
  }
});

form.addEventListener('submit', e => {
  e.preventDefault();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formState });

  localStorage.removeItem(STORAGE_KEY);
  formState.email = '';
  formState.message = '';
  form.reset();
});
