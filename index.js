const colors = {
  GREEN: 'green',
  BLUE: 'blue',
  RED: 'red',
  YELLOW: 'yellow',
  PURPLE: 'purple',
}
const MOCK_NOTES = [
  {
    id: 1,
    title: 'Изучить паттерн MVC',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab ad architecto asperiores assumenda blanditiis consequatur debitis delectus deleniti dolorum ea eveniet, exercitationem explicabo harum id incidunt iure magni minima molestias nisi nostrum pariatur quidem quisquam ratione rerum sint vero voluptas. Ad consectetur dicta doloremque doloribus ipsam officia quod sequi.',
    isFavorite: false,
    color: colors.YELLOW,
  },
  {
    id: 2,
    title: 'Изучить паттерн MVC',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab ad architecto asperiores assumenda blanditiis consequatur debitis delectus deleniti dolorum ea eveniet, exercitationem explicabo harum id incidunt iure magni minima molestias nisi nostrum pariatur quidem quisquam ratione rerum sint vero voluptas.',
    isFavorite: false,
    color: colors.PURPLE,
  },
  {
    id: 3,
    title: 'Изучить паттерн MVC',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab ad architecto asperiores assumenda blanditiis consequatur debitis delectus deleniti dolorum ea eveniet,',
    isFavorite: false,
    color: colors.GREEN,
  },
  {
    id: 4,
    title: 'Изучить паттерн MVC',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab ad architecto asperiores assumenda blanditiis consequatur debitis delectus deleniti dolorum ea eveniet, exercitationem explicabo harum id incidunt iure magni minima molestias nisi nostrum pariatur quidem quisquam ratione rerum sint vero voluptas. Ad consectetur dicta doloremque doloribus ipsam officia quod sequi.',
    isFavorite: false,
    color: colors.BLUE,
  },
  {
    id: 5,
    title: 'Изучить паттерн MVC',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
    isFavorite: false,
    color: colors.RED,
  },
  {
    id: 6,
    title: 'Изучить паттерн MVC',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab ad architecto asperiores assumenda blanditiis consequatur debitis delectus deleniti dolorum ea eveniet, exercitationem explicabo harum id incidunt iure magni minima molestias nisi nostrum pariatur quidem quisquam ratione rerum sint vero voluptas. Ad consectetur dicta doloremque doloribus ipsam officia quod sequi.',
    isFavorite: false,
    color: colors.YELLOW,
  },
]

// хранение данных, бизнес-логика (моковый - фейковый, временный, тестовый)
const model = {
  notes: MOCK_NOTES,
  // notes: [],

  getTotalNotesCount() {
    return this.notes.length
  },

  addNote(title, description, color) {
    const note = {
      //рандомное число - миллисекунда от 1970г
      id: new Date().getTime(),
      title,
      description,
      isFavorite: false,
      color: color || colors.YELLOW,
    }
    this.notes.unshift(note)
    view.renderNotes(this.getFilteredNotes())
  },

  toggleNote(noteId) {
    this.notes = this.notes.map(note => {
      if (note.id === noteId) {
        note.isFavorite = !note.isFavorite
      }
      return note
    })
    view.renderNotes(this.getFilteredNotes())
  },

  deleteNote(noteId) {
    this.notes = this.notes.filter(note => note.id !== noteId)
    view.renderNotes(this.getFilteredNotes())
  },

  isShowOnlyFavorite: false,
  toggleShowOnlyFavorite() {
    this.isShowOnlyFavorite = !this.isShowOnlyFavorite
    view.renderNotes(this.getFilteredNotes())
  },

  getFilteredNotes() {
    if (this.isShowOnlyFavorite) {
      return this.notes.filter(note => note.isFavorite)
    } else {
      return this.notes
    }
  },

}

