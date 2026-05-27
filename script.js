// ==========================================
// TRIVIA QUEST: WORD ODYSSEY - FULL CODE JS
// ==========================================

// DATABASE 50 LEVEL TRIVIA (Makin lama makin sulit secara matematis)
const triviaLevels = [
    // === EASY LEVELS (1 - 15): Grid 10x10, Arah Normal, 10 Kata ===
    { id: 1, theme: "Anggota Tata Surya", gridSize: 10, words: ["MATAHARI", "MERKURIUS", "VENUS", "BUMI", "MARS", "YUPITER", "SATURNUS", "URANUS", "NEPTUNUS", "BULAN"] },
    { id: 2, theme: "Benua & Samudra", gridSize: 10, words: ["ASIA", "AFRIKA", "EROPA", "AMERIKA", "AUSTRALIA", "PASIFIK", "ATLANTIK", "HINDIA", "ARKTIK", "ANTARTIKA"] },
    { id: 3, theme: "Warna Pelangi & Dasar", gridSize: 10, words: ["MERAH", "JINGGA", "KUNING", "HIJAU", "BIRU", "NILA", "UNGU", "HITAM", "PUTIH", "COKELAT"] },
    { id: 4, theme: "Mamalia Darat", gridSize: 10, words: ["GAJAH", "SINGA", "HARIMAU", "JERAPAH", "ZEBRA", "KANGURU", "KUCING", "ANJING", "SERIGALA", "BERUANG"] },
    { id: 5, theme: "Buah-Buahan Tropis", gridSize: 10, words: ["MANGGA", "PISANG", "DURIAN", "RAMBUTAN", "PEPAYA", "NANAS", "MANGGIS", "SALAK", "JAMBU", "KELAPA"] },
    { id: 6, theme: "Negara ASEAN", gridSize: 10, words: ["INDONESIA", "MALAYSIA", "SINGAPURA", "THAILAND", "FILIPINA", "VIETNAM", "BRUNEI", "LAOS", "MYANMAR", "KAMBOJA"] },
    { id: 7, theme: "Alat Transportasi", gridSize: 10, words: ["PESAWAT", "KERETA", "KAPAL", "MOBIL", "MOTOR", "SEPEDA", "HELIKOPTER", "PERAHU", "BUS", "TRUK"] },
    { id: 8, theme: "Pancaindera & Tubuh", gridSize: 10, words: ["MATA", "TELINGA", "HIDUNG", "LIDAH", "KULIT", "TANGAN", "KAKI", "KEPALA", "RAMBUT", "DINDING"] },
    { id: 9, theme: "Benda di Ruang Tamu", gridSize: 10, words: ["SOFA", "TELEVISI", "MEJA", "LAMPU", "KARPET", "BINGKAI", "JAM", "GORDEN", "REMOT", "KIPAS"] },
    { id: 10, theme: "Profesi & Pekerjaan", gridSize: 10, words: ["DOKTER", "GURU", "POLISI", "PILOT", "PETANI", "NELAYAN", "KOKI", "ARSITEK", "TENTARA", "PENULIS"] },
    { id: 11, theme: "Olahraga Populer", gridSize: 10, words: ["SEPAKBOLA", "BASKET", "TENIS", "RENGGANG", "BOLA_VOLI", "LARI", "SENAM", "PANAHAN", "TINJU", "KARATE"] },
    { id: 12, theme: "Alat Tulis Sekolah", gridSize: 10, words: ["PENSIL", "PULPEN", "PENGHAPUS", "PENGGARIS", "BUKU", "BUKU_TULIS", "TAS", "RAUTAN", "SPIDOL", "KERTAS"] },
    { id: 13, theme: "Hewan Air/Laut", gridSize: 10, words: ["LUMBALUMBA", "PAUS", "HIU", "GURITA", "KEPITING", "UDANG", "KERANG", "BINTANGLAUT", "IKAN", "CUMI"] },
    { id: 14, theme: "Musim & Fenomena Alam", gridSize: 10, words: ["HUJAN", "PANAS", "SALJU", "GUGUR", "SEMI", "BADAI", "AWAN", "PELANGI", "PETIR", "ANGIN"] },
    { id: 15, theme: "Makanan Khas Indonesia", gridSize: 10, words: ["RENDANG", "SATE", "BAKSO", "SOTO", "GUDEG", "GADO_GADO", "PEMPEK", "NASIGORENG", "RAWON", "SERABI"] },

    // === MEDIUM LEVELS (16 - 35): Grid 13x13, Arah Bolak-Balik, 12 Kata ===
    { id: 16, theme: "Ilmu Pengetahuan Alam", gridSize: 13, words: ["BIOLOGI", "FISIKA", "KIMIA", "ASTRONOMI", "GEOLOGI", "EKOLOGI", "ANATOMI", "BOTANI", "ZOOLOGI", "GENETIKA", "EVOLUSI", "SITOLOGI"] },
    { id: 17, theme: "Unsur Kimia Logam", gridSize: 13, words: ["ALUMINIUM", "TEMBAGA", "NATRIUM", "KALSIUM", "ZATBESI", "MAGNESIUM", "PLUMBUM", "MERKURI", "PLATINA", "TITANIUM", "KROMIUM", "LITIUM"] },
    { id: 18, theme: "Kerajaan Di Nusantara", gridSize: 13, words: ["MAJAPAHIT", "SRIWIJAYA", "SINGASARI", "TARUMANEGARA", "KUTAI", "PAJADJARAN", "MATARAM", "SAMUDERAPASAI", "DEMAK", "TERNATE", "TIDORE", "GOWA"] },
    { id: 19, theme: "Ibukota Negara Eropa", gridSize: 13, words: ["LONDON", "PARIS", "BERLIN", "ROMA", "MADRID", "AMSTERDAM", "MOSKOW", "WINA", "ATHENA", "LISABON", "BRUSEL", "STOCKHOLM"] },
    { id: 20, theme: "Sistem Organ Manusia", gridSize: 13, words: ["PENCERNAAN", "PERNAPASAN", "PEREDARANDARAH", "SARAF", "EKSKRESI", "REPRODUKSI", "ENDOKRIN", "OTOT", "RANGKA", "IMUNITAS", "LIMFATIK", "INTEGUMEN"] },
    { id: 21, theme: "Situs Sejarah Dunia", gridSize: 13, words: ["PIRAMIDA", "COLOSSEUM", "BOROBUDUR", "MACHUPICCHU", "TAJMAHAL", "CHICHENITZA", "PETRA", "STONEHENGE", "ACROPOLIS", "ALHAMBRA", "POMPEII", "PRAMBANAN"] },
    { id: 22, theme: "Mata Uang Global", gridSize: 13, words: ["RUPIAH", "DOLLAR", "EURO", "YEN", "POUNDSTERLING", "WON", "RUPEE", "DINAR", "DIRHAM", "PESO", "FRANC", "RINGGIT"] },
    { id: 23, theme: "Alat Ukur Ilmiah", gridSize: 13, words: ["TERMOMETER", "BAROMETER", "MIKROSKOP", "TELESKOP", "SEISMOGRAF", "SPEEDOMETER", "VOLTMETER", "AMPEREMETER", "ALTIMETER", "ANEMOMETER", "KOMPAS", "HIGROMETER"] },
    { id: 24, theme: "Komputer & Internet", gridSize: 13, words: ["JAVASCRIPT", "ALGORITMA", "DATABASE", "HARDWARE", "SOFTWARE", "INTERNET", "PROSESOR", "MOTHERBOARD", "ROUTER", "FIREWALL", "FIRMWARE", "BROWSER"] },
    { id: 25, theme: "Mitologi Kuno Yunani", gridSize: 13, words: ["ZEUS", "HERCULES", "POSEIDON", "HADES", "APHRODITE", "APOLLO", "ATHENA", "PEGASUS", "CENTAUR", "MEDUSA", "MINOTAUR", "ODYSSEY"] },
    { id: 26, theme: "Gunung & Pegunungan", gridSize: 13, words: ["EVEREST", "KILIMANJARO", "FUJI", "HIMALAYA", "ANDES", "ALPEN", "KERINCI", "SEMERU", "RINJANI", "BROMO", "KINABALU", "VESUVIUS"] },
    { id: 27, theme: "Nutrisi & Zat Makanan", gridSize: 13, words: ["KARBOHIDRAT", "PROTEIN", "VITAMIN", "MINERAL", "GLUKOSA", "KALSIUM", "ZATBESI", "MAGNESIUM", "YODIUM", "AMINO", "SERAT", "KOLESTEROL"] },
    { id: 28, theme: "Alat Musik Orkestra", gridSize: 13, words: ["SAXOPHONE", "TROMPET", "FLUTE", "BIOLA", "CELLO", "KONTRABAS", "KLARINET", "OBOE", "TROMBONE", "TIMPANI", "HARPA", "PIANO"] },
    { id: 29, theme: "Istilah Geografi Alam", gridSize: 13, words: ["STALAKTIT", "STALAGMIT", "SEDIMENTASI", "KHATULISTIWA", "SAMUDRA", "EROSI", "ABRASI", "ESTUARI", "BIOSFER", "ATMOSFER", "LITOSFER", "HIDROSFER"] },
    { id: 30, theme: "Pahlawan Nasional Indonesia", gridSize: 13, words: ["SUKARNO", "MOH_HATTA", "SUDIRMAN", "DIPONEGORO", "KARTINI", "PATTIMURA", "HASANUDDIN", "IMAMBONJOL", "CUTNYAKDIEN", "ANTASARI", "AGUSSALIM", "SUTOMO"] },
    { id: 31, theme: "Cabang Ilmu Sosial", gridSize: 13, words: ["ANTROPOLOGI", "SOSIOLOGI", "GEOGRAFI", "HUKUM", "EKONOMI", "SEJARAH", "POLITIK", "PSIKOLOGI", "LINGUISTIK", "EDUKASI", "KRIMINOLOGI", "KOMUNIKASI"] },
    { id: 32, theme: "Flora & Fauna Langka", gridSize: 13, words: ["RAFFLESIA", "KOMODO", "ORANGUTAN", "CENDRAWASIH", "BADAK_BERCULA", "ANOA", "HARIMAU_SUMATERA", "JALAK_BALI", "TARSIUS", "MANTABRAY", "KANGURU_POHON"] },
    { id: 33, theme: "Geometri Matematika", gridSize: 13, words: ["ALJABAR", "KALKULUS", "TRIGONOMETRI", "STATISTIKA", "GEOMETRI", "MATRIKS", "LOGARITMA", "DIAGRAM", "VEKTOR", "PECAHAN", "ALGORITMA", "FRAKTAL"] },
    { id: 34, theme: "Sastra Klasik & Penulis", gridSize: 13, words: ["SHAKESPEARE", "PRAMOEDYA", "CHAIRIL_ANWAR", "RENDRA", "SUTARDJI", "ANTON_CHEKHOV", "HOMERUS", "MARAH_ROSLI", "SITOR_SITUMORANG", "GOENAWAN", "ANWAR", "TOLSTOY"] },
    { id: 35, theme: "Suku Bangsa Indonesia", gridSize: 13, words: ["MINANGKABAU", "DAYAK", "TORAJA", "ASMAT", "BADUY", "BUGIS", "BALI", "BATAK", "MADURA", "BETAWI", "AMBON", "PAPUA"] },

    // === HARD LEVELS (36 - 50): Grid 15x15, Sangat Padat, 15 Kata Kompleks ===
    { id: 36, theme: "Kecerdasan Buatan & IT", gridSize: 15, words: ["ARTIFISIAL", "ROBOTIKA", "BLOCKCHAIN", "CYBERSECURITY", "NEURALNETWORK", "DEEPLEARNING", "DATAMINING", "CRYPTOGRAPHY", "CLOUDCOMPUTING", "QUANTUMCOMPUTING", "BIGDATA", "AUTOMATION", "METAVERSE", "BIOINFORMATIKA", "MICROCONTROLLER"] },
    { id: 37, theme: "Fisika Kuantum & Astrofisika", gridSize: 15, words: ["RELATIVITAS", "TERMODINAMIKA", "MECHANICSKUANTUM", "SUPERNOVA", "BLACKHOLE", "GRAVITASI", "DARKMATTER", "FOTON", "QUARK", "NEUTRINO", "SINGULARITAS", "WORMHOLE", "KOSMOLOGI", "RADIOAKTIF", "ANTIMATTER"] },
    { id: 38, theme: "Biokimia & Genetika Molekuler", gridSize: 15, words: ["FOTOSINTESIS", "KROMOSOM", "MITOKONDRIA", "NUKLEOTIDA", "ASAMAMINO", "RIBOSOM", "REPLIKASIDNA", "METABOLISME", "ENZIMKATALIS", "GLIKOLISIS", "SINTESISPROTEIN", "HEMOGLOBIN", "SITOPLASMA", "BIOTEKNOLOGI", "GENOTIP"] },
    { id: 39, theme: "Arsitektur Megah Dunia", gridSize: 15, words: ["BURJKHALIFA", "EIFFELTOWER", "EMPIRESTATE", "PENTAGON", "SAGRADAFAMILIA", "SYDNEYOPERA", "TAIPEI101", "KREMLIN", "BUCKINGHAM", "PARTHENON", "COLOSSEUM", "NOTREDAME", "TAJMAHAL", "CNTOWER", "PETRONAS"] },
    { id: 40, theme: "Geopolitik & Hukum Global", gridSize: 15, words: ["DIPLOMASI", "KEDAULATAN", "BILATERAL", "MULTILATERAL", "KONSTITUSI", "YURISDIKSI", "SANGKETA", "AMBASSADOR", "RATIFIKASI", "HEGEMONI", "GEOPOLITIK", "SANKSIEKONOMI", "FEDERASI", "REPUBLIK", "MONARKI"] },
    { id: 41, theme: "Zat Aditif & Farmakologi", gridSize: 15, words: ["PARASETAMOL", "ANTIBIOTIK", "ANESTESI", "VAKSINASI", "INSULIN", "PENISILIN", "ANALGESIK", "ANTISEPTIK", "PLACEBO", "STIMULAN", "SEDATIF", "IMUNOSUPRESAN", "SUPLEMEN", "HISTAMIN", "TOKSIN"] },
    { id: 42, theme: "Ekologi & Krisis Global", gridSize: 15, words: ["REBOISASI", "DEFORESTASI", "EFEKRUMAHKACA", "BIODIVERSITAS", "PEMANASANGLOBAL", "EMISIKARBON", "OZONOSFER", "EUTROFIKASI", "KONSERSVASI", "PERUBAHANIKLIM", "POLUSIUDARA", "ECOSYSTEM", "PERMAKULTUR", "AGROFORESTRI", "SUSTAINABILITY"] },
    { id: 43, theme: "Filsafat & Aliran Pemikiran", gridSize: 15, words: ["EKSISTENSIALISME", "RASIONALISME", "EMPIRISME", "IDEALISME", "PRAGMATISME", "STOISISME", "STALINISME", "KAPITALISME", "SOSIALISME", "HUMANISME", "NIHILISME", "FENOMENOLOGI", "EPISTEMOLOGI", "LOGIKA", "ETIKA"] },
    { id: 44, theme: "Zaman Geologi Purba", gridSize: 15, words: ["PALEOZOIKUM", "MESOZOIKUM", "KENOZOIKUM", "KAMBRIUM", "JURASIK", "KRETASEUS", "TRIASIK", "PERMIAN", "DEVONIAN", "SILURIAN", "ORDOVISIUM", "PLEISTOSEN", "HOLOSEN", "MIOSEN", "EOSEN"] },
    { id: 45, theme: "Samudra Dalam & Oseanografi", gridSize: 15, words: ["PALUNGMARIANA", "BATIPELAGIK", "HIDROTERMAL", "TERMOKLIN", "BIOLUMINESENSI", "ARUSLAUT", "CORALREEF", "TERUMBUKARANG", "PLANKTON", "EKOSISTEMLAUT", "SALINITAS", "ABISAL", "BENTOS", "NEKTON", "TSUNAMIGENIK"] },
    { id: 46, theme: "Seni Rupa & Aliran Lukis", gridSize: 15, words: ["RENAISSANCE", "IMPRESIONISME", "EKSPRESIONISME", "SUREALISME", "KUBISME", "ROMANTISISME", "MINIMALISME", "ABSTRAK", "MONALISA", "REMBRANDT", "VINCENTVANGOGH", "PABLOPICASSO", "MICHELANGELO", "KALIGRAFI", "NATURALISME"] },
    { id: 47, theme: "Kedokteran & Diagnostik Modern", gridSize: 15, words: ["ELEKTROKARDIOGRAM", "MIKROBIOLOGI", "RADIOTERAPI", "KEMOTERAPI", "ENDOSKOPI", "LAPAROSKOPI", "TOMOGRAFI", "RESONANSIMAGNETIK", "HEMODIALISIS", "ANGIOGRAFI", "ULTRASOUND", "BIOPSI", "PATOLOGI", "EPIDEMIOLOGI", "IMUNOLOGI"] },
    { id: 48, theme: "Lembaga Astronomi & Ruang Angkasa", gridSize: 15, words: ["ASTRONAUT", "KOSMONAUT", "ROKETBOOSTER", "SATELLITE", "TELESKOPEHUBBLE", "JAMESWEBB", "SPACESHUTTLE", "STASIUNLUARANGKASA", "ROVERMARS", "EXOPLANET", "ASTEROIDBELT", "METEORIT", "GRAVITASIKURANG", "ORBITAL", "PROPULSI"] },
    { id: 49, theme: "Instrumen Ekonomi Makro", gridSize: 15, words: ["INFLASI", "DEFLASI", "DEPRESIEKONOMI", "PRODUKDOMESTIK", "KURSVALUTA", "FISKAL", "MONETER", "SUKUBUNGA", "LIKUIDITAS", "OBLIGASI", "PORTOFOLIO", "REKSASEDANA", "SAHAM", "KAPITALISASI", "NERACADAGANG"] },
    { id: 50, theme: "LEVEL FINAL: Kosmologi & Dimensi", gridSize: 16, words: ["SINGULARITASDINI", "MULTIVERSE", "STRINGTHEORY", "ANTIMATTERBOMB", "EVENTHORIZON", "GRAVITON", "DARKENERGY", "KOSMOLOGIMODERN", "WORMHOLESPACE", "TEORISEGALAHAL", "QUARKGLUON", "THERMODYNAMICS", "ASTROBIOLOGI", "SPACETIMECURVE", "CHRONOLOGY"] }
];

