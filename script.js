const form = document.getElementById('contact-form');
const list = document.getElementById('contact-list');
const loader = document.getElementById('loading');
const nameSuggestions = document.getElementById('name-suggestions');
const lastnameSuggestions = document.getElementById('lastname-suggestions');
const phoneSuggestions = document.getElementById('phone-suggestions');
const citySuggestions = document.getElementById('city-suggestions');
const addressSuggestions = document.getElementById('address-suggestions');

let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
let editIndex = null;

const renderSuggestions = (field, suggestionsElement) => {
    const uniqueValues = [...new Set(contacts.map((c) => c[field].trim()).filter(Boolean))];
    suggestionsElement.innerHTML = '';

    uniqueValues.forEach((value) => {
        const option = document.createElement('option');
        option.value = value;
        suggestionsElement.appendChild(option);
    });
};

const renderAllSuggestions = () => {
    renderSuggestions('name', nameSuggestions);
    renderSuggestions('lastname', lastnameSuggestions);
    renderSuggestions('phone', phoneSuggestions);
    renderSuggestions('city', citySuggestions);
    renderSuggestions('address', addressSuggestions);
};

const render = () => {
    list.innerHTML = '';

    contacts.forEach((c, index) => {
        const div = document.createElement('div');
        div.className = 'contact-card';

        const genderIcon = c.gender === 'Female' ? '👩‍💼' : '👨‍💼';

        div.innerHTML = `
            <div class="contact-info">
                <span>${genderIcon} ${c.name} ${c.lastname} - ${c.city}</span>
            </div>
            <div class="actions">
                <span class="icon-btn" onclick="editContact(${index})" aria-label="Editar contacto"><i class="bi bi-pencil-square"></i></span>
                <span class="icon-btn" onclick="deleteContact(${index})" aria-label="Eliminar contacto"><i class="bi bi-trash3"></i></span>
            </div>
        `;

        list.appendChild(div);
    });
};

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const lastname = document.getElementById('lastname').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const city = document.getElementById('city').value.trim();
    const address = document.getElementById('address').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked')?.value;

    if (!name || !lastname || !phone || !city || !address || !gender) {
        alert('Todos los campos son obligatorios');
        return;
    }

    const newContact = {
        name: name,
        lastname: lastname,
        phone: phone,
        city: city,
        address: address,
        gender: gender
    };

    loader.classList.remove('hidden');

    setTimeout(() => {
        if (editIndex !== null) {
            contacts[editIndex] = newContact;
            editIndex = null;
            document.getElementById('btn-action').textContent = 'ADD';
        } else {
            contacts.push(newContact);
        }

        localStorage.setItem('contacts', JSON.stringify(contacts));
        render();
        renderAllSuggestions();
        form.reset();
        loader.classList.add('hidden');
    }, 1000);
});

window.deleteContact = (index) => {
    contacts.splice(index, 1);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    render();
    renderAllSuggestions();
};

window.editContact = (index) => {
    const c = contacts[index];

    document.getElementById('name').value = c.name;
    document.getElementById('lastname').value = c.lastname;
    document.getElementById('phone').value = c.phone;
    document.getElementById('city').value = c.city;
    document.getElementById('address').value = c.address;
    document.querySelector(`input[name="gender"][value="${c.gender}"]`).checked = true;

    editIndex = index;
    document.getElementById('btn-action').textContent = 'UPDATE';
};

render();
renderAllSuggestions();
