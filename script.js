const text_authorisation = document.getElementById('text_authorisation');
const noteContent = document.getElementById('note-content');
const burgerBtn = document.querySelector('.burger_btn');
const mobile = document.querySelector('.mobile_menu');
const dropdown = document.querySelector(".dropdown_list");
const btn_list = document.querySelector('.btn_arrow');
const btn_list_return = document.querySelector('.btn_arrow_return');

const btnLoginSubmit = document.getElementById('btn-login-submit');
const inputLogin = document.getElementById('log-in-form');
const inputPassword = document.getElementById('pass_login_form');



// Функция для получения названия блока по его ID
function getBlockName(blockId) {
    const blocks = {
        'all-notes': 'Все записи',
        'favourite-notes': 'Избранное',
        'archive-notes': 'Архив',
        'trash-notes': 'Корзина',
        'main-note': 'Создание заметки'
    };
    return blocks[blockId] || blockId;
}

//сообщения пользователю
function showToast(message, Error = false) {
    //убираем старое соо
    const oldToast = document.querySelector('.toast');
    if (oldToast) oldToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    if (Error) toast.classList.add('error');
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 200);
    }, 3000);

};



function updateAll() {
    const token = localStorage.getItem('myToken');
    const hasText = noteContent.innerText.trim().length > 0;

    if (token) {
        text_authorisation.style.display = 'none';
        return;
    }
    // Для сообщения авторизации
    text_authorisation.style.display = 'flex';
    text_authorisation.style.opacity = hasText ? '1' : '0';
};


// Запускать проверку каждый раз, когда пользователь что-то печатает
noteContent.addEventListener('input', updateAll);

// Очищаем когда убираем курсор (для подсказки placeholder)
noteContent.addEventListener('blur', () => {
    if (noteContent.innerText.trim() === '') {
        noteContent.replaceChildren();
    }
});


btn_list.addEventListener('click', () => {
    dropdown.classList.toggle('active');
    btn_list.classList.toggle('focus');
    btn_list_return.classList.toggle('active');
});




btn_list_return.addEventListener('click', () => {
    dropdown.classList.remove('active');
});



btn_list_return.addEventListener('click', () => {
    btn_list_return.classList.remove('active');
    btn_list.classList.remove('focus');
});



const login = document.getElementById('login');
const password_repeat = document.getElementById('password_repeat');
const passwordInputRegistrate = document.getElementById('password');
const logInForm = document.getElementById('log-in-form');
const pass_login_form = document.getElementById('pass_login_form');
const registrBtn = document.getElementById('btn-submit-registration');
const text_warm = document.querySelector('.pass_warm');

const modal = document.querySelector('.parent_registration');
const btn_singup = document.querySelector('#sing-up-btn');
const btn_log_in = document.querySelector('#log-in-btn');

const loginForm = document.querySelector('.form_login');
const form_btn_log_in = document.querySelector('.btn_log_in');
const registrateForm = document.querySelector('.registration');
const form_btn_sign_up = document.querySelector('.btn_sign_up');
const close_btn = document.querySelector('.btn_close');

const openModal = () => {
    modal.classList.add('active');
    if (burgerBtn) burgerBtn.style.display = 'none';
}
const closeModal = (back) => {
    modal.classList.remove('active');
    if (burgerBtn) burgerBtn.style.display = 'flex';
    setTimeout(() => {
        if (typeof back === 'function') { back(); }
    }, 300);
}


btn_singup.addEventListener('click', () => {
    login.value = '';
    passwordInputRegistrate.value = '';
    password_repeat.value = '';
    text_warm.classList.remove('active');

    document.querySelectorAll('.eyes_close_open_pass').forEach(btn => btn.style.display = 'none');

    openModal()
    form_btn_sign_up.classList.add('focus')
    form_btn_log_in.classList.remove('focus')
    registrateForm.style.display = 'flex';
    loginForm.style.display = 'none';
});

btn_log_in.addEventListener('click', () => {
    inputLogin.value = '';
    inputPassword.value = '';

    const eyeBtn = inputPassword.closest('.hide_pass')?.querySelector('.eyes_close_open_pass');
    if (eyeBtn) eyeBtn.style.display = 'none';

    openModal()
    form_btn_log_in.classList.add('focus')
    form_btn_sign_up.classList.remove('focus')
    registrateForm.style.display = 'none';
    loginForm.style.display = 'flex';
});



