// here logic to display users in page, apply pagination & search
import { fetchAllUsers } from "./api.js";



// main contant section 
const userGrid = document.getElementById('user-grid');

const pageNumbers = document.getElementById('page-numbers');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

const searchButton = searchForm.querySelector('button');


let allUsers = []; //fetched from api
let filteredUsers = []; //users after search

let currentPage = 1;
let pageGroup = 0; // 0-> pages 1-5 dikhega, 1-> pages 6-10 dikhega bottom me...

let isLoading = false; //if req is running, dont run it again


const USERS_PER_PAGE = 10;
const PAGES_PER_GROUP = 5; 

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];


// date - 2004-04-01 -> 01 Apr 2004
function formatBirthDate(birthDate) {
    const [year, month, day] = birthDate.split('-').map(Number);

    return day + ' ' + MONTHS[month - 1] + ' ' + year;
}

// setSearchEnabled, showLoading, showError, showEmptoy funcs handle all 3 api states
function setSearchEnabled(enabled) {
    searchInput.disabled = !enabled;
    searchButton.disabled = !enabled;
}


function showLoading() {
    filteredUsers = [];
    updatePagination(); //loading pe pagination khali kia
    
    userGrid.innerHTML = `
        <div class="state-box">
            <div class="spinner" role="status" aria-label="Loading users">

            </div>

            <p>Loading users...</p>
        </div>`;
}


function showError(message) {
    filteredUsers = [];
    updatePagination();
    userGrid.innerHTML = `
        <div class="state-box">
            <i class="fa-solid fa-circle-exclamation error-icon"></i>
            <h2>Something went wrong</h2>
            <p>${message}</p>
            <button type="button" class="retry-btn">Retry</button>
        </div>
        `;
}


function showEmpty() {
    if(allUsers.length === 0) {
        userGrid.innerHTML = `
            <div class="state-box">
                <i class="fa-solid fa-user-slash empty-icon"></i>
                <h2>No users available</h2>
                <p>There are no users to show right now.<p>
            </div>`;
    } else {
        userGrid.innerHTML = `
            <div class="state-box">
                <i class="fa-solid fa-magnifying-glass empty-icon"></i>
                <h2>No users found</h2>
                <p>No users match your search.</p>

                <button type="button" class="clear-btn">Clear search</button>
            </div>`;
    }
}



// ik user card 
function createUserCard(user) {

    const { firstName, lastName, image, email, phone, birthDate, address, company } = user;
    
    return `
        <article class="user-card">
            <img class="user-photo" src="${image}" alt="${firstName} ${lastName}" />
            <h2 class="user-name">${firstName} ${lastName}</h2>
            <p class="user-job">${company.title}</p>


            <ul class="user-info">
                <li><i class="fa-solid fa-envelope"></i><span><strong>Email:</strong> ${email}</span></li>
                <li><i class="fa-solid fa-phone"></i><span><strong>Phone:</strong> ${phone}</span></li>
                <li><i class="fa-solid fa-cake-candles"></i><span><strong>DOB:</strong> ${formatBirthDate(birthDate)}</span></li>
                <li><i class="fa-solid fa-location-dot"></i><span><strong>Location:</strong> ${address.city}, ${address.country}</span></li>
                <li><i class="fa-solid fa-building"></i><span><strong>Company:</strong> ${company.name}</span></li>
            </ul>
            <!-- (view in detail) will implement later --> 
            <button type="button" class="view-btn"">View in detail</button>
        </article>
    `;

}

// arrows ke beech ke buttons 
function updatePagination() {

    const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);
    const totalGroups = Math.ceil(totalPages / PAGES_PER_GROUP);

    const firstPage = pageGroup * PAGES_PER_GROUP + 1;
    const lastPage = Math.min(firstPage + PAGES_PER_GROUP-1, totalPages);

    pageNumbers.innerHTML = '';

    for(let page = firstPage; page <= lastPage; page++) {
        const pageButton = document.createElement('button');
        pageButton.type = 'button';
        pageButton.className = 'page-btn';
        pageButton.textContent = page;
        pageButton.dataset.page = page;

        if(page === currentPage) {
            pageButton.classList.add('active');
            pageButton.setAttribute('aria-current', 'page');
        }

        pageNumbers.appendChild(pageButton);
    }

    prevButton.disabled = pageGroup <= 0;
    nextButton.disabled = pageGroup >= totalGroups -1;

}

// jis page nimber pe click kia wo page dikhao 
pageNumbers.addEventListener('click', function(event) {
    const pageButton = event.target.closest('.page-btn');
    if(pageButton === null) {
        return;
    }

    currentPage = Number(pageButton.dataset.page);
    showUsers();
});

// page numbers ka group change krna on clicking left/right arrows
prevButton.addEventListener('click', function() {
    pageGroup--;
    updatePagination();
});

nextButton.addEventListener('click', function() {
    pageGroup++;
    updatePagination();
});


// search by name or email 
searchForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const text = searchInput.value.trim().toLowerCase();
    
    filteredUsers = allUsers.filter(function(user) {
        const fullName = (user.firstName + ' ' + user.lastName).toLowerCase();

        return fullName.includes(text) || user.email.toLowerCase().includes(text);
    });

    currentPage = 1; //new search pe 1st page
    pageGroup = 0;
    showUsers();
});


userGrid.addEventListener('click', function(event) {
    // retry btn 
    if(event.target.closest('.retry-btn')) {
        startApp(); //api dubara
    }
    // clear search btn 
    if(event.target.closest('.clear-btn')) {
        searchInput.value = '';
        filteredUsers = allUsers;
        currentPage = 1;
        pageGroup = 0;
        showUsers();
    }
});


// display users of current page 
function showUsers() {

    // page 1 -> 0-9 users, page 2 -> 10-19.. 
    const start = (currentPage - 1) * USERS_PER_PAGE;
    const userOnThisPage = filteredUsers.slice(start, start + USERS_PER_PAGE);

    if(userOnThisPage.length === 0) {
        showEmpty();
    } else {
        userGrid.innerHTML = userOnThisPage.map(createUserCard).join('');
    }

    updatePagination();
    
}

// load users when page opens 
async function startApp() {
    if(isLoading) {
        return; //first req is running...
    }

    isLoading = true;
    setSearchEnabled(false);
    showLoading();
    // userGrid.innerHTML = '<p class="message">Loading users...</p>';

    try{
        allUsers = await fetchAllUsers();
        filteredUsers = allUsers; //shuru me koi fitler ni
        currentPage = 1;
        pageGroup = 0;
        showUsers(); 
        setSearchEnabled(true);

    } catch (error) {
        console.log(error);
        showError(error.message);
 
        // userGrid.innerHTML = '<p class="message">Failed to load users. Please try again</p>';
    } finally {
        isLoading = false;
    }

}

startApp(); 
