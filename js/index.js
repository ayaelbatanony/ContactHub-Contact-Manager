var imageInput = document.getElementById("contactImage");
var nameInput = document.getElementById("contactName");
var phoneInput = document.getElementById("contactPhone");
var emailInput = document.getElementById("contactEmail");
var addressInput = document.getElementById("contactAddress");
var groupInput = document.getElementById("contactGroup");
var noteInput = document.getElementById("contactNotes");
var isFavorite = document.getElementById("contactFavorite");
var isEmergency = document.getElementById("contactEmergency");
var saveContactBtn = document.getElementById("saveBtn");
var updateContactBtn = document.getElementById("editBtn");

var contactsData = [];
var currentIndex;
var searchInput = document.getElementById("searchInput");
var regex = {
  contactName: { value: /^[a-zA-Z\s]{2,50}$/, isValid: false },
  contactPhone: { value: /^01[0125][0-9]{8}$/, isValid: false },
  contactEmail: {
    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    isValid: false,
  },
};

if (localStorage.getItem("contacts") != null) {
  contactsData = JSON.parse(localStorage.getItem("contacts"));
  displayContacts();
} else {
  document.getElementById("contactsList").innerHTML =
    `<div class="col-12 text-center" id="no-contacts">
         <div class="mx-auto mb-3 rounded-4 d-flex align-items-center justify-content-center"><i class="fa fa-address-book"></i></div>
         <p class="fw-medium m-0">No contacts found</p>
         <p class="fs-875 mt-1">Click "Add Contact" to get started</p>
</div>`;
  document.getElementById("favoritesList").innerHTML =
    `<p class="text-center fs-875 " id="no-fv">No favorites yet</p>`;
  document.getElementById("emergencyList").innerHTML =
    `<p class="text-center fs-875 " id="no-fv">No favorites yet</p>`;
}

// Add Function
function addNewContact() {
  currentIndex = null;
  var contactInfo = {
    image: imageInput.files[0]?.name,
    fullName: nameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: noteInput.value,
    isFav: isFavorite.checked,
    isEmerg: isEmergency.checked,
  };
  contactsData.push(contactInfo);
  localStorage.setItem("contacts", JSON.stringify(contactsData));
  displayContacts();
  closeModal();
  Swal.fire({
    title: "Added!",
    text: "Contact has been added successfully",
    icon: "success",
    showConfirmButton: false,
    timer: 1500,
  });
  updateContactBtn.classList.add("d-none");
  saveContactBtn.classList.remove("d-block");
  clearModalData();
}

// Clear Function
function clearModalData() {
  nameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  noteInput.value = "";
  isFavorite.checked = false;
  isEmergency.checked = false;
  imageInput.value = "";
  document.getElementById("modalLabel").innerHTML = "Add New Contact";
  nameInput.classList.remove("is-invalid");
  nameInput.nextElementSibling.classList.add("d-none");
  phoneInput.classList.remove("is-invalid");
  phoneInput.nextElementSibling.classList.add("d-none");
  emailInput.classList.remove("is-invalid");
  emailInput.nextElementSibling.classList.add("d-none");
}

// Close Modal Function
function closeModal() {
  var myModalEl = document.getElementById("modal");
  var modal = bootstrap.Modal.getInstance(myModalEl);
  modal.hide();
}

// Add And Delete Form Emergency
function contactEmergencyFun(index) {
  if (contactsData[index].isEmerg) {
    contactsData[index].isEmerg = false;
  } else {
    contactsData[index].isEmerg = true;
  }
  localStorage.setItem("contacts", JSON.stringify(contactsData));
  displayContacts();
}
// Add And Delete Form Favorite
function contactFavoriteFun(index) {
  if (contactsData[index].isFav) {
    contactsData[index].isFav = false;
  } else {
    contactsData[index].isFav = true;
  }
  localStorage.setItem("contacts", JSON.stringify(contactsData));
  displayContacts();
}