form_btn_log_in.addEventListener('click', () => {
    form_btn_sign_up.classList.remove('focus')
    form_btn_log_in.classList.add('focus')
    registrateForm.style.display = 'none';
    loginForm.style.display = 'flex';
});

form_btn_sign_up.addEventListener('click', () => {
    form_btn_sign_up.classList.add('focus')
    form_btn_log_in.classList.remove('focus')
    registrateForm.style.display = 'flex';
    loginForm.style.display = 'none';
});


close_btn.addEventListener('click', closeModal);





registrBtn.addEventListener('click', async (event) => {
    event.preventDefault();
    // localStorage.setItem('userId', userData.data.id);


    if (!login.value.trim()) {
        login.classList.add('warning_login');
        return;
    }


    if (!passwordInputRegistrate.value) {
        passwordInputRegistrate.classList.add('hide');
        return;
    }

    if (!password_repeat.value) {
        password_repeat.classList.add('hide');
        return;
    }

    if (passwordInputRegistrate.value !== password_repeat.value) {
        text_warm.classList.add('active');
        return;
    }


    const createDataUser = await fetch('https://c2e79b8389a4ecd0.mokky.dev/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: login.value,
            password: passwordInputRegistrate.value
        })
    });

    if (createDataUser.ok) {
        const dataUserResult = await createDataUser.json();
        localStorage.setItem('myToken', dataUserResult.token);
        localStorage.setItem('userId', dataUserResult.data.id);

        closeModal(() => {
            showToast('Вы успешно зарегистрированы', false);
        });

        logIn(); // Обновляем интерфейс
        updateAll(); // Обновляем текстовые элементы
        fetchMokky(); // Перезагружаем заметки
        authorCheck(); // Проверяем авторизацию
    } else {
        showToast('Такой пользователь существует', true);
    }
});

// Проверка совпадения паролей в реальном времени
passwordInputRegistrate.addEventListener('input', function () {
    if (password_repeat.value !== '') {
        if (passwordInputRegistrate.value === password_repeat.value) {
            text_warm.classList.remove('active');
        } else {
            text_warm.classList.add('active');
        }
    } else {
        text_warm.classList.remove('active');
    }
});

password_repeat.addEventListener('input', function () {
    if (passwordInputRegistrate.value === password_repeat.value && password_repeat.value !== '') {
        text_warm.classList.remove('active');
    } else if (password_repeat.value !== '') {
        text_warm.classList.add('active');
    } else {
        text_warm.classList.remove('active');
    }
});

login.addEventListener('input', () => {
    login.classList.remove('warning_login');
});

passwordInputRegistrate.addEventListener('input', () => {
    passwordInputRegistrate.classList.remove('hide');
});

password_repeat.addEventListener('input', () => {
    password_repeat.classList.remove('hide');
});

console.log(localStorage.getItem('myToken'));

