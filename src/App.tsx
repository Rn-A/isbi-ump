import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Types
import { Program, Berita, UMKM, GaleriAlbum, GaleriFoto, Pendaftaran, Prestasi, ProfilData } from './types';

// Seed Data
import { 
  PROGRAM_SEED, 
  BERITA_SEED, 
  UMKM_SEED, 
  ALBUM_SEED, 
  FOTO_SEED, 
  PENDAFTARAN_SEED,
  KATEGORI_BERITA_SEED,
  KATEGORI_UMKM_SEED,
  PRESTASI_SEED,
  PROFIL_SEED
} from './data';

// Custom Components
import Header from './components/Header';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import AdminDashboard from './components/AdminDashboard';

// Page Views
import PageBeranda from './components/PageBeranda';
import PageProfil from './components/PageProfil';
import PageProgram from './components/PageProgram';
import PageBerita from './components/PageBerita';
import PageGaleri from './components/PageGaleri';
import PageUMKM from './components/PageUMKM';
import PageKontak from './components/PageKontak';
import PagePrestasi from './components/PagePrestasi';

// Safe helper to read from local storage and prevent JSON parsing errors
function getSafeLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) {
      return defaultValue;
    }
    const trimmed = saved.trim();
    if (
      !trimmed ||
      trimmed === 'undefined' || 
      trimmed === 'null' || 
      trimmed === '""' || 
      trimmed === '"undefined"' || 
      trimmed === '"null"' ||
      trimmed === 'null\n' ||
      trimmed === 'undefined\n'
    ) {
      // Clear any bad key to prevent future issues
      try {
        localStorage.removeItem(key);
      } catch (_) {}
      return defaultValue;
    }
    const parsed = JSON.parse(trimmed);
    
    // Safety check: ensure the type of parsed is matching the expected pattern
    if (parsed === null || parsed === undefined) {
      return defaultValue;
    }
    if (typeof parsed !== typeof defaultValue) {
      return defaultValue;
    }
    if (Array.isArray(defaultValue) !== Array.isArray(parsed)) {
      return defaultValue;
    }
    return parsed as T;
  } catch (e) {
    console.warn(`Failed to parse local storage key "${key}", clearing key:`, e);
    try {
      localStorage.removeItem(key);
    } catch (_) {}
    return defaultValue;
  }
}

// Safe helper to write to local storage and prevent saving invalid values like undefined/null
function safeSetLocalStorage<T>(key: string, value: T) {
  if (value === undefined || value === null) {
    try {
      localStorage.removeItem(key);
    } catch (_) {}
    return;
  }
  try {
    const serialized = JSON.stringify(value);
    if (serialized === undefined || serialized === 'undefined' || serialized === 'null' || serialized === '') {
      try {
        localStorage.removeItem(key);
      } catch (_) {}
      return;
    }
    localStorage.setItem(key, serialized);
  } catch (e) {
    console.warn(`Failed to set local storage key "${key}":`, e);
  }
}

