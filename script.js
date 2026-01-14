// Handle image upload
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const profileImage = document.getElementById('profileImage');
            profileImage.src = e.target.result;
            // Save to localStorage
            localStorage.setItem('profileImage', e.target.result);
        };
        reader.readAsDataURL(file);
    }
}

// Load saved image on page load
window.addEventListener('DOMContentLoaded', function() {
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
        document.getElementById('profileImage').src = savedImage;
    }
});

// Handle About Me form submission
const aboutForm = document.getElementById('aboutForm');
const displayInfo = document.getElementById('displayInfo');
const infoForm = document.querySelector('.info-form');

aboutForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // Save to localStorage
    const userInfo = {
        name: name,
        email: email,
        phone: phone,
        message: message
    };
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    
    // Display the information
    displayUserInfo(userInfo);
    
    // Hide form and show display
    infoForm.style.display = 'none';
    displayInfo.style.display = 'block';
});

// Display user information
function displayUserInfo(info) {
    document.getElementById('displayName').textContent = info.name;
    document.getElementById('displayEmail').textContent = info.email;
    document.getElementById('displayPhone').textContent = info.phone;
    document.getElementById('displayMessage').textContent = info.message;
}

// Edit information function
function editInfo() {
    displayInfo.style.display = 'none';
    infoForm.style.display = 'block';
    
    // Load saved info into form
    const savedInfo = localStorage.getItem('userInfo');
    if (savedInfo) {
        const info = JSON.parse(savedInfo);
        document.getElementById('name').value = info.name;
        document.getElementById('email').value = info.email;
        document.getElementById('phone').value = info.phone;
        document.getElementById('message').value = info.message;
    }
}

// Load saved information on page load
window.addEventListener('DOMContentLoaded', function() {
    const savedInfo = localStorage.getItem('userInfo');
    if (savedInfo) {
        const info = JSON.parse(savedInfo);
        displayUserInfo(info);
        infoForm.style.display = 'none';
        displayInfo.style.display = 'block';
    }
});

// Handle Services form submission
const serviceForm = document.getElementById('serviceForm');
const servicesList = document.getElementById('servicesList');

// Load saved services on page load
window.addEventListener('DOMContentLoaded', function() {
    const savedServices = localStorage.getItem('services');
    if (savedServices) {
        const services = JSON.parse(savedServices);
        services.forEach(service => {
            addServiceToList(service);
        });
    }
});

serviceForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const serviceInput = document.getElementById('serviceInput');
    const serviceName = serviceInput.value.trim();
    
    if (serviceName) {
        addServiceToList(serviceName);
        saveServices();
        serviceInput.value = '';
    }
});

// Add service to list
function addServiceToList(serviceName) {
    const li = document.createElement('li');
    li.textContent = serviceName;
    
    // Add remove button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';
    removeBtn.onclick = function() {
        li.remove();
        saveServices();
    };
    
    li.appendChild(removeBtn);
    servicesList.appendChild(li);
}

// Save services to localStorage
function saveServices() {
    const services = [];
    const listItems = servicesList.querySelectorAll('li');
    listItems.forEach(li => {
        const serviceName = li.childNodes[0].textContent.trim();
        services.push(serviceName);
    });
    localStorage.setItem('services', JSON.stringify(services));
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