//отрисовка карточек
const renderNotes = (notes, blockId = 'all-notes') => {
    const NotesBlock = document.getElementById(blockId);
    const empty = NotesBlock.querySelector('.empty');
    const notesListDiv = NotesBlock.querySelector('.notes-list');


    if (notes.length === 0) {
        empty.style.display = 'flex';
        notesListDiv.style.display = 'none';
        return;
    }

    empty.style.display = 'none';
    notesListDiv.style.display = 'block';
    notesListDiv.innerHTML = '';

    const cardsWrapper = document.createElement('div');
    cardsWrapper.className = 'cards-wrapper';
    const wraper = document.createElement('div');
    wraper.className = 'wrap';

    notes.forEach(note => {

        const isFavBlock = blockId === 'favourite-notes';
        const favouriteNote = isFavBlock ? 'img/лайкнутая.svg' : 'img/добав.в избран.svg';
        const titleFavBtn = isFavBlock ? 'убрать из избранного' : 'в избранное';

        const isArchBlock = blockId === 'archive-notes';
        const btnArchImg = isArchBlock ? 'img/вернуть заметку.svg' : 'img/добав. в архив.svg';
        const titleArchBtn = isArchBlock ? 'вернуть' : 'в архив';

        const isTrashBlock = blockId === 'trash-notes';


        const noteCard = document.createElement('div');
        noteCard.className = 'note-card';
        noteCard.innerHTML = `
        <div class='style_cards_button'>
        <button class='btn_fav cards_btn' title='${titleFavBtn}'><img src='${favouriteNote}' class='img_btn_cards'></button>
        <button class='btn_edit cards_btn' title='редактировать'><img src='img/редактировать.svg' class='img_btn_cards'></button>
        <button class='btn_archive cards_btn' title='${titleArchBtn}'><img src='${btnArchImg}' class='img_btn_cards'></button>
        <button class='btn_trash cards_btn' title='в корзину'><img src='img/добав.в корзину.svg' class='img_btn_cards'></button></div>
        <div>
            <h3>${note.title || 'Без заголовка'}</h3>
            <div class='lines'><hr class='cards_line'></div></div>
           <div class="note-description">${note.desc || 'Без текста'}</div>
        `;



        const favBtn = noteCard.querySelector('.btn_fav');
        const editBtn = noteCard.querySelector('.btn_edit');
        const trashBtn = noteCard.querySelector('.btn_trash');
        const archBtn = noteCard.querySelector('.btn_archive');



        if (isArchBlock) {

            noteCard.classList.add('style-arch');


            if (favBtn) {
                favBtn.remove();
            }
        };

        if (isTrashBlock) {

            noteCard.classList.add('style-trash');


            if (favBtn && editBtn) {
                favBtn.remove();
                editBtn.remove();

                if (archBtn) { //если в блоке с корзиной кнопка (в архив) меняет функционал
                    archBtn.title = 'восстановить';
                    archBtn.innerHTML = `<img src='img/вернуть заметку.svg' class='img_btn_cards'>`;
                    archBtn.classList.add('btn-restore');
                }

                if (trashBtn) {
                    trashBtn.title = 'удалить';
                    trashBtn.innerHTML = `<img src='img/удалить навсегда.svg' class='img_btn_cards'>`;
                    trashBtn.classList.add('btn-delete');
                }
            }
        };



        if (editBtn) {
            editBtn.addEventListener('click', () => {
                fillFormEdit(note)
            });
        }



        if (favBtn) {
            favBtn.addEventListener('click', async () => {

                const token = localStorage.getItem('myToken');

                const newFavoriteState = !note.isFavorite;

                await fetch(`https://c2e79b8389a4ecd0.mokky.dev/cards/${note.id}`, {
                    method: 'PATCH',
                    headers: {
                        "Content-type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        isFavorite: !note.isFavorite  //не false, значит это избранные
                    })
                })

                if (newFavoriteState) {
                    showToast('Заметка добавлена в избранное', false);
                } else {
                    showToast('Заметка удалена из избранного', false);
                }
                fetchMokky();
            });
        }



        archBtn.addEventListener('click', async () => {

            const token = localStorage.getItem('myToken');

            const archive = !note.isArchived;

            let updateBtn = {}

            if (archBtn.classList.contains('btn-restore')) {
                updateBtn = { isTrash: false }

                // Определение места восстановления заметки (до восстановления из корзины)
                let restoredTo = 'Все записи';

                // Если заметка была в избранном и не в архиве
                if (note.isFavorite && !note.isArchived) {
                    restoredTo = 'Избранное';
                }
                // Если заметка была в архиве 
                else if (note.isArchived) {
                    restoredTo = 'Архив';
                }

                showToast(`Заметка восстановлена в ${restoredTo}`, false);
            } else {
                updateBtn = {
                    isArchived: !note.isArchived
                };//не false
            }

            await fetch(`https://c2e79b8389a4ecd0.mokky.dev/cards/${note.id}`, {
                method: 'PATCH',
                headers: {
                    "Content-type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(
                    updateBtn
                )
            })
            if (!archBtn.classList.contains('btn-restore')) {
                if (archive) {
                    showToast('Заметка перемещена в Архив', false);
                } else {
                    const place = note.isFavorite ? 'Избранное' : 'Все записи';
                    showToast(`Заметка возвращена в ${place}`, false);
                }
            }
            fetchMokky();
        });


        trashBtn.addEventListener('click', async () => {

            const token = localStorage.getItem('myToken');
            const TrashState = !note.isTrash;

            if (trashBtn.classList.contains('btn-delete')) {   //если у кнопки есть спец класс заметка удаляется

                if (confirm('Удалить заметку навсегда?')) {
                    await fetch(`https://c2e79b8389a4ecd0.mokky.dev/cards/${note.id}`, {
                        method: 'DELETE',
                        headers: {
                            "Authorization": `Bearer ${token}`
                        }
                    });
                    showToast('Заметка удалена навсегда', true);
                    fetchMokky();
                }
            } else {


                await fetch(`https://c2e79b8389a4ecd0.mokky.dev/cards/${note.id}`, {
                    method: 'PATCH',
                    headers: {
                        "Content-type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        isTrash: !note.isTrash //не false
                    })
                })
                if (TrashState) {
                    showToast('Заметка перемещена в Корзину', false);
                } else {
                    showToast('Заметка восстановлена', false);
                }

                fetchMokky();
            }
        });

        noteCard.addEventListener('click', (e) => {

            //если клик не на кнопках на карточке
            if (!e.target.closest('.cards_btn')) {
                fillFormEdit(note)
            }
        });

        noteCard.addEventListener('mouseover', (e) => {

            if (!isTrashBlock) {
                noteCard.title = 'Нажмите для просмотра и редактирования'
            } else {
                noteCard.title = 'нажмите для просмотра'
            }
        });


        wraper.appendChild(noteCard);
    })
    cardsWrapper.appendChild(wraper);
    notesListDiv.appendChild(cardsWrapper);
};


