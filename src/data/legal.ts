// Privacy policy and terms, in English and Indonesian. Every statement about data
// must match what the site does: worker/index.ts (contact form), src/scripts/site.ts
// (theme choice) and public/github-dashboard/app.js (GitHub API, cached list).
// Update the text and `updated` whenever that behaviour changes.
import type { Lang } from '../i18n/ui';

export type LegalKey = 'privacy' | 'terms';

export const legalPath: Record<LegalKey, Record<Lang, string>> = {
  privacy: { en: '/privacy/', id: '/id/privacy/' },
  terms: { en: '/terms/', id: '/id/terms/' },
};

/** ISO date of the last change to the text. */
export const updated = '2027-01-01';

export interface LegalPage {
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; text?: string; items?: string[] }[];
}

export const legal: Record<LegalKey, Record<Lang, LegalPage>> = {
  privacy: {
    en: {
      title: 'Privacy policy',
      description: 'What personal data farisradifana.my.id handles, why, and how to ask for its deletion.',
      intro:
        'This is the personal portfolio of Faris Radifan Ahmad. It has no user accounts, no advertising and no analytics or tracking scripts. This page explains the little data it does handle.',
      sections: [
        {
          heading: 'Contact form',
          text: 'When you send a message, the site receives your name, email address and message. They are sent to me as an email and used only to read and answer you. The site does not save them in its database.',
        },
        {
          heading: 'Technical data',
          text: 'Cloudflare hosts and protects the site. Like any host, it processes your IP address and request details to deliver pages. The contact form also uses your IP address to limit how many messages can be sent per minute.',
        },
        {
          heading: 'Stored in your browser',
          items: [
            'Your light or dark theme choice, saved when you use the theme button.',
            'On the GitHub dashboard, a copy of the public repository list, saved so the page opens with recent data.',
            'Both stay in your browser. You can remove them by clearing the site data.',
          ],
        },
        {
          heading: 'Other services',
          items: [
            'Cloudflare: hosting, security and delivery of contact messages.',
            'Google: my email inbox is on Gmail, so contact messages arrive there.',
            'GitHub: the GitHub dashboard reads public data from the GitHub API, so GitHub sees your IP address when that page loads or refreshes data.',
            'Links to other websites follow the privacy policies of those websites.',
          ],
        },
        {
          heading: 'Sharing and retention',
          text: 'I do not sell your data or share it for marketing. Contact emails are kept only as long as needed for our conversation, or until you ask me to delete them.',
        },
        {
          heading: 'Your choices',
          text: 'You can ask what I hold about you, or ask me to correct or delete it, by writing to the email address below.',
        },
        {
          heading: 'Changes',
          text: 'If the site starts handling data differently, this page and its date will be updated.',
        },
      ],
    },
    id: {
      title: 'Kebijakan privasi',
      description: 'Data pribadi apa yang diproses farisradifana.my.id, untuk apa, dan cara meminta penghapusannya.',
      intro:
        'Ini adalah portofolio pribadi Faris Radifan Ahmad. Situs ini tidak memiliki akun pengguna, iklan, maupun skrip analitik atau pelacakan. Halaman ini menjelaskan sedikit data yang tetap diproses.',
      sections: [
        {
          heading: 'Formulir kontak',
          text: 'Saat Anda mengirim pesan, situs menerima nama, alamat email dan isi pesan Anda. Data itu dikirim kepada saya sebagai email dan hanya dipakai untuk membaca dan menjawab Anda. Situs tidak menyimpannya di database.',
        },
        {
          heading: 'Data teknis',
          text: 'Cloudflare meng-hosting dan melindungi situs ini. Seperti penyedia hosting lain, Cloudflare memproses alamat IP dan detail permintaan Anda untuk mengirimkan halaman. Formulir kontak juga memakai alamat IP untuk membatasi jumlah pesan per menit.',
        },
        {
          heading: 'Tersimpan di browser Anda',
          items: [
            'Pilihan tema terang atau gelap, disimpan saat Anda memakai tombol tema.',
            'Di dashboard GitHub, salinan daftar repositori publik, disimpan agar halaman terbuka dengan data terbaru.',
            'Keduanya tetap di browser Anda. Anda bisa menghapusnya dengan membersihkan data situs.',
          ],
        },
        {
          heading: 'Layanan lain',
          items: [
            'Cloudflare: hosting, keamanan dan pengiriman pesan kontak.',
            'Google: kotak masuk email saya memakai Gmail, jadi pesan kontak diterima di sana.',
            'GitHub: dashboard GitHub membaca data publik dari API GitHub, jadi GitHub melihat alamat IP Anda saat halaman itu memuat atau memperbarui data.',
            'Tautan ke situs lain mengikuti kebijakan privasi situs tersebut.',
          ],
        },
        {
          heading: 'Pembagian dan penyimpanan',
          text: 'Saya tidak menjual data Anda atau membagikannya untuk pemasaran. Email kontak disimpan hanya selama diperlukan untuk percakapan kita, atau sampai Anda meminta saya menghapusnya.',
        },
        {
          heading: 'Pilihan Anda',
          text: 'Anda bisa menanyakan data apa yang saya simpan tentang Anda, atau meminta saya memperbaiki atau menghapusnya, dengan menulis ke alamat email di bawah.',
        },
        {
          heading: 'Perubahan',
          text: 'Jika cara situs memproses data berubah, halaman ini dan tanggalnya akan diperbarui.',
        },
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms of use',
      description: 'The terms for using farisradifana.my.id, the portfolio of Faris Radifan Ahmad.',
      intro: 'These terms cover farisradifana.my.id, the personal portfolio of Faris Radifan Ahmad. By using the site, you accept them.',
      sections: [
        {
          heading: 'Purpose',
          text: 'The site presents my experience, projects and contact details. It is for information only and is not an offer of a product or service.',
        },
        {
          heading: 'Projects and data',
          text: 'Some projects use synthetic or simulated data, as stated in their descriptions. Their figures do not describe real companies, people or results, and should not be used for business decisions.',
        },
        {
          heading: 'Content and trademarks',
          items: [
            'Unless stated otherwise, the text, images and design are mine. You may link to the site and quote short parts with credit.',
            'Please ask before reusing larger parts.',
            'Code in linked repositories follows the license of each repository.',
            'Company and product names belong to their owners. Mentioning them does not mean they endorse this site.',
          ],
        },
        {
          heading: 'Fair use of the site',
          items: [
            'Do not send spam, unlawful content or someone else’s personal data through the contact form.',
            'Do not try to disrupt the site or get around its security.',
          ],
        },
        {
          heading: 'External links',
          text: 'Links open websites with their own terms. I do not control the content of websites run by others.',
        },
        {
          heading: 'Availability and liability',
          text: 'The site is provided as it is. I try to keep it correct and online, but cannot guarantee that it is always complete, current or available. As far as the law allows, I am not liable for losses from relying on it.',
        },
        {
          heading: 'Changes',
          text: 'These terms may change. The date on this page shows the latest version.',
        },
      ],
    },
    id: {
      title: 'Ketentuan penggunaan',
      description: 'Ketentuan penggunaan farisradifana.my.id, portofolio Faris Radifan Ahmad.',
      intro: 'Ketentuan ini berlaku untuk farisradifana.my.id, portofolio pribadi Faris Radifan Ahmad. Dengan memakai situs ini, Anda menyetujuinya.',
      sections: [
        {
          heading: 'Tujuan',
          text: 'Situs ini menampilkan pengalaman, proyek dan kontak saya. Isinya hanya untuk informasi dan bukan penawaran produk atau jasa.',
        },
        {
          heading: 'Proyek dan data',
          text: 'Beberapa proyek memakai data sintetis atau simulasi, seperti disebutkan dalam deskripsinya. Angkanya tidak menggambarkan perusahaan, orang atau hasil nyata, dan tidak untuk dasar keputusan bisnis.',
        },
        {
          heading: 'Konten dan merek dagang',
          items: [
            'Kecuali disebutkan lain, teks, gambar dan desain adalah milik saya. Anda boleh menautkan situs ini dan mengutip bagian pendek dengan mencantumkan sumber.',
            'Mohon minta izin sebelum memakai ulang bagian yang lebih besar.',
            'Kode di repositori yang ditautkan mengikuti lisensi masing-masing repositori.',
            'Nama perusahaan dan produk adalah milik pemiliknya. Penyebutannya tidak berarti mereka mendukung situs ini.',
          ],
        },
        {
          heading: 'Penggunaan yang wajar',
          items: [
            'Jangan mengirim spam, konten yang melanggar hukum, atau data pribadi orang lain lewat formulir kontak.',
            'Jangan mencoba mengganggu situs atau menembus keamanannya.',
          ],
        },
        {
          heading: 'Tautan luar',
          text: 'Tautan membuka situs dengan ketentuannya sendiri. Saya tidak mengendalikan isi situs yang dikelola pihak lain.',
        },
        {
          heading: 'Ketersediaan dan tanggung jawab',
          text: 'Situs ini disediakan apa adanya. Saya berusaha menjaganya tetap benar dan online, tetapi tidak dapat menjamin isinya selalu lengkap, terbaru atau tersedia. Sejauh diizinkan hukum, saya tidak bertanggung jawab atas kerugian akibat mengandalkan isinya.',
        },
        {
          heading: 'Perubahan',
          text: 'Ketentuan ini dapat berubah. Tanggal di halaman ini menunjukkan versi terbaru.',
        },
      ],
    },
  },
};
