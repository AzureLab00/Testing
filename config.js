// ==========================================================
// Butiran majlis / Event details
// For a new client, change the values in this file. The page fills itself in from here.
// Four things are NOT in this file (see README → "Setting up a new client"):
//   1. the Canva page images in img/canva/
//   2. the song in music/
//   3. the WhatsApp preview lines at the top of index.html (<title> and og: tags)
//   4. the iPhone calendar file event.ics
// ==========================================================
// SAMPLE: a made-up couple for testing the starter. Replace everything for a real client.
const INVITE = {
    // ---------- Couple ----------
    couple: 'Aisyah & Hakim',                          // short names, e.g. 'Aisyah & Hakim'

    // ---------- Date and time ----------
    // Start and end in ISO format with the Malaysia offset (+08:00). Used by the countdown and Google Calendar.
    start: '2027-06-12T11:00:00+08:00',
    end:   '2027-06-12T16:00:00+08:00',
    // How the date shows in the Kalendar panel of the bottom bar
    dateLabel: { day: 'Sabtu', date: '12', monthYear: 'Jun 2027' },
    timeLabel: '11:00 AM – 4:00 PM',

    // ---------- Calendar event ----------
    calendarTitle: 'Walimatulurus Aisyah & Hakim 💕💍',
    // Lines of the event description; the invitation link (siteUrl) is added at the end
    calendarDetails: [
        'Majlis perkahwinan Nur Aisyah & Muhammad Hakim.',
        '11:00 AM Kehadiran Tetamu',
        '12:30 PM Ketibaan Pengantin',
        '1:00 PM Jamuan Makan',
        '4:00 PM Majlis Berakhir'
    ],

    // ---------- Venue ----------
    venue: {
        name: 'Dewan Merdeka, WTC Kuala Lumpur',
        addressLines: ['41, Jalan Tun Ismail', '50480 Kuala Lumpur'],
        // What Google Maps and Waze search for: the venue name and address usually work best
        search: 'Dewan Merdeka, World Trade Centre Kuala Lumpur, 41 Jalan Tun Ismail, 50480 Kuala Lumpur'
    },

    // ---------- Site ----------
    siteUrl: 'https://azurelab00.github.io/Testing/',   // the client's live link, for the calendar description
    music: '',                    // e.g. 'music/lagu.mp3'; leave '' for no music (the music button is hidden)
    rsvpKey: 'rsvp-aisyah-hakim',    // unique per client, so one phone never mixes up two invites

    // Read aloud by screen readers in place of the Canva page images
    pageText: {
        cover: 'Walimatulurus Aisyah & Hakim, 12 Jun 2027',
        page2: 'Walimatulurus Aisyah & Hakim. “Dan Kami Menciptakan Kamu Berpasang-Pasangan” (An-Naba’ : 8). Sabtu, 12 Jun 2027, 11:00 AM.',
        page3: 'Assalamualaikum warahmatullahi wabarakatuh. Dengan nama Allah yang Maha Pengasih lagi Maha Penyayang, kami Ahmad bin Yusof & Rohani binti Salleh dengan penuh kesyukuran mempersilakan Dato’ | Datin | Tuan | Puan | Encik | Cik seisi keluarga hadir ke majlis perkahwinan puteri kami Nur Aisyah binti Ahmad & Muhammad Hakim bin Ismail. Tarikh: Sabtu, 12 Jun 2027. Waktu: 11:00 AM - 4:00 PM. Tempat: Dewan Merdeka, WTC Kuala Lumpur, 41, Jalan Tun Ismail, 50480 Kuala Lumpur.',
        page4: 'Atur Cara Majlis: 11:00 AM Kehadiran Tetamu, 12:30 PM Ketibaan Pengantin, 1:00 PM Jamuan Makan, 4:00 PM Majlis Berakhir.'
    },

    // ---------- Firebase (RSVP and guest wishes) ----------
    // Paste the client's web app config from Firebase → Project settings → Your apps.
    // While it is empty, the RSVP form shows "RSVP belum dibuka" and nothing is saved anywhere.
    firebase: {
        apiKey: '',
        authDomain: '',
        databaseURL: '',
        projectId: '',
        storageBucket: '',
        messagingSenderId: '',
        appId: ''
    }
};