// Очистка форматирования при вставке текста
const textareaNote = document.getElementById('note-content');

if (textareaNote) {
    textareaNote.addEventListener('paste', function (e) {
        // Предотвращаем стандартную вставку
        e.preventDefault();

        // Получаем обычный текст без форматирования
        const text = (e.clipboardData || window.clipboardData).getData('text/plain');

        // Вставляем только текст
        document.execCommand('insertText', false, text);
    });
}


//асинхронная функция получения данных со сервера
const fetchMokky = async () => {

    const token = localStorage.getItem('myToken');
    const userId = localStorage.getItem('userId');

    if (!token || !userId) return;

    const getData = await fetch('https://c2e79b8389a4ecd0.mokky.dev/cards', {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (!getData.ok) return;

    let cards = await getData.json();

    // Оставляем только те карточки, у которых userId совпадает с id
    cards = cards.filter(card => String(card.userId) === String(userId));

    const allBlockNote = cards.filter(n => !n.isFavorite && !n.isArchived && !n.isTrash);
    renderNotes(allBlockNote, 'all-notes');
    renderNotes(cards.filter(n => n.isFavorite && !n.isArchived && !n.isTrash), 'favourite-notes');
    renderNotes(cards.filter(n => n.isArchived && !n.isTrash), 'archive-notes');
    renderNotes(cards.filter(n => n.isTrash), 'trash-notes');
};

fetchMokky();



btnLoginSubmit.addEventListener('click', async (event) => {
    event.preventDefault();


    const authorisate = await fetch('https://c2e79b8389a4ecd0.mokky.dev/auth', {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: inputLogin.value,
            password: inputPassword.value
        })
    })


    if (authorisate.ok) {
        const userData = await authorisate.json();
        localStorage.setItem('myToken', userData.token);
        localStorage.setItem('userId', userData.data.id);

        closeModal(() => {
            showToast('Вы успешно вошли', false);
        });

        logIn(); // Обновляем интерфейс
        updateAll(); // Обновляем текстовые элементы
        fetchMokky(); // Перезагружаем заметки
        authorCheck(); // Проверяем авторизацию
    } else {
        showToast('Неверный логин или пароль', true);
    }

});


//скрытие пароля при создании
const hidePass = document.querySelectorAll('.hide_pass');

hidePass.forEach((content) => {

    const input_hide_pass = content.querySelector('.input_hide_pass');
    const eyes_close_open_pass = content.querySelector('.eyes_close_open_pass');
    const open_eye = content.querySelector('.open_eye');
    const close_eye = content.querySelector('.close_eye');

    input_hide_pass.addEventListener('input', () => {

        if (input_hide_pass.value.trim() !== '') {
            eyes_close_open_pass.style.display = 'flex'
        } else {
            eyes_close_open_pass.style.display = 'none'
        }

    });

    eyes_close_open_pass.addEventListener('click', () => {

        if (input_hide_pass.type === 'password') {
            input_hide_pass.type = 'text';
            close_eye.style.display = 'none';
            open_eye.style.display = 'flex';
        } else {
            input_hide_pass.type = 'password';
            open_eye.style.display = 'none';
            close_eye.style.display = 'flex';
        }

    });
});




