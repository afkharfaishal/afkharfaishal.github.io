# Panduan Memperbarui Portfolio

Situs: https://afkharfaishal.github.io/
Repo: https://github.com/afkharfaishal/afkharfaishal.github.io

Semua isi situs ada di **satu file: `index.html`**. Setiap kali kamu menyimpan perubahan di GitHub, situs otomatis ter-update dalam 1–2 menit.

---

## Cara 1: Edit langsung di GitHub (tanpa install apa pun)

1. Buka repo di atas, klik file **`index.html`**.
2. Klik ikon **pensil** (Edit this file) di kanan atas.
3. Tekan **Ctrl+F** lalu cari bagian yang mau diubah (lihat "Peta bagian" di bawah).
4. Ubah teksnya. Ubah **hanya teks di antara tag**, jangan hapus `<` `>` atau `class="..."`.
5. Klik **Commit changes…** (hijau, kanan atas), tulis pesan singkat, misalnya `Tambah pengalaman baru`, lalu klik **Commit changes** lagi.
6. Tunggu 1–2 menit. Cek tab **Actions** di repo: kalau ada centang hijau, situs sudah ter-update. Buka situs lalu tekan **Ctrl+F5**.

> Bisa juga dari HP: buka github.com di browser HP, cara sama.

## Cara 2: Minta Claude

Kirim pesan seperti: *"Tambahkan pengalaman baru di portfolio: [jabatan], [organisasi], [bulan tahun – present], [deskripsi]."* Claude akan mengedit, mengecek tampilannya, dan mem-push-nya.

---

## Peta bagian (cari dengan Ctrl+F)

| Mau mengubah | Cari teks ini |
|---|---|
| Intro di atas | `class="intro"` |
| Tulisan cari magang | `class="seeking"` |
| File CV (tombol Download CV) | `assets/Afkhar_Faishal_CV.pdf` |
| 4 angka di bawah foto | `class="facts-strip"` |
| About | `<!-- 01 About -->` |
| Video di bagian About | `class="reel"` (file: `assets/this-is-afkhar.mp4`) |
| Pengalaman kerja/magang | `<!-- 02 Experience -->` |
| Riset | `<!-- 03 Research -->` |
| MUBES & organisasi | `<!-- 04 Leadership -->` |
| Pendidikan | `<!-- 05 Education -->` |
| Penghargaan & sertifikat | `<!-- 06 Awards -->` |
| Rekomendasi | `class="quote"` |
| Foto kegiatan | `class="photos` (file di `assets/photos/`) |
| Galeri foto sertifikat | `class="proof-grid"` (file di `assets/certificates/`) |
| Link POGACA dan CHUROS | `class="work-links"` |
| Skill & bahasa | `<!-- 07 Skills -->` |
| Kontak | `<!-- 08 Contact -->` |

---

## Resep yang sering dipakai

### A. Menambah organisasi/kegiatan baru (timeline)
Cari `class="timeline"`. Salin blok di bawah ini dan tempel **tepat setelah** baris `<ol class="timeline" ...>` (supaya yang terbaru tampil paling atas):

```html
          <li class="tl-item">
            <span class="tl-when">Jan 2027 – present</span>
            <h3>Nama Jabatan</h3>
            <p class="tl-org">Nama Organisasi</p>
            <p>Satu atau dua kalimat tentang apa yang kamu kerjakan.</p>
          </li>
```

Kalau tidak ada tanggal, hapus saja baris `<span class="tl-when">…</span>`.
Untuk label kecil kuning (misalnya "Volunteer"): `<h3>Media Staff <span class="tag">Volunteer</span></h3>`

### B. Peran yang sudah selesai
Ganti `present` menjadi bulan selesai, misalnya `Oct 2026 – Jun 2027`.

### C. Menambah penghargaan / sertifikat
Cari `class="award-list"` (ada 3 kolom: Awards, Certificates, Certifications). Tambah satu baris:

```html
              <li><span>Nama Penghargaan<span class="sub">Penyelenggara · <span class="yr">2027</span></span></span></li>
```

Versi tanpa keterangan: `<li><span>TOEIC</span></li>`

### D. Menambah skill
Cari kelompoknya (misalnya `Hospitality`), lalu tambahkan `<li>Nama Skill</li>` di dalam `<ul class="chips">`.

### E. Mengubah level bahasa
Cari `class="lang-list"` lalu ubah teks di `<span class="lang-level">…</span>`, misalnya `C1 · TÖMER`.

### F. Paper sudah terbit
Cari `Submitted to PIJAR Journal`. Ganti teks status, misalnya `Published in PIJAR Journal, Vol. X (2027)`, dan tambahkan link DOI kalau ada:
`<a href="https://doi.org/...">Read the paper</a>`

### G. Mengganti foto
1. Siapkan foto persegi (1:1), idealnya 800×800 px, di bawah 200 KB.
2. Di repo, buka folder **`assets`** → **Add file → Upload files**.
3. Beri nama persis **`afkhar-faishal.jpg`** (akan menimpa yang lama), lalu commit.

### H. Simbol khusus
Tulis `&amp;` untuk `&`. Huruf seperti ı, ö, ü, ş, ğ, ç bisa diketik langsung.

---

## Setelah update besar
Buka `sitemap.xml`, ganti tanggal di `<lastmod>2026-12-08</lastmod>` ke tanggal hari ini, lalu commit. Ini memberi tahu Google ada isi baru.

## Kalau ada yang rusak
- Buka `index.html` → klik **History** → pilih versi sebelum rusak → klik **⋯ → View file**, salin isinya, lalu tempel kembali lewat Edit.
- Atau minta Claude: *"Kembalikan index.html ke versi sebelum commit terakhir."*

## Aturan isi
- Tulis dalam bahasa Inggris, seperti isi situs yang sekarang.
- Hanya fakta yang benar. Jangan menambah angka atau klaim yang tidak bisa dibuktikan.
- Nama tempat tetap ejaan aslinya: Kırklareli, TÖMER, Türkiye.

**Jangan hapus:** `googlee9e84e51e0222727.html` (verifikasi Google), `CNAME` (kalau nanti pakai domain), `robots.txt`, `sitemap.xml`.
