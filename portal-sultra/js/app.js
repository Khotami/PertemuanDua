const API_URL = "api/permohonan.php";

const form = document.getElementById("form-permohonan");
const daftarContainer = document.getElementById("daftar-permohonan");
const formTitle = document.getElementById("form-title");
const btnSubmit = document.getElementById("btn-submit");
const btnBatal = document.getElementById("btn-batal");

// Input fields
const inputId = document.getElementById("permohonan-id");
const inputNama = document.getElementById("nama");
const inputEmail = document.getElementById("email");
const inputKategori = document.getElementById("kategori");
const inputRincian = document.getElementById("rincian");

// 1. READ: Load data saat halaman dibuka
document.addEventListener("DOMContentLoaded", loadPermohonan);

async function loadPermohonan() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    daftarContainer.innerHTML = "";

    if (data.length === 0) {
      daftarContainer.innerHTML = `<p style="font-size: 13px; color: #64748b;">Belum ada permohonan informasi yang diajukan.</p>`;
      return;
    }

    data.forEach((item) => {
      const card = document.createElement("div");
      card.className = "permohonan-item";
      card.innerHTML = `
        <div class="item-header">
          <span class="tiket-badge">${item.kode_tiket}</span>
          <span class="status-badge">${item.status}</span>
        </div>
        <h4>${item.nama_pemohon} <span style="font-weight: 400; font-size: 12px; color: #64748b;">(${item.kategori})</span></h4>
        <p>${item.rincian_informasi}</p>
        <div class="item-footer">
          <span>Email: ${item.email}</span>
          <div class="action-btns">
            <button class="btn-edit" onclick='editPermohonan(${JSON.stringify(item)})'>Edit</button>
            <button class="btn-delete" onclick="hapusPermohonan(${item.id})">Batalkan</button>
          </div>
        </div>
      `;
      daftarContainer.appendChild(card);
    });
  } catch (error) {
    console.error("Gagal memuat data:", error);
  }
}

// 2. CREATE & UPDATE: Handle Submit Form
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = inputId.value;
  const payload = {
    id: id,
    nama_pemohon: inputNama.value,
    email: inputEmail.value,
    kategori: inputKategori.value,
    rincian_informasi: inputRincian.value,
  };

  // Jika ada ID berarti mode UPDATE (PUT), jika kosong berarti CREATE (POST)
  const method = id ? "PUT" : "POST";

  try {
    const response = await fetch(API_URL, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    if (result.status === "success") {
      resetForm();
      loadPermohonan(); // Refresh daftar otomatis tanpa reload halaman
    }
  } catch (error) {
    console.error("Gagal menyimpan data:", error);
  }
});

// Masuk ke mode Edit (mengisi form dengan data lama)
function editPermohonan(item) {
  inputId.value = item.id;
  inputNama.value = item.nama_pemohon;
  inputEmail.value = item.email;
  inputKategori.value = item.kategori;
  inputRincian.value = item.rincian_informasi;

  formTitle.textContent = `Edit Permohonan (${item.kode_tiket})`;
  btnSubmit.textContent = "Simpan Perubahan";
  btnBatal.style.display = "inline-block";
}

// Reset form kembali ke mode Create
btnBatal.addEventListener("click", resetForm);

function resetForm() {
  form.reset();
  inputId.value = "";
  formTitle.textContent = "Ajukan Permohonan Baru";
  btnSubmit.textContent = "Kirim Permohonan";
  btnBatal.style.display = "none";
}

// 3. DELETE: Hapus data berdasarkan ID
async function hapusPermohonan(id) {
  if (!confirm("Yakin ingin membatalkan permohonan informasi ini?")) return;

  try {
    const response = await fetch(`${API_URL}?id=${id}`, {
      method: "DELETE",
    });

    const result = await response.json();
    if (result.status === "success") {
      loadPermohonan();
    }
  } catch (error) {
    console.error("Gagal menghapus data:", error);
  }
}