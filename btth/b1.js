let contacts = JSON.parse(localStorage.getItem("contacts")) || [
    { name: "Nguyễn Văn An", phone: "0901234567", email: "nguyenvanan@email.com" },
    { name: "Trần Thị Bình", phone: "0912345678", email: "tranthibinh@email.com" },
    { name: "Lê Văn Cường", phone: "0923456789", email: "levancuong@email.com" }
];

let editIndex = -1;

const form = document.getElementById("contact-form");
const tbody = document.getElementById("contact-tbody");
const btnSubmit = document.querySelector(".btn-add");

function saveData() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}

function renderTable() {
    tbody.innerHTML = "";

    contacts.forEach((c, index) => {
        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${c.name}</td>
            <td>${c.phone}</td>
            <td>${c.email}</td>
            <td>
                <button class="btn-edit">Sửa</button>
                <button class="btn-delete">Xóa</button>
            </td>
        `;

        tr.querySelector(".btn-edit").addEventListener("click", () => {
            editContact(index);
        });

        tr.querySelector(".btn-delete").addEventListener("click", () => {
            deleteContact(index);
        });

        tbody.appendChild(tr);
    });
}

function validate(name, phone, email) {

    if (name === "") {
        alert("Tên không được để trống!");
        return false;
    }

    if (name.length < 3) {
        alert("Tên phải có ít nhất 3 ký tự!");
        return false;
    }

    if (phone === "") {
        alert("SĐT không được để trống!");
        return false;
    }

    if (!/^[0-9]{9,11}$/.test(phone)) {
        alert("SĐT không hợp lệ!");
        return false;
    }

    if (email === "") {
        alert("Email không được để trống!");
        return false;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        alert("Email không hợp lệ!");
        return false;
    }

    return true;
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("contact-name").value.trim();
    let phone = document.getElementById("contact-phone").value.trim();
    let email = document.getElementById("contact-email").value.trim();

    if (!validate(name, phone, email)) return;

    if (editIndex === -1) {
        contacts.push({ name, phone, email });
        alert("Thêm thành công!");
    } else {
        contacts[editIndex] = { name, phone, email };
        alert("Cập nhật thành công!");

        editIndex = -1;
        btnSubmit.innerText = "Thêm";
    }

    saveData();
    form.reset();
    renderTable();
});

function editContact(index) {
    let c = contacts[index];

    document.getElementById("contact-name").value = c.name;
    document.getElementById("contact-phone").value = c.phone;
    document.getElementById("contact-email").value = c.email;

    editIndex = index;
    btnSubmit.innerText = "Cập nhật";
}

function deleteContact(index) {
    let confirmDelete = confirm("Bạn có chắc chắn muốn xóa không?");

    if (!confirmDelete) return;

    contacts.splice(index, 1);

    alert("Xóa thành công!");

    saveData();
    renderTable();
}

renderTable();