// STATE MANAGEMENT GAME
let currentLevelIndex = 0;
let unlockedLevel = 1;
let gridSize, wordsToFind, foundWords, gridMatrix;
let isSelecting = false, selectedCells = [], startCell = null;
let isMuted = false;

// WEB AUDIO SYSTEM - ZEN AMBIENT & NATURE WAVE FX
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let bgOsc1 = null, bgOsc2 = null, bgGain = null, lfo = null;

function startSinematicBacksound() {
    if (bgOsc1 || isMuted) return;

    // 1. Menggunakan Buffer Noise (Lebih alami daripada suara digital murni)
    const bufferSize = audioCtx.sampleRate * 2; // 2 detik loop
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    
    // Mengisi buffer dengan White Noise
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }

    // 2. Filter Lembut (Low-Pass Filter)
    // Inilah rahasianya: memotong frekuensi tinggi agar suaranya "mendem" dan tidak menusuk telinga
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, audioCtx.currentTime); // Hanya suara frekuensi rendah yang lolos

    // 3. Node Sumber
    const noiseSource = audioCtx.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;

    // 4. Volume Halus
    bgGain = audioCtx.createGain();
    bgGain.gain.setValueAtTime(0.01, audioCtx.currentTime); // Volume sangat rendah

    // Hubungkan: Source -> Filter -> Gain -> Speaker
    noiseSource.connect(filter);
    filter.connect(bgGain);
    bgGain.connect(audioCtx.destination);

    noiseSource.start();
    bgOsc1 = noiseSource; // Menyimpan referensi untuk dihentikan saat mute
}

