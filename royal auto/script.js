const cars = [
    {
        id: 1,
        title: "2025 Cadillac Escalade",
        price: "",
        description: "25,000,000",
        engine: "6.0L 420 л.с",
        hp: "Цвет - Черный",
        acceleration: "Пробег - 64км",
        images: [
            "images/cars/cad.jpg",
            "images/cars/cad1.jpg",
            "images/cars/cad2.jpg",
            "images/cars/cad3.jpg"  
        ]
    },
    {
        id: 2,
        title: "2022 Mercedes-Benz Maybach S-Класс",
        price: "",
        description: "37,000,000",
        engine: "6.0L 612 л.с",
        hp: "Цвет - Серый",
        acceleration: "Пробег - 1120км",
        images: [
            "images/cars/mer.jpg",
            "images/cars/mer1.jpg",
            "images/cars/mer2.jpg",
            "images/cars/mer3.jpg"
        ]
    },
    {
        id: 3,
        title: "2023 Mercedes-Benz G-Класс AMG",
        price: "",
        description: "59,500,000",
        engine: "4.0L 585 л.с",
        hp: "Цвет - Черный",
        acceleration: "Пробег - 345км",
        images: [
            "images/cars/g63.jpg",
            "images/cars/g631.jpg",
            "images/cars/g632.jpg",
            "images/cars/g633.jpg"
        ]
    },
    {
        id: 4,
        title: "2024 Audi RS Q8",
        price: "",
        description: "23,750,000",
        engine: "4.0L  640 л.с",
        hp: "Цвет - Черный",
        acceleration: "Пробег - 85км",
        images: [
            "images/cars/q8.jpg",
            "images/cars/q82.jpg",
            "images/cars/q83.jpg",
            "images/cars/q81.jpg"
        ]
    },
     {
        id: 5,
        title: "2023 BMW X5 M",
        price: "",
        description: "16,650,000",
        engine: "4.4L  625 л.с",
        hp: "Цвет - Черный",
        acceleration: "Пробег - 33,285км",
        images: [
            "images/cars/5.jpg",
            "images/cars/51.jpg",
            "images/cars/52.jpg",
            "images/cars/53.jpg"
        ]
    },
     {
        id: 6,
        title: "2022 Tesla Model S",
        price: "",
        description: "8,950,000",
        engine: "Электро  1020 л.с",
        hp: "Цвет - Красный",
        acceleration: "Пробег - 2085км",
        images: [
            "images/cars/t.jpg",
            "images/cars/t1.jpg",
            "images/cars/t2.jpg",
            "images/cars/t3.jpg"
        ]
    }
];


// Отладочная информация
console.log('Total cars:', cars.length);
cars.forEach(car => {
    console.log(`Car ${car.id} images:`, car.images);
});

// ЕДИНСТВЕННЫЙ обработчик DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    const carsContainer = document.getElementById('cars-container');
    
    if (!carsContainer) {
        console.error('Не найден контейнер для автомобилей!');
        return;
    }

    // Очищаем контейнер перед добавлением (на случай дублирования)
    carsContainer.innerHTML = '';
    
    // Добавляем автомобили
    cars.forEach(car => {
        if (!car.images || car.images.length === 0) {
            console.warn(`У автомобиля ${car.title} нет изображений!`);
            return;
        }
        
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <div class="car-image">
                <img src="${car.images[0]}" alt="${car.title}" onerror="this.src='images/default-car.jpg'">
            </div>
            <div class="car-info">
                <h3>${car.title}</h3>
                <p class="car-price">${car.price}</p>
                <div class="car-specs">
                    <span><i class="fas fa-tachometer-alt"></i> ${car.engine}</span>
                    <span><i class="fas fa-bolt"></i> ${car.hp}</span>
                </div>
                <a href="#" class="view-details" data-car-id="${car.id}">Подробнее</a>
            </div>
        `;
        carsContainer.appendChild(carCard);
    });
    
    // Настраиваем модальное окно
    setupCarModal();
});

// Код модального окна (без изменений)
function setupCarModal() {
    // ... (оставьте ваш существующий код без изменений) ...
}

// Загрузка автомобилей на страницу
document.addEventListener('', function() {
    const carsContainer = document.getElementById('cars-container');
    
    cars.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <div class="car-image">
                <img src="${car.images[0]}" alt="${car.title}">
            </div>
            <div class="car-info">
                <h3>${car.title}</h3>
                <p class="car-price">${car.price}</p>
                <div class="car-specs">
                    <span><i class="fas fa-tachometer-alt"></i> ${car.engine}</span>
                    <span><i class="fas fa-bolt"></i> ${car.hp}</span>
                </div>
                <a href="#" class="view-details" data-car-id="${car.id}">Подробнее</a>
            </div>
        `;
        carsContainer.appendChild(carCard);
    });
    
    // Обработчики для модального окна автомобиля
    setupCarModal();
});

