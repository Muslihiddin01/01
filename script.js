
const places = [
    {
        id: 1,
        name: "Швейцария",
        city: "Интерлакен",
        category: "europe",
        description: "Швейцария известна своими Альпами, озёрами и красивой природой.",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800"
    },
    {
        id: 2,
        name: "Франция",
        city: "Париж",
        category: "europe",
        description: "Париж — город романтики, искусства и знаменитой Эйфелевой башни.",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800"
    },
    {
        id: 3,
        name: "Япония",
        city: "Токио",
        category: "asia",
        description: "Япония сочетает современные технологии, древнюю культуру и красивые традиции.",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800"
    },
    {
        id: 4,
        name: "Италия",
        city: "Рим",
        category: "europe",
        description: "Италия славится архитектурой, историей и древним Римом.",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800"
    },
    {
        id: 5,
        name: "Таиланд",
        city: "Пхукет",
        category: "asia",
        description: "Тропические пляжи, острова и удивительная природа.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800"
    },
    {
        id: 6,
        name: "США",
        city: "Нью-Йорк",
        category: "america",
        description: "Нью-Йорк — большой мегаполис с небоскрёбами и знаменитыми достопримечательностями.",
        image: "https://images.unsplash.com/photo-1490644658840-3f2e3f8c5625?w=800"
    }
];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let currentCategory = "all";
let favoritesOnly = false;
let authMode = "register";

const cards = document.getElementById("cards");
const searchInput = document.getElementById("searchInput");

// Отображение стран

function renderPlaces() {
    const query = searchInput.value.toLowerCase().trim();

    let filtered = places.filter(place => {
        const matchesSearch =
            place.name.toLowerCase().includes(query) ||
            place.city.toLowerCase().includes(query);

        const matchesCategory =
            currentCategory === "all" ||
            place.category === currentCategory;

        const matchesFavorite =
            !favoritesOnly || favorites.includes(place.id);

        return matchesSearch && matchesCategory && matchesFavorite;
    });

    cards.innerHTML = "";

    document.getElementById("favoriteCount").textContent =
        favorites.length;

    if (filtered.length === 0) {
        cards.innerHTML = "<p>Ничего не найдено.</p>";
        return;
    }

    filtered.forEach(place => {
        const isFavorite = favorites.includes(place.id);

        const card = document.createElement("article");
        card.className = "card";

        card.innerHTML = `
            <img src="${place.image}" alt="${place.name}">
            <div class="card-info">
                <h3>${place.name}</h3>
                <p>📍 ${place.city}</p>
                <div class="card-bottom">
                    <button class="details-btn"
                        onclick="showDetails(${place.id})">
                        Подробнее
                    </button>
                    <button class="favorite ${isFavorite ? "active" : ""}"
                        onclick="toggleFavorite(${place.id})"
                        aria-label="Избранное">
                        ♥
                    </button>
                </div>
            </div>
        `;

        cards.appendChild(card);
    });
}

// Поиск

function searchPlaces() {
    favoritesOnly = false;
    renderPlaces();
}

searchInput.addEventListener("input", searchPlaces);

// Фильтр

function filterPlaces(category) {
    currentCategory = category;
    favoritesOnly = false;
    renderPlaces();
}

// Избранное

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    renderPlaces();
}

function showFavorites() {
    favoritesOnly = true;
    currentCategory = "all";
    searchInput.value = "";
    renderPlaces();
}

// Подробности

function showDetails(id) {
    const place = places.find(item => item.id === id);

    if (!place) return;

    document.getElementById("detailsContent").innerHTML = `
        <h2>${place.name}</h2>
        <img src="${place.image}" alt="${place.name}">
        <p><strong>Город:</strong> ${place.city}</p>
        <p>${place.description}</p>
        <button class="submit-btn"
            onclick="toggleFavorite(${place.id}); closeDetails();">
            Добавить / убрать из избранного
        </button>
    `;

    document.getElementById("detailsModal").style.display = "flex";
}

function closeDetails() {
    document.getElementById("detailsModal").style.display = "none";
}

// Авторизация

function openAuth() {
    document.getElementById("authModal").style.display = "flex";
    authMode = "register";
    updateAuthForm();
}

function closeModal() {
    document.getElementById("authModal").style.display = "none";
}

function switchAuth() {
    authMode = authMode === "register" ? "login" : "register";
    updateAuthForm();
}

function updateAuthForm() {
    const isRegister = authMode === "register";

    document.getElementById("authTitle").textContent =
        isRegister ? "Регистрация" : "Вход";

    document.getElementById("authName").hidden = !isRegister;

    document.getElementById("authSwitchText").textContent =
        isRegister ? "Уже есть аккаунт?" : "Нет аккаунта?";

    document.getElementById("authSwitch").textContent =
        isRegister ? "Войти" : "Регистрация";

    document.getElementById("authMessage").textContent = "";
}

function handleAuth() {
    const name = document.getElementById("authName").value.trim();
    const email = document.getElementById("authEmail").value.trim().toLowerCase();
    const password = document.getElementById("authPassword").value;

    const message = document.getElementById("authMessage");

    if (!email || !password || (authMode === "register" && !name)) {
        message.textContent = "Заполните все обязательные поля.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.textContent = "Введите правильный email.";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Пароль должен содержать минимум 6 символов.";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (authMode === "register") {
        if (users.some(user => user.email === email)) {
            message.textContent = "Этот email уже зарегистрирован.";
            return;
        }

        users.push({ name, email, password });

        localStorage.setItem("users", JSON.stringify(users));

        loginUser({ name, email });

    } else {
        const user = users.find(
            user => user.email === email && user.password === password
        );

        if (!user) {
            message.textContent = "Неверный email или пароль.";
            return;
        }

        loginUser(user);
    }
}

function loginUser(user) {
    localStorage.setItem("currentUser", JSON.stringify({
        name: user.name,
        email: user.email
    }));

    closeModal();
    updateUser();
}

function updateUser() {
    const user = JSON.parse(localStorage.getItem("currentUser"));

    document.getElementById("userName").textContent =
        user ? "Привет, " + user.name : "";

    document.getElementById("loginBtn").hidden = !!user;
    document.getElementById("logoutBtn").hidden = !user;
}

function logout() {
    localStorage.removeItem("currentUser");
    updateUser();
}

// Закрытие окон по клику снаружи

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});

// Запуск

updateUser();
renderPlaces();