// отображение данных: рендер списка заметок, размещение обработчиков событий
const view = {
//стартовая точка
  init() {
    this.renderNotes(model.getFilteredNotes())

    const form = document.querySelector('.note-form')
    const input = document.querySelector('.input')
    const textarea = document.querySelector('.textarea')


    // Добавляем обработчик события на форму
    form.addEventListener('submit', function (event) {
      event.preventDefault() // Предотвращаем стандартное поведение формы
      const title = input.value
      const description = textarea.value
      const inputColor = document.querySelector('input[name="color"]:checked')
      const color = inputColor.value // Получаем текущий выбранный цвет

      controller.addNote(title, description, color)
    })

    const ul = document.querySelector('.notes')
    // Добавляем обработчик события на список
    ul.addEventListener('click', function (event) {
      const favoriteBtn = event.target.closest('.addToFavorites-btn')
      // Если клик по "добавить в избранное"
      if (favoriteBtn) {
        const noteId = +favoriteBtn.closest('li').id
        controller.toggleNote(noteId)
      }
      const deleteNoteBtn = event.target.closest('.deleteNote-btn')
      // Если клик по "удалить заметку"
      if (deleteNoteBtn) {
        const noteId = +deleteNoteBtn.closest('li').id
        controller.deleteNote(noteId)
      }
    })
  // checkbox "показать избранное"
    document.addEventListener('change', (event) => {
      if (event.target.id === 'checkbox') {
        controller.toggleShowOnlyFavorite()
      }
    })
  },
  renderNotes(notes) {
    const ul = document.querySelector('.notes')
    const notesCounter = document.getElementById('notes-counter')
    const emptyState = document.getElementById('empty-state')
    const filter = document.querySelector('.filter')
    const totalNotesCount = model.getTotalNotesCount()

    // Показываем/скрываем empty state и фильтр
    emptyState.style.display = totalNotesCount > 0 ? 'none' : 'block';
    filter.style.display = totalNotesCount > 0 ? 'flex' : 'none';

    let notesHtml = ''
    notes.forEach(note => {

      notesHtml += `
      <li id="${note.id}" class="${note.isFavorite ? 'fav' : ''} list-item">
      <div class="${note.color} note-title">
      <h1 class="title">${note.title}</h1>
      <div class="buttons-container">
      <button type="button" class="addToFavorites-btn" id="addToFavorites">
              <img src="${note.isFavorite ? './img/favorite.svg' : './img/notfav.svg'}"           
                alt="${note.isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}"
              />
            </button>
            <button type="button" class="deleteNote-btn" id="deleteNote">
              <img
                src="./img/trash.svg"
                alt=""
              />
            </button>
      </div>
      </div>
      <p class="note-description">${note.description}</p>
      </li>
     `
    })

    ul.innerHTML = notesHtml

    if (notesCounter) {
      const totalCount = model.getTotalNotesCount()
      notesCounter.textContent = `${totalCount}`
    }
  },

  showMessage(message, isError) {
    const messageBox = document.querySelector('.messages-box')
    const messageElement = document.createElement('div')
    messageElement.className = `message ${isError ? 'error' : 'success'}`
    messageElement.textContent = message
    messageBox.appendChild(messageElement)

    setTimeout(() => {
      messageElement.classList.add('hidden')
      setTimeout(() => {
        messageElement.remove()
      }, 300)
    }, 3000)

  }
}

// обработка действий пользователя, обновление модели, проверка ошибок
const controller = {
  addNote(title, description, color) {

    if (title.trim() === '' || description.trim() === '') {
      view.showMessage('Заполните все поля', true)
      return
    }

    if (title.length > 50) {
      view.showMessage('Максимальная длина заголовка - 50 символов', true)
      return
    }

    if (description.length > 200) {
      view.showMessage('Максимальная длина описания - 200 символов', true)
      return
    }
    model.addNote(title, description, color)
    view.showMessage('Заметка добавлена', false)
    document.querySelector('.input').value = ''
    document.querySelector('.textarea').value = ''
    document.querySelector('input[value="yellow"]').checked = true
  },

  toggleNote(noteId) {
    model.toggleNote(noteId)
  },
  deleteNote(noteId) {
    model.deleteNote(noteId)
    view.showMessage('Заметка удалена', false)
  },
  toggleShowOnlyFavorite() {
    model.toggleShowOnlyFavorite()
  },
}

view.init()