passwordInputRegistrate.addEventListener('input', () => {

    const eyesBtnRepeat = password_repeat.closest('.hide_pass').querySelector('.eyes_close_open_pass')

    if (passwordInputRegistrate.value.trim() !== '') {
        password_repeat.disabled = false;
        password_repeat.style.opacity = '1';

        if (password_repeat.value.trim() !== '') {
            eyesBtnRepeat.style.display = 'flex'
        }

    } else {
        password_repeat.disabled = true;
        password_repeat.style.opacity = '0.5';
        eyesBtnRepeat.style.display = 'none'
    }
});

const btn_logout = document.querySelector('.btn_logout');

//вход
function logIn() {
    const token = localStorage.getItem('myToken');
    const formLogOut = document.querySelector('.form_logout');
    const registration = document.querySelector('.registration');
    const form_login = document.querySelector('.form_login');
    const switch_form_btn = document.querySelector('.switch_form_btn');
    const singUpBtn = document.getElementById('sing-up-btn');
    const logInBtn = document.getElementById('log-in-btn');

    if (!switch_form_btn || !registration || !form_login || !formLogOut) {
        console.error('Один из элементов модальных окон не найден');
        return;
    }

    if (token) {
        // Если авторизован:
        if (switch_form_btn) switch_form_btn.style.display = 'none';
        if (singUpBtn) singUpBtn.style.display = "none";

        if (logInBtn) logInBtn.title = 'выход';

        // Скрываем обе формы (входа и регистрации) вместе с их родительскими тегами form
        document.querySelectorAll('.modal_registrate_login form').forEach(form => {
            // Проверяем, нет ли внутри этой формы кнопки logout
            if (!form.querySelector('.form_logout')) {
                form.style.display = 'none';
            }

            document.getElementById('mobile-login').style.display = 'none';
            document.getElementById('mobile-signup').style.display = 'none';
            document.getElementById('mobile-logout').style.display = 'block';
        });

        if (formLogOut) {
            formLogOut.style.display = 'flex';
            formLogOut.parentElement.style.display = 'flex';
        }
        // fetchMokky();

    } else {
        // Если НЕ авторизован (состояние для гостя):
        if (formLogOut) formLogOut.style.display = 'none';
        if (switch_form_btn) switch_form_btn.style.display = 'flex';
        if (form_login) form_login.parentElement.style.display = 'flex';
        if (registration) registration.parentElement.style.display = 'flex';
        if (singUpBtn) singUpBtn.style.display = 'flex';
        if (logInBtn) logInBtn.title = 'вход';

        document.getElementById('mobile-login').style.display = 'block';
        document.getElementById('mobile-signup').style.display = 'block';
        document.getElementById('mobile-logout').style.display = 'none';

        document.querySelectorAll('.notes-list').forEach(list => {
            list.innerHTML = '';
        });
    }
};
logIn();

//выход
function logOut() {
    localStorage.removeItem('myToken');
    closeModal(() => {
        showToast('Вы вышли из аккаунта', false);
    });

    note_title.value = '';
    noteContent.innerHTML = '';
    editNoteId = null;
    btnUpdateForm.style.display = 'none';
    btnFormSend.style.display = 'flex';



    document.querySelectorAll('.notes-list').forEach(list => {
        list.innerHTML = '';
    });

    document.querySelectorAll('.empty').forEach(empty => {
        empty.style.display = 'flex';
    });

    modal.classList.remove('active');

    pages.forEach(page => page.classList.remove('active'));
    document.getElementById('main-note').classList.add('active');

    document.querySelectorAll('.btn_nav').forEach(btn => btn.classList.remove('active'));
    document.querySelector('.btn_nav[data-value="main-note"]').classList.add('active');

    authorCheck();
    updateAll();
    logIn();

};


if (btn_logout) {
    btn_logout.addEventListener('click', () => {
        logOut();
    });
};

const toolbar = document.querySelector('.toolbar_note');
const buttons = document.querySelectorAll('.btn_tool');


//  функция форматирования
function format(command) {
    noteContent.focus();

    document.execCommand(command, false, null);

    updateButtons();
}