// Display Function
function displayContacts() {
  var allContacts = ``;
  var favContacts = ``;
  var emergContacts = ``;
  var contactcount = 0;
  var favCount = 0;
  var emergCount = 0;
  if (contactsData.length == 0) {
    allContacts = `<div class="col-12 text-center" id="no-contacts">
                      <div class="mx-auto mb-3 rounded-4 d-flex align-items-center justify-content-center"><i class="fa fa-address-book"></i></div>
                      <p class="fw-medium m-0">No contacts found</p>
                      <p class="fs-875 mt-1">Click "Add Contact" to get started</p>
                    </div>`;
    favContacts = `<p class="text-center fs-875 " id="no-fv">No favorites yet</p>`;
    emergContacts = `<p class="text-center fs-875" id="#no-emrg">No emergency contacts</p>`;
    document.getElementById("contactsCount").textContent = "0";
    document.getElementById("totalContacts").textContent = "0";
    document.getElementById("favoritesCount").textContent = "0";
    document.getElementById("emergencyCount").textContent = "0";
    document.getElementById("contactsList").innerHTML = allContacts;
    document.getElementById("favoritesList").innerHTML = favContacts;
    document.getElementById("emergencyList").innerHTML = emergContacts;
    return;
  }
  for (var i = 0; i < contactsData.length; i++) {
    var { name, color } = backgroundColor(contactsData[i].fullName);
    if (contactsData[i].isFav) {
      favCount++;
      favContacts += ` <div class="d-flex align-items-center gap-3 p-2 " id="favCard"> 
                                <div class="flex-shrink-0">
                                    <div class="contact-photo-FV fs-875 overflow-hidden position-relative text-white d-flex align-items-center justify-content-center fw-semibold"
                                     style="background: ${contactsData[i].image && contactsData[i].image.length > 0 ? "white" : color}">
                                     ${
                                       contactsData[i].image
                                         ? `<img src="./images/${contactsData[i].image}" alt="${contactsData[i].fullName}"
                                            class="w-100 h-100 object-fit-cover position-absolute top-0 start-0">`
                                         : `<span class="z-0">${name}</span>`
                                     }
                                    </div>
                                </div>
                                <div class="flex-grow-1" >
                                    <h4 class="fw-medium fs-875 truncate m-0">${contactsData[i].fullName}</h4>
                                    <p class="fs-75  truncate m-0">${contactsData[i].phone}</p>
                                </div>
                                <a href="tel:${contactsData[i].phone}"
                                    class="flex-shrink-0  rounded-3  d-flex align-items-center justify-content-center ">
                                    <i class="fs-75 fa fa-phone"></i>
                                </a>
                        </div> `;
    }
    if (contactsData[i].isEmerg) {
      emergCount++;
      emergContacts += `<div class="d-flex align-items-center gap-3 p-2 " id="emerCard">
                                <div class="flex-shrink-0">
                                    <div class="contact-photo-Em fs-875 overflow-hidden position-relative text-white d-flex align-items-center justify-content-center fw-semibold"
                                    style="background: ${contactsData[i].image && contactsData[i].image.length > 0 ? "white" : color}">
                                     ${
                                       contactsData[i].image
                                         ? `<img src="./images/${contactsData[i].image}" alt="${contactsData[i].fullName}"
                                            class="w-100 h-100 object-fit-cover position-absolute top-0 start-0">`
                                         : `<span class="z-0">${name}</span>`
                                     }
                                    </div>
                                </div>
                                <div class="flex-grow-1">
                                    <h4 class="fw-medium fs-875 truncate m-0">${contactsData[i].fullName}</h4>
                                    <p class="fs-75  truncate m-0">${contactsData[i].phone}</p>
                                </div>
                                <a href="tel:${contactsData[i].phone}"
                                    class="flex-shrink-0  rounded-3  d-flex align-items-center justify-content-center ">
                                    <i class="fs-75 fa fa-phone"></i>
                                </a>
                            </div>  `;
    }
    allContacts += `<div class="col-12 col-sm-6">
                            <div class="contact-card  bg-white  h-100   overflow-hidden d-flex flex-column">
                                <div class="card-body p-4 pb-3 flex-grow-1">
                                    <div class="d-flex align-items-start gap-3">
                                        <div class="position-relative flex-shrink-0">
                                            <div class="contact-photo-contain fs-1-125 overflow-hidden position-relative text-white d-flex align-items-center justify-content-center rounded-4 fw-semibold"
                                            style="background: ${contactsData[i].image && contactsData[i].image.length > 0 ? "white" : color}">
                                              ${
                                                contactsData[i].image
                                                  ? `<img src="./images/${contactsData[i].image}" alt="${contactsData[i].fullName}"
                                                class="w-100 h-100 object-fit-cover position-absolute top-0 start-0">`
                                                  : `<span class="z-0">${name}</span>`
                                              }
                                            </div>
                                        ${
                                          contactsData[i].isFav
                                            ? `<div id="Favorites-flag"
                                                class="position-absolute text-white  rounded-circle d-flex align-items-center justify-content-center">
                                                <i class="fa fa-star"></i>
                                            </div>`
                                            : ""
                                        } 
                                        ${
                                          contactsData[i].isEmerg
                                            ? `<div id="Emergency-flag"
                                                class="position-absolute text-white rounded-circle d-flex align-items-center justify-content-center">
                                                <i class="fa fa-heart-pulse"></i>
                                            </div>`
                                            : ""
                                        }
                                        </div>
                                        <div class="flex-grow-1 pt-1">
                                            <h3 class="fw-semibold fs-6 text-truncate">${contactsData[i].fullName}</h3>
                                            <div class="contact-Cinfo-call d-flex align-items-center gap-2 mt-1">
                                                <div
                                                    class=" rounded-2 d-flex align-items-center justify-content-center">
                                                    <i class="fa fa-phone"></i>
                                                </div>
                                                <span class="fs-875 text-truncate">${contactsData[i].phone}</span>
                                            </div>
                                        </div>
                                    </div>
                                     <div class="mt-3">
                                     ${
                                       contactsData[i].email != ""
                                         ? `  <div class="contact-Cinfo-email d-flex align-items-center gap-2 mb-3">
                                            <div class="rounded-2 d-flex align-items-center justify-content-center">
                                                <i class="fa fa-envelope"></i>
                                            </div>
                                            <span class="fs-875 text-truncate">${contactsData[i].email}</span>
                                        </div>`
                                         : " "
                                     }
                                     ${
                                       contactsData[i].address != ""
                                         ? ` <div class="contact-Cinfo-adress d-flex align-items-center gap-2 mt-3">
                                            <div class=" rounded-2 d-flex align-items-center justify-content-center">
                                                <i class="fa fa-location-dot "></i>
                                            </div>
                                            <span class="fs-875 text-truncate">${contactsData[i].address}</span>
                                        </div> `
                                         : ""
                                     }
                                    </div>
                                    <div class="categery-flags  d-flex flex-wrap gap-2 mt-3">
                                    ${
                                      contactsData[i].group == "family"
                                        ? `<span class="px-2 py-1  rounded-2  fw-medium " style="background-color:#dbeafe ;color: #1447e6;">Family</span>`
                                        : contactsData[i].group == "friends"
                                          ? `<span class="px-2 py-1  rounded-2  fw-medium " style="background-color:#dcfce7 ;color: #008236;">Friends</span>`
                                          : contactsData[i].group == "work"
                                            ? `<span class="px-2 py-1  rounded-2  fw-medium " style="background-color:#f3e8ff ;color: #8200db;">Work</span>`
                                            : contactsData[i].group == "school"
                                              ? `<span class="px-2 py-1  rounded-2  fw-medium " style="background-color:#fef3c6 ;color: #bb4d00;">School</span>`
                                              : contactsData[i].group == "other"
                                                ? `<span class="px-2 py-1  rounded-2  fw-medium " style="background-color:#f6f3f4 ;color: #364153;">Other</span>`
                                                : ""
                                    }
                                        <span class="px-2 py-1  rounded-2 fw-medium  emergency-category ${contactsData[i].isEmerg ? "d-block" : "d-none"}">
                                        <i class="fa fa-heart-pulse me-1"></i>Emergency</span>
                                    </div>
                                </div>
                                <div
                                    class="footer-card  px-4 py-3 d-flex align-items-center justify-content-between mt-auto">
                                    <div class="d-flex align-items-center gap-2">
                                        <a id="footer-phone" href="tel:${contactsData[i].phone}"
                                            class="rounded-3  d-flex align-items-center justify-content-center"
                                            title="Call">
                                            <i class="fs-875 fa fa-phone"></i>
                                        </a>
                                        <a id="footer-email" href="mailto:${contactsData[i].email}"
                                            class="rounded-3 d-flex align-items-center justify-content-center"
                                            title="Email">
                                            <i class="fs-875 fa fa-envelope"></i>
                                        </a>
                                    </div>
                                    <div class="d-flex align-items-center gap-2 ">
                                        <button onclick="contactFavoriteFun(${i})"
                                            class=" rounded-3  d-flex align-items-center justify-content-center footer-addFV  ${contactsData[i].isFav ? "active-favourite" : ""}"
                                            title="Favorite">
                                            ${contactsData[i].isFav ? `<i class="fa-solid fa-star"></i>` : `<i class="fa-regular fa-star"></i>`}
                                        </button>
                                        <button  onclick="contactEmergencyFun(${i})"
                                            class="  rounded-3  d-flex align-items-center justify-content-center footer-addEM  ${contactsData[i].isEmerg ? "active-emergency" : ""}"
                                            title="Emergency">
                                            ${contactsData[i].isEmerg ? `<i class="fa fa-heart-pulse"></i>` : `<i class="fa-regular fa-heart"></i>`}
                                        </button>
                                        <button id="footer-editContact"
                                            onclick="editContactData(${i})"
                                            class=" rounded-3 d-flex align-items-center justify-content-center"
                                            title="Edit" data-bs-toggle="modal" data-bs-target="#modal">
                                            <i class="fs-875 fa fa-pen"></i>
                                        </button>
                                        <button id="footer-deleteContact"
                                            onclick="deleteContact(${i})"
                                            class=" rounded-3  d-flex align-items-center justify-content-center"
                                            title="Delete">
                                            <i class="fs-875 fa fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div> `;
  }
  document.getElementById("contactsList").innerHTML = allContacts;
  document.getElementById("contactsCount").innerHTML = contactsData.length;
  document.getElementById("totalContacts").innerHTML = contactsData.length;
  document.getElementById("favoritesCount").innerHTML = favCount;
  document.getElementById("emergencyCount").innerHTML = emergCount;
  document.getElementById("favoritesList").innerHTML =
    favContacts ||
    `<p class="text-center fs-875 " id="no-fv">No favorites yet</p>`;
  document.getElementById("emergencyList").innerHTML =
    emergContacts ||
    `<p class="text-center fs-875 " id="no-fv">No favorites yet</p>`;
}