function playSFX(action) {
    if (isMuted) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (action === 'correct') { 
        // Melodi Lonceng Sukses (Arpeggio)
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.16); // G5
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        osc.start(); osc.stop(audioCtx.currentTime + 0.3);
    } else if (action === 'wrong') { 
        // Suara Getaran Salah (Low Sawtooth Dampened)
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(110, audioCtx.currentTime);
        osc.frequency.linearRampToValueAtTime(55, audioCtx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        osc.start(); osc.stop(audioCtx.currentTime + 0.2);
        
        // Animasi Shake (Getar) Efek Visual di Grid Komponen
        const box = document.getElementById('grid-container-box');
        if (box) {
            box.classList.add('shake-effect');
            setTimeout(() => box.classList.remove('shake-effect'), 300);
        }
    }
}

function toggleMute() {
    isMuted = !isMuted;
    const btn = document.getElementById('audio-toggle');
    if (isMuted) {
        btn.innerText = "🔇 Musik: Mati";
        if(bgOsc1) { 
            bgOsc1.stop(); bgOsc2.stop(); lfo.stop(); 
            bgOsc1 = null; bgOsc2 = null; lfo = null; 
        }
    } else {
        btn.innerText = "🔊 Musik: Zen Ambient";
        if(audioCtx.state === 'suspended') audioCtx.resume();
        startSinematicBacksound();
    }
}