toolbar.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn_tool');
    if (!btn) return;

    const command = btn.dataset.command;
    format(command);
});

// Функция обновления активных классов
function updateButtons() {
    buttons.forEach(btn => {
        const command = btn.dataset.command;

        // Эти команды не имеют состояния (нажато/не нажато)
        if (command === 'undo' || command === 'redo') return;

        // Проверка, активно ли форматирование в данной точке текста
        const isActive = document.queryCommandState(command);
        btn.classList.toggle('active', isActive);
    });
}


document.addEventListener('selectionchange', () => {
    if (document.activeElement === noteContent) {
        updateButtons();
    }
});

// Чтобы при вводе текста кнопки тоже обновлялись
noteContent.addEventListener('input', updateButtons);


const nav_content = document.querySelector('.nav_content')
const mainNote = document.getElementById('main-note');
const allNotes = document.getElementById('all-notes');
const pages = document.querySelectorAll('.content');
const btnNavigation = document.querySelectorAll('.btn_nav');


nav_content.addEventListener('click', (el) => {
    const btnNav = el.target.closest('.btn_nav')
    if (!btnNav) return;

    nav_content.querySelector('.active')?.classList.remove('active')
    btnNav.classList.add('active')

    const targetId = btnNav.getAttribute('data-value');
    const targetPage = document.getElementById(targetId);

    if (targetPage) {
        // Скрываем все
        pages.forEach(page => page.classList.remove('active'));
        // Показываем нужную
        targetPage.classList.add('active');
        fetchMokky();
    } else {
        console.error("Нет блока с ID:", targetId);
    }
})



const btnFormSend = document.getElementById('btn_create_data');
const note_title = document.querySelector('.input_note_title');
const btnUpdateForm = document.getElementById('btn-update');
const btn_back = document.querySelector('.btn_back');

//предыдущая страница для кнопки назад
let previous = 'all-notes';
//id заметки которую получаем и редактируем
let editNoteId = null;


//очистка формы после сохранения редактирования
function clearForm() {
    note_title.value = '';
    noteContent.innerHTML = '';
    editNoteId = null;
    btnUpdateForm.style.display = 'none';
    btnFormSend.style.display = 'flex';
    if (btn_back) {
        btn_back.style.display = 'none';
    }

    // Возвращаем поля в режим редактирования
    note_title.disabled = false;
    note_title.style.opacity = '1';

    // Убираем класс блокировки
    noteContent.classList.remove('view-only');
    noteContent.style.opacity = '1';

    // Показываем панель форматирования
    if (toolbar) toolbar.style.display = 'flex';

    window.isViewOnlyMode = false;
};

//заполнение формы данными (редактирование)
function fillFormEdit(data) {
    //текущий блок активный
    const currentActive = document.querySelector('.content.active');
    if (currentActive) {
        previous = currentActive.id;
    }


    note_title.value = data.title || '';
    noteContent.innerHTML = data.desc || '';
    editNoteId = data.id;
    const isFromTrash = previous === 'trash-notes' || data.isTrash === true;

    if (isFromTrash) {
        // Режим только для просмотра
        note_title.disabled = true;
        noteContent.classList.add('view-only');
        note_title.style.opacity = '0.6';
        noteContent.style.opacity = '0.6';
        noteContent.style.cursor = 'default';

        // Скрываем кнопки форматирования
        if (toolbar) toolbar.style.display = 'none';

        // Показываем только кнопку "Назад", скрываем кнопки сохранения
        btnFormSend.style.display = 'none';
        btnUpdateForm.style.display = 'none';
        btn_back.style.display = 'flex';

        // Сохраняем, что мы в режиме просмотра
        window.isViewOnlyMode = true;
    } else {
        // Режим редактирования
        note_title.disabled = false;
        noteContent.setAttribute('contenteditable', 'true');
        note_title.style.opacity = '1';
        noteContent.style.opacity = '1';
        noteContent.style.cursor = 'text';

        // Показываем панель форматирования
        if (toolbar) toolbar.style.display = 'flex';

        btnFormSend.style.display = 'none';
        btnUpdateForm.style.display = 'flex';
        btn_back.style.display = 'flex';

        window.isViewOnlyMode = false;
    }

    const allPages = document.querySelectorAll('.content');
    const mainNoteBlock = document.getElementById('main-note');
    allPages.forEach(page => page.classList.remove('active'));
    mainNoteBlock.classList.add('active');

    const allNavBtns = document.querySelectorAll('.btn_nav');
    allNavBtns.forEach(btn => btn.classList.remove('active'));
    const createNoteBtn = document.querySelector('.btn_nav[data-value="main-note"]');
    if (createNoteBtn) createNoteBtn.classList.add('active');
}

