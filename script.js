document.addEventListener('DOMContentLoaded', () => {

    const button = document.getElementById('fetchUserButton');
    const container = document.getElementById('user-list-container');
    
    button.addEventListener('click', () => {
        
        button.textContent = 'Завантаження...';
        button.disabled = true;
        container.innerHTML = ''; 
        fetch('https://randomuser.me/api?results=5')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Помилка мережі: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                const users = data.results;

                users.forEach(user => {
                    const pictureUrl = user.picture.large;
                    const country = user.location.country;
                    const email = user.email;
                    const phone = user.phone;
                    const coordinates = `${user.location.coordinates.latitude}, ${user.location.coordinates.longitude}`;

                    const card = document.createElement('div');
                    card.className = 'user-card'; 

                    card.innerHTML = `
                        <img src="${pictureUrl}" alt="Фото користувача">
                        <p><strong>Країна:</strong> ${country}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Телефон:</strong> ${phone}</p>
                        <p><strong>Координати:</strong> ${coordinates}</p>
                    `;
                    container.appendChild(card);
                });
            })
            .catch(error => {
                console.error('Виникла помилка під час запиту:', error);
                alert('Не вдалося завантажити дані. Будь ласка, спробуйте пізніше.');
            })
            .finally(() => {
                button.textContent = 'Отримати нових користувачів';
                button.disabled = false;
            });
    });

});