// SCREEN NAVIGATOR CONTROLLER
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    if (screenId === 'level-screen') renderLevelSelection();
    if (screenId === 'game-screen') {
        if(audioCtx.state === 'suspended') audioCtx.resume();
        startSinematicBacksound();
    }
}

function exitToLevels() { showScreen('level-screen'); }

function renderLevelSelection() {
    const container = document.getElementById('level-grid-selection');
    if (!container) return;
    container.innerHTML = '';
    
    // Auto Load Progress Pemain lewat Local Storage Browser
    const savedProgress = localStorage.getItem('quest_odyssey_level');
    if (savedProgress) unlockedLevel = parseInt(savedProgress);

    triviaLevels.forEach((lvl, idx) => {
        const card = document.createElement('div');
        card.classList.add('level-card');
        card.innerText = lvl.id;
        if (lvl.id <= unlockedLevel) {
            card.onclick = () => { currentLevelIndex = idx; showScreen('game-screen'); initGame(); };
        } else {
            card.classList.add('locked');
        }
        container.appendChild(card);
    });
}

// ALGORITMA PENYUSUNAN LABIRIN KATA (CORE LOGIC)
function initGame() {
    const data = triviaLevels[currentLevelIndex];
    gridSize = data.gridSize;
    wordsToFind = data.words.map(w => w.toUpperCase());
    foundWords = [];
    selectedCells = [];

    document.getElementById('current-level').innerText = data.id;
    document.getElementById('theme-name').innerText = data.theme;
    document.getElementById('score').innerText = '0';
    document.getElementById('total-words').innerText = wordsToFind.length;

    createGridMatrix();
    placeWords();
    fillEmptySpaces();
    renderGrid();
    renderWordList();
}