// Delete Function
function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete (${contactsData[index].fullName})? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactsData.splice(index, 1);
      localStorage.setItem("contacts", JSON.stringify(contactsData));
      displayContacts();
      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
      if (searchInput.value !== "") {
        searchInput.value = "";
      }
    }
  });
}
//  Edit Function
function editContactData(index) {
  currentIndex = index;
  imageInput.value = null;
  nameInput.value = contactsData[index].fullName;
  phoneInput.value = contactsData[index].phone;
  emailInput.value = contactsData[index].email;
  addressInput.value = contactsData[index].address;
  groupInput.value = contactsData[index].group;
  noteInput.value = contactsData[index].notes;
  isFavorite.checked = contactsData[index].isFav;
  isEmergency.checked = contactsData[index].isEmerg;
  updateContactBtn.classList.remove("d-none");
  saveContactBtn.classList.add("d-none");
  document.getElementById("modalLabel").innerHTML = "Edit Contact";
  regex.contactName.isValid = true;
  regex.contactPhone.isValid = true;
  regex.contactEmail.isValid = true;
}

function editContact() {
  for (var i = 0; i < contactsData.length; i++) {
    if (i == currentIndex) {
      ((contactsData[currentIndex].image = imageInput.files[0]?.name),
        (contactsData[currentIndex].fullName = nameInput.value));
      contactsData[currentIndex].phone = phoneInput.value;
      contactsData[currentIndex].email = emailInput.value;
      contactsData[currentIndex].address = addressInput.value;
      contactsData[currentIndex].group = groupInput.value;
      contactsData[currentIndex].notes = noteInput.value;
      contactsData[currentIndex].isFav = isFavorite.checked;
      contactsData[currentIndex].isEmerg = isEmergency.checked;
      localStorage.setItem("contacts", JSON.stringify(contactsData));
      displayContacts();
      Swal.fire({
        title: "Updated!",
        text: "Contact has been updated successfully",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
      clearModalData();
      closeModal();
      if (searchInput.value !== "") {
        searchInput.value = "";
      }
    }
  }
}

// Search Function
function searchContacts() {
  var term = searchInput.value.trim().toLowerCase();
  allContacts = ``;
  for (var i = 0; i < contactsData.length; i++) {
    var { name, color } = backgroundColor(contactsData[i].fullName);
    if (
      contactsData[i].fullName.toLowerCase().includes(term) ||
      contactsData[i].email.toLowerCase().includes(term) ||
      contactsData[i].phone.toLowerCase().includes(term)
    ) {
      allContacts += `<div class="col-12 col-sm-6">
                          <div class="contact-card  bg-white  h-100   overflow-hidden d-flex flex-column">
                              <div class="card-body p-4 pb-3 flex-grow-1">
                                  <div class="d-flex align-items-start gap-3">
                                      <div class="position-relative flex-shrink-0">
                                          <div class="contact-photo-contain fs-1-125 overflow-hidden position-relative text-white d-flex align-items-center justify-content-center rounded-4 fw-semibold"
                                              style="background: ${contactsData[i].image && contactsData[i].image.length > 0 ? "white" : color}">
                                              ${
                                                contactsData[i].image
                                                  ? `<img src="./images/${contactsData[i].image}" alt="${contactsData[i].fullName}"
                                            class="w-100 h-100 object-fit-cover position-absolute top-0 start-0">`
                                                  : `<span class="z-0">${name}</span>`
                                              }
                                          </div>
                                        ${
                                          contactsData[i].isFav
                                            ? `<div id="Favorites-flag"
                                                class="position-absolute text-white  rounded-circle d-flex align-items-center justify-content-center">
                                                <i class="fa fa-star"></i>
                                        </div>`
                                            : ""
                                        } 
                                        ${
                                          contactsData[i].isEmerg
                                            ? `<div id="Emergency-flag"
                                                class="position-absolute text-white rounded-circle d-flex align-items-center justify-content-center">
                                                <i class="fa fa-heart-pulse"></i>
                                        </div>`
                                            : ""
                                        }
                                      </div>
                                      <div class="flex-grow-1 pt-1">
                                        <h3 class="fw-semibold fs-6 text-truncate">${contactsData[i].fullName}</h3>
                                        <div class="contact-Cinfo-call d-flex align-items-center gap-2 mt-1">
                                            <div class=" rounded-2 d-flex align-items-center justify-content-center">
                                                <i class="fa fa-phone"></i>
                                            </div>
                                            <span class="fs-875 text-truncate">${contactsData[i].phone}</span>
                                        </div>
                                      </div>
                                    </div>
                                  <div class="mt-3">
                                     ${
                                       contactsData[i].email != ""
                                         ? `  <div class="contact-Cinfo-email d-flex align-items-center gap-2 mb-3">
                                            <div class="rounded-2 d-flex align-items-center justify-content-center">
                                                <i class="fa fa-envelope"></i>
                                            </div>
                                            <span class="fs-875 text-truncate">${contactsData[i].email}</span>
                                        </div>`
                                         : " "
                                     }
                                     ${
                                       contactsData[i].address != ""
                                         ? ` <div class="contact-Cinfo-adress d-flex align-items-center gap-2 mt-3">
                                            <div class=" rounded-2 d-flex align-items-center justify-content-center">
                                                <i class="fa fa-location-dot "></i>
                                            </div>
                                            <span class="fs-875 text-truncate">${contactsData[i].address}</span>
                                        </div> `
                                         : ""
                                     }
                                  </div>
                                  <div class="categery-flags  d-flex flex-wrap gap-2 mt-3">
                                    ${
                                      contactsData[i].group == "family"
                                        ? `<span class="px-2 py-1  rounded-2  fw-medium " style="background-color:#dbeafe ;color: #1447e6;">Family</span>`
                                        : contactsData[i].group == "friends"
                                          ? `<span class="px-2 py-1  rounded-2  fw-medium " style="background-color:#dcfce7 ;color: #008236;">Friends</span>`
                                          : contactsData[i].group == "work"
                                            ? `<span class="px-2 py-1  rounded-2  fw-medium " style="background-color:#f3e8ff ;color: #8200db;">Work</span>`
                                            : contactsData[i].group == "school"
                                              ? `<span class="px-2 py-1  rounded-2  fw-medium " style="background-color:#fef3c6 ;color: #bb4d00;">School</span>`
                                              : contactsData[i].group == "other"
                                                ? `<span class="px-2 py-1  rounded-2  fw-medium " style="background-color:#f6f3f4 ;color: #364153;">Other</span>`
                                                : ""
                                    }
                                        <span class="px-2 py-1  rounded-2 fw-medium  emergency-category ${contactsData[i].isEmerg ? "d-block" : "d-none"}">
                                        <i class="fa fa-heart-pulse me-1"></i>Emergency</span>
                                    </div>
                                </div>
                                <div
                                    class="footer-card  px-4 py-3 d-flex align-items-center justify-content-between mt-auto">
                                    <div class="d-flex align-items-center gap-2">
                                        <a id="footer-phone" href="tel:${contactsData[i].phone}"
                                            class="rounded-3  d-flex align-items-center justify-content-center"
                                            title="Call">
                                            <i class="fs-875 fa fa-phone"></i>
                                        </a>
                                        <a id="footer-email" href="mailto:${contactsData[i].email}"
                                            class="rounded-3 d-flex align-items-center justify-content-center"
                                            title="Email">
                                            <i class="fs-875 fa fa-envelope"></i>
                                        </a>
                                    </div>
                                    <div class="d-flex align-items-center gap-2 ">
                                        <button onclick="contactFavoriteFun(${i})"
                                            class=" rounded-3  d-flex align-items-center justify-content-center footer-addFV  ${contactsData[i].isFav ? "active-favourite" : ""}"
                                            title="Favorite">
                                            ${contactsData[i].isFav ? `<i class="fa-solid fa-star"></i>` : `<i class="fa-regular fa-star"></i>`}
                                        </button>
                                        <button  onclick="contactEmergencyFun(${i})"
                                            class="  rounded-3  d-flex align-items-center justify-content-center footer-addEM  ${contactsData[i].isEmerg ? "active-emergency" : ""}"
                                            title="Emergency">
                                            ${contactsData[i].isEmerg ? `<i class="fa fa-heart-pulse"></i>` : `<i class="fa-regular fa-heart"></i>`}
                                        </button>
                                        <button id="footer-editContact"
                                            onclick="editContactData(${i})"
                                            class=" rounded-3 d-flex align-items-center justify-content-center"
                                            title="Edit" data-bs-toggle="modal" data-bs-target="#modal">
                                            <i class="fs-875 fa fa-pen"></i>
                                        </button>
                                        <button id="footer-deleteContact"
                                            onclick="deleteContact(${i})"
                                            class=" rounded-3  d-flex align-items-center justify-content-center"
                                            title="Delete">
                                            <i class="fs-875 fa fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div> `;
    }
  }

if (allContacts === ``) {
  document.getElementById("contactsList").innerHTML =
    `<div class="col-12 text-center" id="no-contacts">
                      <div class="mx-auto mb-3 rounded-4 d-flex align-items-center justify-content-center"><i class="fa fa-address-book"></i></div>
                      <p class="fw-medium m-0">No contacts found</p>
                      <p class="fs-875 mt-1">Click "Add Contact" to get started</p>
                    </div>`;
} else {
  document.getElementById("contactsList").innerHTML = allContacts;
}
}
// Validation Functions
function valid(element) {
  if (regex[element.id].value.test(element.value) == false) {
    element.nextElementSibling.classList.remove("d-none");
    regex[element.id].isValid = false;
  } else {
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
    regex[element.id].isValid = true;
  }
  if (element.value == "") {
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
  }
  if (emailInput.value == "") {
    regex.contactEmail.isValid = true;
  }
}

function outInput(element) {
  if (regex[element.id].isValid === false && element.value != "") {
    element.classList.add("is-invalid");
    element.nextElementSibling.classList.remove("d-none");
  }
}

function focusInput(element) {
  element.classList.remove("is-invalid");
}

function FormAlarts() {
  var duplicateName = findDuplicateContact(phoneInput.value);
  if (nameInput.value == "") {
    Swal.fire({
      title: "Missing Name",
      text: "Please enter a name for the contact!",
      icon: "error",
    });
    return false;
  }
  if (!regex.contactName.isValid) {
    Swal.fire({
      title: "Invalid Name",
      text: `Name should contain only letters and spaces (2-50 characters)`,
      icon: "error",
    });
    return false;
  }
  if (phoneInput.value == "") {
    Swal.fire({
      title: "Missing Phone",
      text: "Please enter a phone number!",
      icon: "error",
    });
    return false;
  }
  if (!regex.contactPhone.isValid) {
    Swal.fire({
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
      icon: "error",
    });
    return false;
  }
  if (duplicateName) {
    Swal.fire({
      title: "Duplicate Phone Number",
      text: `PA contact with this phone number already exists: ${duplicateName}`,
      icon: "error",
    });
    return false;
  }
  if (!regex.contactEmail.isValid) {
    Swal.fire({
      title: "Invalid Email",
      text: "Please enter a valid email address",
      icon: "error",
    });
    return false;
  }
  return true;
}
function findDuplicateContact(phoneNumber) {
  for (var i = 0; i < contactsData.length; i++) {
    if (i === currentIndex) {
      continue;
    }
    if (contactsData[i].phone === phoneNumber) {
      return contactsData[i].fullName;
    }
  }
  return null;
}
saveContactBtn.addEventListener("click", function () {
  if (FormAlarts() == true) {
    addNewContact();
  } else {
    if (nameInput.value == "") {
      nameInput.classList.add("is-invalid");
      nameInput.nextElementSibling.classList.remove("d-none");
    }
    if (phoneInput.value == "") {
      phoneInput.classList.add("is-invalid");
      phoneInput.nextElementSibling.classList.remove("d-none");
    }
  }
});
updateContactBtn.addEventListener("click", function () {
  if (FormAlarts() == true) {
    editContact();
  } else {
    if (nameInput.value == "") {
      nameInput.classList.add("is-invalid");
      nameInput.nextElementSibling.classList.remove("d-none");
    }
    if (phoneInput.value == "") {
      phoneInput.classList.add("is-invalid");
      phoneInput.nextElementSibling.classList.remove("d-none");
    }
  }
});

// Background Color
function backgroundColor(contactName) {
  var avatar = {
    name: contactName
      .trim()
      .split(" ")
      .map((word) => word[0])
      .splice(0, 2)
      .join("")
      .toUpperCase(),
    color: randomColor(contactName),
  };
  return avatar;
}

function randomColor(contactName) {
  var colors = [
    "#EF5350",
    "#EC407A",
    "#AB47BC",
    "#7E57C2",
    "#5C6BC0",
    "#42A5F5",
    "#29B6F6",
    "#26C6DA",
    "#26A69A",
    "#66BB6A",
    "#9CCC65",
    "#D4E157",
    "#FFEE58",
    "#FFCA28",
    "#FFA726",
    "#FF7043",
  ];
  var hash = 0;
  for (var i = 0; i < contactName.length; i++) {
    hash = contactName.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

