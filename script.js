// membuat mock data siswa
const arr = [
  {
    no: 1,
    nama: "agil",
    kelas: "fullstack A",
    nilai: 90,
  },
  {
    no: 2,
    nama: "alif",
    kelas: "fullstack B",
    nilai: 70,
  },
  {
    no: 3,
    nama: "randa",
    kelas: "backend A",
    nilai: 80,
  },
  {
    no: 4,
    nama: "fajar",
    kelas: "frontend B",
    nilai: 75,
  },
  {
    no: 5,
    nama: "nadia",
    kelas: "mobile",
    nilai: 85,
  },
  {
    no: 6,
    nama: "rendi",
    kelas: "fullstack A",
    nilai: 80,
  },
  {
    no: 7,
    nama: "dina",
    kelas: "fullstack B",
    nilai: 85,
  },
  {
    no: 8,
    nama: "emita",
    kelas: "front end",
    nilai: 74,
  },
  {
    no: 9,
    nama: "ana",
    kelas: "fullstack B",
    nilai: 84,
  },
  {
    no: 10,
    nama: "andi",
    kelas: "backend",
    nilai: 85,
  },
];

// seleksi elemen HTML menggunakan DOM
const tbody = document.getElementById("tbody");
const cari = document.getElementById("cari");
const nilaiRataRata = document.getElementById("rataRataNilai");
const pesan = document.getElementById("eror");

function renderData(arr) {
  const mapData = arr
    .map((stud) => {
      let colorVar;
      if (stud.nilai >= 81) {
        colorVar = "bg-success";
        // console.log(stud.nilai);
      } else if (stud.nilai === 80 || stud.nilai > 71) {
        colorVar = "bg-warning";
      } else {
        colorVar = "bg-danger";
      }
      return `
        <tr>
        <th scope="row">${stud.no}</th>
        <th>${stud.nama}</th>
        <td>
            <span class="bg-secondary text-light px-2 py-1 rounded">${stud.kelas}</span></td>
        <td>
            <span class="${colorVar} text-light px-2 py-1 rounded">${stud.nilai}</span></td>
        </tr>
    `;
    })
    .join("");

  tbody.innerHTML = mapData;
  // console.log(renderData);

  // console.log(renderData);
}

cari.addEventListener("input", () => {
  const keyword = cari.value.toLowerCase();

  const hasilFilter = arr.filter(function (item) {
    return item.nama.toLowerCase().includes(keyword);
    // console.log(tam);
  });

  if (hasilFilter.length === 0) {
    pesan.innerHTML = `
      <div class="alert alert-danger mt-3">
        <i class="bi bi-exclamation-circle me-2"></i>
        Data siswa tidak ditemukan.
      </div>
    `;
  } else {
    // Jika data ditemukan, hapus pesan
    pesan.innerHTML = "";
  }

  //   const search = cari.ariaValueMax.trim();
  // const filData = arr.filter((name) => {
  // if (name === search) {
  //   return (tbody.innerHTML = `
  //     <tr>
  //     <th scope="row">${name.no}</th>
  //     <td>${name.nama}</td>
  //     <td>${name.kelas}</td>
  //     <td>${name.nilai}</td>
  //     </tr>
  // `);
  // } else {
  //   tbody.innerHTML = mapData;
  // }
  // });
  //   console.log(filData);

  renderData(hasilFilter);
  hitungRataRata(hasilFilter);
  //   console.log(renderData(hasilFilter));
});

renderData(arr);
hitungRataRata(arr);

function hitungRataRata(arr) {
  const jlhNilai = arr.reduce((accu, val) => {
    return accu + val.nilai;
  }, 0);
  // console.log(jlhNilai);

  const rataRata = jlhNilai / arr.length;
  // console.log(rataRata);
  if (arr.length === 0) {
    nilaiRataRata.innerHTML = `
    <p>Rata-rata Nilai Kelas:</p>
    <div><span class="bg-primary text-light px-2 py-1 rounded">nilai rata-rata kosong</span></div>
    `;
  } else {
    nilaiRataRata.innerHTML = `
    <p>Rata-rata Nilai Kelas:</p>
    <div><span class="bg-primary text-light px-2 py-1 rounded">${rataRata}</span></div>
    `;
  }
}