function createGridMatrix() {
    gridMatrix = Array(gridSize).fill(null).map(() => Array(gridSize).fill(''));
}

function placeWords() {
    const currentLvlId = triviaLevels[currentLevelIndex].id;
    wordsToFind.forEach(word => {
        let placed = false;
        let attempts = 0;
        
        while (!placed && attempts < 350) {
            let direction = Math.random() > 0.5 ? 'H' : 'V';
            
            // ATURAN KESULITAN: Jika Level > 15, kata bisa disisipkan secara terbalik (Reverse)
            let isReverse = false;
            if (currentLvlId > 15) {
                isReverse = Math.random() > 0.5;
            }
            
            const row = Math.floor(Math.random() * gridSize);
            const col = Math.floor(Math.random() * gridSize);
            
            let wordToPlace = isReverse ? word.split('').reverse().join('') : word;

            if (canPlaceWord(wordToPlace, row, col, direction)) {
                for (let i = 0; i < wordToPlace.length; i++) {
                    if (direction === 'H') gridMatrix[row][col + i] = wordToPlace[i];
                    else gridMatrix[row + i][col] = wordToPlace[i];
                }
                placed = true;
            }
            attempts++;
        }
    });
}

function canPlaceWord(word, row, col, direction) {
    if (direction === 'H' && col + word.length > gridSize) return false;
    if (direction === 'V' && row + word.length > gridSize) return false;
    for (let i = 0; i < word.length; i++) {
        const char = direction === 'H' ? gridMatrix[row][col + i] : gridMatrix[row + i][col];
        if (char !== '' && char !== word[i]) return false;
    }
    return true;
}