export default function App() {
  // --- STATE WITH LOCAL STORAGE PERSISTENCE ---
  const [programs, setPrograms] = useState<Program[]>(() => {
    return getSafeLocalStorage('isbi_programs', PROGRAM_SEED);
  });

  const [beritaList, setBeritaList] = useState<Berita[]>(() => {
    return getSafeLocalStorage('isbi_berita', BERITA_SEED);
  });

  const [umkmList, setUmkmList] = useState<UMKM[]>(() => {
    return getSafeLocalStorage('isbi_umkm', UMKM_SEED);
  });

  const [albums, setAlbums] = useState<GaleriAlbum[]>(() => {
    return getSafeLocalStorage('isbi_albums', ALBUM_SEED);
  });

  const [photos, setPhotos] = useState<GaleriFoto[]>(() => {
    return getSafeLocalStorage('isbi_photos', FOTO_SEED);
  });

  const [pendaftaranList, setPendaftaranList] = useState<Pendaftaran[]>(() => {
    return getSafeLocalStorage('isbi_pendaftaran', PENDAFTARAN_SEED);
  });

  const [prestasiList, setPrestasiList] = useState<Prestasi[]>(() => {
    return getSafeLocalStorage('isbi_prestasi', PRESTASI_SEED);
  });

  const [profilData, setProfilData] = useState<ProfilData>(() => {
    return getSafeLocalStorage('isbi_profil', PROFIL_SEED);
  });

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<string>('beranda');
  
  // News detail link target
  const [selectedBerita, setSelectedBerita] = useState<Berita | null>(null);

  // Form enrollment target
  const [prefilledProgramId, setPrefilledProgramId] = useState<string>('');

  // Admin authentication session
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('isbi_admin_session') === 'true';
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  // --- SAVE TO LOCALSTORAGE ON UPDATES ---
  useEffect(() => {
    safeSetLocalStorage('isbi_programs', programs);
  }, [programs]);

  useEffect(() => {
    safeSetLocalStorage('isbi_berita', beritaList);
  }, [beritaList]);

  useEffect(() => {
    safeSetLocalStorage('isbi_umkm', umkmList);
  }, [umkmList]);

  useEffect(() => {
    safeSetLocalStorage('isbi_albums', albums);
  }, [albums]);

  useEffect(() => {
    safeSetLocalStorage('isbi_photos', photos);
  }, [photos]);

  useEffect(() => {
    safeSetLocalStorage('isbi_pendaftaran', pendaftaranList);
  }, [pendaftaranList]);

  useEffect(() => {
    safeSetLocalStorage('isbi_prestasi', prestasiList);
  }, [prestasiList]);

  useEffect(() => {
    safeSetLocalStorage('isbi_profil', profilData);
  }, [profilData]);

  // --- ACTIONS ---
  const handleLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    localStorage.setItem('isbi_admin_session', 'true');
    setActiveTab('admin');
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('isbi_admin_session');
    if (activeTab === 'admin') {
      setActiveTab('beranda');
    }
  };

  const handleResetData = () => {
    setPrograms(PROGRAM_SEED);
    setBeritaList(BERITA_SEED);
    setUmkmList(UMKM_SEED);
    setAlbums(ALBUM_SEED);
    setPhotos(FOTO_SEED);
    setPendaftaranList(PENDAFTARAN_SEED);
    setPrestasiList(PRESTASI_SEED);
    setProfilData(PROFIL_SEED);
    setSelectedBerita(null);
  };

  // --- DYNAMIC VIEW ROUTER ---
  const renderActiveView = () => {
    switch (activeTab) {
      case 'beranda':
        return (
          <PageBeranda 
            programs={programs}
            beritaList={beritaList}
            umkmList={umkmList}
            photos={photos}
            setActiveTab={setActiveTab}
            setSelectedBerita={setSelectedBerita}
          />
        );
      case 'profil':
        return <PageProfil profilData={profilData} />;
      case 'program':
        return (
          <PageProgram 
            programs={programs}
            setActiveTab={setActiveTab}
            setPrefilledProgramId={setPrefilledProgramId}
          />
        );
      case 'berita':
        return (
          <PageBerita 
            beritaList={beritaList}
            kategoriBerita={KATEGORI_BERITA_SEED}
            selectedBerita={selectedBerita}
            setSelectedBerita={setSelectedBerita}
          />
        );
      case 'prestasi':
        return (
          <PagePrestasi 
            prestasiList={prestasiList}
          />
        );
      case 'galeri':
        return (
          <PageGaleri 
            albums={albums}
            photos={photos}
          />
        );
      case 'umkm':
        return (
          <PageUMKM 
            umkmList={umkmList}
            kategoriUMKM={KATEGORI_UMKM_SEED}
          />
        );
      case 'kontak':
        return (
          <PageKontak 
            programs={programs}
            prefilledProgramId={prefilledProgramId}
            setPrefilledProgramId={setPrefilledProgramId}
            pendaftaranList={pendaftaranList}
            setPendaftaranList={setPendaftaranList}
          />
        );
      case 'admin':
        if (!isAdminLoggedIn) {
          // Lock tab if not logged in
          return (
            <div className="py-24 px-6 text-center max-w-md mx-auto">
              <h3 className="font-display font-black text-xl text-slate-800">Akses Terkunci</h3>
              <p className="text-slate-500 text-xs mt-2">Silakan klik tombol login admin di pojok atas untuk mengakses konsol kontrol BKA.</p>
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="mt-6 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl"
              >
                Login Sekarang
              </button>
            </div>
          );
        }
        return (
          <AdminDashboard 
            programs={programs}
            setPrograms={setPrograms}
            beritaList={beritaList}
            setBeritaList={setBeritaList}
            umkmList={umkmList}
            setUmkmList={setUmkmList}
            albums={albums}
            setAlbums={setAlbums}
            photos={photos}
            setPhotos={setPhotos}
            pendaftaranList={pendaftaranList}
            setPendaftaranList={setPendaftaranList}
            prestasiList={prestasiList}
            setPrestasiList={setPrestasiList}
            profilData={profilData}
            setProfilData={setProfilData}
            kategoriBerita={KATEGORI_BERITA_SEED}
            kategoriUMKM={KATEGORI_UMKM_SEED}
            onResetData={handleResetData}
          />
        );
      default:
        return <PageBeranda programs={programs} beritaList={beritaList} umkmList={umkmList} photos={photos} setActiveTab={setActiveTab} setSelectedBerita={setSelectedBerita} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-emerald-500 selection:text-white" id="isbi-ump-app">
      {/* Global Navigation Header */}
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAdminLoggedIn={isAdminLoggedIn}
        onLogout={handleLogout}
        onOpenLogin={() => setIsLoginModalOpen(true)}
      />

      {/* Main Page Stage with elegant enter-fade-in transition */}
      <main className="flex-1 w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (selectedBerita ? `-${selectedBerita.id}` : '')}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="w-full h-full"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Multi-Column Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Admin Login Portal Overlay Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