btn_back.addEventListener('click', () => {
    // Очищаем форму
    clearForm();

    // Возвращаемся на предыдущий блок
    const previousPage = document.getElementById(previous);
    if (previousPage) {
        pages.forEach(page => page.classList.remove('active'));
        previousPage.classList.add('active');

        // Обновляем активную кнопку навигации
        document.querySelectorAll('.btn_nav').forEach(btn => btn.classList.remove('active'));
        const targetBtn = document.querySelector(`.btn_nav[data-value="${previous}"]`);
        if (targetBtn) targetBtn.classList.add('active');
    }
});


//подсказка не авторизованному пользователю
function authorCheck() {
    const token = localStorage.getItem('myToken');
    const textAuthorisation = document.getElementById('text_authorisation');

    if (textAuthorisation) {
        if (token) {
            textAuthorisation.style.display = 'none'
        } else {
            textAuthorisation.style.display = 'flex'
        }
    }
};

authorCheck();



//сохранение заметки
btnFormSend.addEventListener('click', async (event) => {
    event.preventDefault()

    const token = localStorage.getItem('myToken');
    const userId = localStorage.getItem('userId');

    if (!token) {
        showToast('Войдите в аккаунт!', true);
        return;
    }

    const titleValue = note_title.value.trim();
    const descValue = noteContent.innerHTML.trim();

    if (!titleValue && (!descValue || descValue === '<br>')) {
        showToast('Заполните заголовок или описание!', true);
        return;
    }

    await fetch('https://c2e79b8389a4ecd0.mokky.dev/cards',
        {
            method: "POST",
            headers: {
                "Content-type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                title: note_title.value,
                desc: noteContent.innerHTML,
                userId: userId,
                isFavorite: false,
                isArchived: false,
                isTrash: false
            })
        }
    )
    note_title.value = '';
    noteContent.innerHTML = '';

    showToast('Заметка сохранена во все записи (панель сбоку)', false);
    fetchMokky();
});


//кнопка обновляет заметку
btnUpdateForm.addEventListener('click', async (ev) => {
    ev.preventDefault();

    const token = localStorage.getItem('myToken');

    if (editNoteId) {
        const titleValue = note_title.value.trim();
        const descValue = noteContent.innerHTML.trim();

        if (!titleValue && (!descValue || descValue === '<br>')) {
            showToast('Заполните заголовок или описание', true);
            return;
        }

        await fetch(`https://c2e79b8389a4ecd0.mokky.dev/cards/${editNoteId}`, {

            method: 'PATCH',
            headers: {
                "Content-type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                title: note_title.value,
                desc: noteContent.innerHTML
            })

        });

        showToast('Заметка обновлена', false);

        clearForm();
        fetchMokky();
    }
});



//не позволяет отправлять форму при нажатии на клавишу интер
note_title.addEventListener('keydown', (e) => {

    if (e.key === 'Enter') {
        e.preventDefault();
    }
});

const item_list = document.querySelectorAll('.item_list');

item_list.forEach(link => {
    link.addEventListener('click', () => {

        const linkId = link.getAttribute('data-value');

        if (linkId) {
            const targetLink = document.querySelector(`.btn_nav[data-value=${linkId}]`);

            if (targetLink) {
                document.querySelectorAll('.btn_nav').forEach(btn => btn.classList.remove('active'))
                targetLink.classList.add('active')

                document.querySelectorAll('.content').forEach(page => page.classList.remove('active'))
                document.getElementById(linkId).classList.add('active');
            }
        }
        dropdown.classList.remove('active');
        btn_list.classList.remove('focus');
        btn_list_return.classList.remove('active');
    })
})


//для всей страницы с момента загрузки при авторизации запускается отрисовка всех заметок 
const token = localStorage.getItem('myToken');
if (token) {
    fetchMokky();
};