function fillEmptySpaces() {
    const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let r = 0; r < gridSize; r++) {
        for (let c = 0; c < gridSize; c++) {
            if (gridMatrix[r][c] === '') {
                gridMatrix[r][c] = abc[Math.floor(Math.random() * abc.length)];
            }
        }
    }
}

function renderGrid() {
    const gridContainer = document.getElementById('word-grid');
    if (!gridContainer) return;
    gridContainer.innerHTML = '';
    gridContainer.style.gridTemplateColumns = `repeat(${gridSize}, 40px)`;

    for (let r = 0; r < gridSize; r++) {
        for (let c = 0; c < gridSize; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.innerText = gridMatrix[r][c];
            cell.dataset.row = r; cell.dataset.col = c;

            // Input Handling Multi-platform (Desktop Mouse + Smartphone Touchscreen)
            cell.addEventListener('mousedown', startSelection);
            cell.addEventListener('mouseenter', enterSelection);
            cell.addEventListener('touchstart', handleTouchStart, {passive: false});
            cell.addEventListener('touchmove', handleTouchMove, {passive: false});
            gridContainer.appendChild(cell);
        }
    }
    window.removeEventListener('mouseup', endSelection);
    window.addEventListener('mouseup', endSelection);
    window.removeEventListener('touchend', endSelection);
    window.addEventListener('touchend', endSelection);
}

