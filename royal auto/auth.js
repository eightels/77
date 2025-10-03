document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('login-btn');
    const registerBtn = document.getElementById('register-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const userGreeting = document.getElementById('user-greeting');
    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');
    const closeButtons = document.querySelectorAll('.close');
    
    // Проверяем, авторизован ли пользователь при загрузке страницы
    checkAuthStatus();
    
    // Открытие модальных окон
    loginBtn.addEventListener('click', function() {
        loginModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
    
    registerBtn.addEventListener('click', function() {
        registerModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
    
    // Закрытие модальных окон
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            loginModal.style.display = 'none';
            registerModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });
    
    // Клик вне модального окна
    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (e.target === registerModal) {
            registerModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Форма входа
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        // Проверяем существующего пользователя
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Сохраняем данные авторизации
            localStorage.setItem('currentUser', JSON.stringify(user));
            checkAuthStatus();
            loginModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.getElementById('login-error').textContent = '';
            
            // Показываем уведомление об успешном входе
            showNotification(`Добро пожаловать, ${user.name}!`);
        } else {
            document.getElementById('login-error').textContent = 'Неверный email или пароль';
        }
    });
    
    // Форма регистрации
    document.getElementById('register-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        
        // Проверяем, не зарегистрирован ли уже такой email
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userExists = users.some(u => u.email === email);
        
        if (userExists) {
            document.getElementById('register-error').textContent = 'Пользователь с таким email уже зарегистрирован';
        } else {
            // Создаем нового пользователя
            const newUser = {
                id: Date.now(),
                name,
                email,
                password,
                favorites: [],
                testDrives: []
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            // Автоматически входим после регистрации
            localStorage.setItem('currentUser', JSON.stringify(newUser));
            checkAuthStatus();
            registerModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.getElementById('register-error').textContent = '';
            
            // Показываем уведомление об успешной регистрации
            showNotification(`Добро пожаловать, ${name}! Регистрация прошла успешно.`);
        }
    });
    
    // Выход из системы
    logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('currentUser');
        checkAuthStatus();
        showNotification('Вы успешно вышли из системы');
    });
    
    // Проверка статуса авторизации
    function checkAuthStatus() {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        
        if (currentUser) {
            // Пользователь авторизован
            document.getElementById('login-btn').style.display = 'none';
            document.getElementById('register-btn').style.display = 'none';
            document.getElementById('logout-btn').style.display = 'block';
            document.getElementById('user-greeting').style.display = 'inline';
            document.getElementById('user-greeting').textContent = `Привет, ${currentUser.name}`;
        } else {
            // Пользователь не авторизован
            document.getElementById('login-btn').style.display = 'block';
            document.getElementById('register-btn').style.display = 'block';
            document.getElementById('logout-btn').style.display = 'none';
            document.getElementById('user-greeting').style.display = 'none';
        }
    }
    
    // Функция для показа уведомлений
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
});

// Функция для добавления автомобиля в избранное
function addToFavorites(carId) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        showNotification('Пожалуйста, войдите в систему, чтобы добавить автомобиль в избранное');
        document.getElementById('login-btn').click();
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex !== -1) {
        // Проверяем, нет ли уже этого автомобиля в избранном
        const carExists = users[userIndex].favorites.includes(carId);
        
        if (carExists) {
            // Удаляем из избранного
            users[userIndex].favorites = users[userIndex].favorites.filter(id => id !== carId);
            showNotification('Автомобиль удален из избранного');
        } else {
            // Добавляем в избранное
            users[userIndex].favorites.push(carId);
            showNotification('Автомобиль добавлен в избранное');
        }
        
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(users[userIndex]));
        
        // Обновляем кнопку избранного
        updateFavoriteButton(carId);
    }
}

// Функция для обновления кнопки избранного
function updateFavoriteButton(carId) {
    const favoriteBtns = document.querySelectorAll(`.favorite-btn[data-car-id="${carId}"]`);
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const isFavorite = currentUser && currentUser.favorites.includes(carId);
    
    favoriteBtns.forEach(btn => {
        if (isFavorite) {
            btn.innerHTML = '<i class="fas fa-heart"></i> В избранном';
            btn.classList.add('active');
        } else {
            btn.innerHTML = '<i class="far fa-heart"></i> В избранное';
            btn.classList.remove('active');
        }
    });
}

// Функция для записи на тест-драйв
function scheduleTestDrive(carId) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        showNotification('Пожалуйста, войдите в систему, чтобы записаться на тест-драйв');
        document.getElementById('login-btn').click();
        return;
    }
    
    const car = cars.find(c => c.id === carId);
    const date = prompt(`Выберите дату для тест-драйва ${car.title} (например, 15.06.2023):`);
    
    if (date) {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        
        if (userIndex !== -1) {
            users[userIndex].testDrives.push({
                carId,
                carTitle: car.title,
                date
            });
            
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(users[userIndex]));
            showNotification(`Вы записаны на тест-драйв ${car.title} на ${date}`);
        }
    }
}