// Функция закрытия мобильного меню и сброса бургера
// Функция закрытия мобильного меню и возврата бургера в шапку
function closeMobileMenu() {
    if (mobile && mobile.classList.contains('active')) {
        mobile.classList.remove('active');
    }
    if (burgerBtn && burgerBtn.classList.contains('active')) {
        burgerBtn.classList.remove('active');
        
        // Возвращаем бургер обратно в шапку
        const headerContainer = document.querySelector('.header_container');
        if (headerContainer) {
            headerContainer.appendChild(burgerBtn);
        }
        
        // Сбрасываем временные стили координат
        burgerBtn.style.removeProperty('top');
        burgerBtn.style.removeProperty('right');
    }
    document.body.classList.remove('no-scroll');
}

// Открытие/закрытие по бургеру с автоматическим расчетом позиции
if (burgerBtn) {
    burgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // 1. Измеряем точные координаты бургера на экране прямо сейчас
        const rect = burgerBtn.getBoundingClientRect();
        
        // Вычисляем отступ справа относительно правого края экрана
        const currentRight = window.innerWidth - rect.right;
        // Отступ сверху — это просто текущее положение от верха экрана
        const currentTop = rect.top;

        burgerBtn.classList.toggle('active');
        mobile.classList.toggle('active');
        
        if (burgerBtn.classList.contains('active')) {
            // 2. Применяем эти же отступы к кнопке, чтобы она не сдвинулась ни на пиксель
            burgerBtn.style.top = `${currentTop}px`;
            burgerBtn.style.right = `${currentRight}px`;
            
            // 3. Переносим ее внутрь мобильного меню, чтобы она скроллилась
            mobile.appendChild(burgerBtn);
            document.body.classList.add('no-scroll');
        } else {
            // Если закрыли по крестику — возвращаем обратно в шапку
            const headerContainer = document.querySelector('.header_container');
            if (headerContainer) {
                headerContainer.appendChild(burgerBtn);
            }
            burgerBtn.style.removeProperty('top');
            burgerBtn.style.removeProperty('right');
            document.body.classList.remove('no-scroll');
        }
    });
}



// Закрытие при клике вне меню (только на мобилках/планшетах)
document.addEventListener('click', (e) => {
    // Проверка, что это мобилке/планшете (ширина меньше 1024px)
    if (window.innerWidth <= 1024) {
        if (mobile && mobile.classList.contains('active')) {
            if (burgerBtn && !burgerBtn.contains(e.target) && !mobile.contains(e.target)) {
                closeMobileMenu();
            }
        }
    }
});

// Закрытие шторки при клике на пункты меню
const mobileItems = document.querySelectorAll('.mobile_item');
mobileItems.forEach(link => {
    link.addEventListener('click', (e) => {
        const pageId = link.getAttribute('data-value');
        if (pageId) {
            // Переключаем активную страницу
            document.querySelectorAll('.content').forEach(p => p.classList.remove('active'));
            const targetPage = document.getElementById(pageId);
            if (targetPage) targetPage.classList.add('active');

            // Синхронизация состояния боковых кнопок nav для порядка
            document.querySelectorAll('.btn_nav').forEach(btn => btn.classList.remove('active'));
            const targetBtn = document.querySelector(`.btn_nav[data-value="${pageId}"]`);
            if (targetBtn) targetBtn.classList.add('active');

            fetchMokky();
        }
        // Закрываем шторку и сбрасываем бургер
        closeMobileMenu();
    });
});

// Закрытие шторки при клике на мобильные кнопки авторизации
const mobileLoginBtn = document.getElementById('mobile-login');
const mobileSignupBtn = document.getElementById('mobile-signup');
const mobileLogoutBtn = document.getElementById('mobile-logout');

if (mobileLoginBtn) {
    mobileLoginBtn.addEventListener('click', () => {
        closeMobileMenu();
        document.getElementById('log-in-btn').click();
    });
}

if (mobileSignupBtn) {
    mobileSignupBtn.addEventListener('click', () => {
        closeMobileMenu();
        document.getElementById('sing-up-btn').click();
    });
}

if (mobileLogoutBtn) {
    mobileLogoutBtn.addEventListener('click', () => {
        closeMobileMenu();
        logOut();
    });
}

// При изменении размера окна — закрываем меню, если стало больше 1024px
window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
        closeMobileMenu();
    }
});