function renderWordList() {
    const listContainer = document.getElementById('word-list');
    if (!listContainer) return;
    listContainer.innerHTML = '';
    wordsToFind.forEach(word => {
        const li = document.createElement('li');
        li.innerText = word.replace(/_/g, " "); // Visualisasi underscore diubah menjadi spasi kosong
        li.id = `word-${word}`;
        listContainer.appendChild(li);
    });
}

// MECHANICS DRAG SELECTION LABELS
function startSelection(e) {
    if(!e.target.classList.contains('cell')) return;
    isSelecting = true; startCell = e.target;
    selectedCells = [startCell]; startCell.classList.add('selected');
}

function enterSelection(e) {
    if (!isSelecting || !e.target.classList.contains('cell')) return;
    highlightPath(e.target);
}

function handleTouchStart(e) {
    isSelecting = true;
    const touch = e.touches[0];
    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    if(target && target.classList.contains('cell')) {
        startCell = target; selectedCells = [startCell]; startCell.classList.add('selected');
    }
    e.preventDefault();
}

function handleTouchMove(e) {
    if(!isSelecting) return;
    const touch = e.touches[0];
    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    if(target && target.classList.contains('cell')) highlightPath(target);
    e.preventDefault();
}

function highlightPath(currentCell) {
    const startRow = parseInt(startCell.dataset.row);
    const startCol = parseInt(startCell.dataset.col);
    const currRow = parseInt(currentCell.dataset.row);
    const currCol = parseInt(currentCell.dataset.col);

    // Kunci jalur geser agar lurus Horizontal atau Vertikal saja
    if (startRow === currRow || startCol === currCol) {
        document.querySelectorAll('.cell.selected').forEach(c => c.classList.remove('selected'));
        selectedCells = [];
        const rowStep = startRow === currRow ? 0 : (currRow > startRow ? 1 : -1);
        const colStep = startCol === currCol ? 0 : (currCol > startCol ? 1 : -1);
        let r = startRow, c = startCol;
        while (true) {
            const cell = document.querySelector(`[data-row='${r}'][data-col='${c}']`);
            if (cell) { cell.classList.add('selected'); selectedCells.push(cell); }
            if (r === currRow && c === currCol) break;
            r += rowStep; c += colStep;
        }
    }
}