// Настройка модального окна автомобиля
function setupCarModal() {
    const carModal = document.getElementById('car-modal');
    const carDetailsLinks = document.querySelectorAll('.view-details');
    const closeBtn = carModal.querySelector('.close');
    const prevBtn = carModal.querySelector('.prev-btn');
    const nextBtn = carModal.querySelector('.next-btn');
    
    let currentCar = null;
    let currentImageIndex = 0;
    
    // Открытие модального окна при клике на "Подробнее"
    carDetailsLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const carId = parseInt(this.getAttribute('data-car-id'));
            currentCar = cars.find(car => car.id === carId);
            
            if (currentCar) {
                currentImageIndex = 0;
                updateCarModal();
                carModal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Закрытие модального окна
    closeBtn.addEventListener('click', function() {
        carModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Клик вне модального окна
    window.addEventListener('click', function(e) {
        if (e.target === carModal) {
            carModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Переключение изображений
    prevBtn.addEventListener('click', function() {
        if (currentCar) {
            currentImageIndex = (currentImageIndex - 1 + currentCar.images.length) % currentCar.images.length;
            updateCarModal();
        }
    });
    
    nextBtn.addEventListener('click', function() {
        if (currentCar) {
            currentImageIndex = (currentImageIndex + 1) % currentCar.images.length;
            updateCarModal();
        }
    });
    
    // Обновление содержимого модального окна
   function updateCarModal() {
        if (!currentCar) return;
        
        const mainImage = document.getElementById('main-car-image');
        const thumbnailsContainer = document.getElementById('thumbnails-container');
        const carTitle = document.getElementById('car-title');
        const carPrice = document.getElementById('car-price');
        const carDescription = document.getElementById('car-description');
        const carEngine = document.getElementById('car-engine');
        const carHp = document.getElementById('car-hp');
        const carAcceleration = document.getElementById('car-acceleration');
        
        // Установка основного изображения
        mainImage.src = currentCar.images[currentImageIndex];
        mainImage.alt = currentCar.title;
        
        // Очистка и создание миниатюр
        thumbnailsContainer.innerHTML = '';
        currentCar.images.forEach((image, index) => {
            const thumbnail = document.createElement('div');
            thumbnail.className = `thumbnail ${index === currentImageIndex ? 'active' : ''}`;
            thumbnail.innerHTML = `<img src="${image}" alt="${currentCar.title}">`;
            thumbnail.addEventListener('click', function() {
                currentImageIndex = index;
                updateCarModal();
            });
            thumbnailsContainer.appendChild(thumbnail);
        });
        
        // Установка информации об автомобиле
        carTitle.textContent = currentCar.title;
        carPrice.textContent = currentCar.price;
        carDescription.textContent = currentCar.description;
        carEngine.textContent = currentCar.engine;
        carHp.textContent = currentCar.hp;
        carAcceleration.textContent = currentCar.acceleration;
    } // <-- Добавлена закрывающая скобка для updateCarModal()
} // <-- Добавлена закрывающая скобка для setupCarModal()
    