function endSelection() {
    if (!isSelecting) return;
    isSelecting = false;
    const selectedWord = selectedCells.map(cell => cell.innerText).join('');
    const reversedWord = selectedWord.split('').reverse().join('');
    let matchWord = null;

    if (wordsToFind.includes(selectedWord) && !foundWords.includes(selectedWord)) matchWord = selectedWord;
    else if (wordsToFind.includes(reversedWord) && !foundWords.includes(reversedWord)) matchWord = reversedWord;

    if (matchWord) {
        playSFX('correct');
        selectedCells.forEach(cell => { cell.classList.remove('selected'); cell.classList.add('found'); });
        foundWords.push(matchWord);
        const element = document.getElementById(`word-${matchWord}`);
        if(element) element.classList.add('found');
        document.getElementById('score').innerText = foundWords.length;
        if (foundWords.length === wordsToFind.length) handleLevelWin();
    } else {
        if(selectedCells.length > 1) playSFX('wrong');
        selectedCells.forEach(cell => cell.classList.remove('selected'));
    }
    selectedCells = [];
}

// WIN TRIGGER CONDITIONS
function handleLevelWin() {
    setTimeout(() => {
        const nextLvl = triviaLevels[currentLevelIndex].id + 1;
        if (nextLvl > unlockedLevel && nextLvl <= triviaLevels.length) {
            unlockedLevel = nextLvl;
            localStorage.setItem('quest_odyssey_level', unlockedLevel);
        }
        if (currentLevelIndex === triviaLevels.length - 1) {
            alert('🏆 KEBANGGAAN MUTLAK! Anda berhasil mengarungi seluruh 50 dimensi ilmu dan menamatkan Trivia Quest: Word Odyssey!');
            showScreen('main-menu');
        } else {
            alert(`Ekspedisi Kategori "${triviaLevels[currentLevelIndex].theme}" Tuntas! Gerbang Level Selanjutnya Berhasil Terbuka!`);
            exitToLevels();
        }
    }, 300);
}

// OPEN/CLOSE DIALOG MODAL GUIDE
function openModal() { document.getElementById('guide-modal').style.display = 'flex'; }
function closeModal() { document.getElementById('guide-modal').style.display = 'none'; }