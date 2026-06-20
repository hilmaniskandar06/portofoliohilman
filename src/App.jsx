import { useEffect, useRef, useState } from 'react';
import { supabase } from './supabaseClient';

// ─── Preset Color Swatches ────────────────────────────────────────────────────
const COLOR_SWATCHES = [
  '#E0F2F1', '#FCE4EC', '#E8EAF6', '#F3E5F5',
  '#FFF3E0', '#E1F5FE', '#F9FBE7', '#FFFDE7',
  '#FCEEE8', '#E8F5E9', '#EDE7F6', '#FFF8E1',
  '#FFFFFF', '#F5F5F5', '#ECEFF1', '#E3F2FD',
];

// ─── Default Data ─────────────────────────────────────────────────────────────
const DEFAULT_CATEGORIES = ['UI/UX Design', 'Branding', 'Typography', 'Motion', 'Web Design', 'App Design', 'Product', 'Editorial'];

const DEFAULT_PROJECTS = [
  { id: 1, title: 'Aura App', category: 'UI/UX Design', bgColor: '#E0F2F1', description: 'Aplikasi wellness dengan desain yang tenang dan bersih, mengutamakan kesederhanaan.', link: '', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHltxFvrRW4nf2WT3Zu-On1ShScuQk4r_evIT_xt--oHqgTztEB8GxWT8FCLtUl-XryilFx3g2pMiUpVdhlwLHBLYfa_lCcO01r5byZkJNdZ3Uv-cDskHoi3XsRUd7HHwkPSBN4srcD7Vkpzz5VvwpNQyZajHMTeVjPRZmH7TtJqFfz8w_D1hR4wA3JqUt00T5GFmqIgE0cV9WiXbModjkJa7Tkk2z50WOeDSOv3dstLX05tandr939xAW22Yo-55_aLxkj87dPwM' },
  { id: 2, title: 'Lumina Identity', category: 'Branding', bgColor: '#FCE4EC', description: 'Identitas merek premium untuk studio fotografi berbasis di Jakarta.', link: '', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKi15JTXD_KLKGm-4JXhqMG5fToBxhRjZe91GeUUcTitiz1kV9nom8V53x2eRMVHaqCd4-uXJPtbNNdJ8i7P4GFdoJcrIkbRXnkVZu-XkcMiHI-b-zdLHR5uKNzNWB-fV0BdH5lF-mtqtdC-YKI31RN5XpcrykfLJEEYxaVhsmmyw_MKvxEPfl8j7BRJP92e7oj0zxi13KIHW0wOUsWl2sksK1UYbSOgy4QqGe-kN2bg9rIVzTLKsKGJVL6B0quIbTyF-Vjb_-Ss0' },
  { id: 3, title: 'Kinetica Type', category: 'Typography', bgColor: '#E8EAF6', description: 'Eksplorasi tipografi kinetik untuk judul majalah digital.', link: '', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA46-NwLkJWey-etFBz7dozQCjUcO8A_yQCuE79FK-XdJ28DjxN5PJMzrUjFn_ka7Hz7NlBL3UxZ9MItYHbXCpNuoqI0r2V2URfp8WzI8CuV4vjBSnyn6hNh-iCaSb1Xgvu_l5H_eIx69Cl2YtpZzh7T3SV7dNS-loC9sSDPXHQFGw_bcjd7--u9fiCRxcwfEmV4YjmRXytmTcFy_h39PYP_L3eeRYXBToG39D1Uvwc8ikhssb9Tmpxrde2lzHmL2Ql4Pjpp1UoKtc' },
  { id: 4, title: 'Flux Animation', category: 'Motion', bgColor: '#F3E5F5', description: 'Animasi transisi halaman yang halus untuk aplikasi fintech.', link: '', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwVjcysnGpeV57hd18J2NCt1ujxGEv3jkCVYJK3ds6X42_OkGY9dOUebpMMKUpESKZ9SUnxdrskfCe7pRcFGJXUAKKvhk5OqseCsY1EZpoEWaeczdPgMRJXKG0FUx4hzCHVxLj-lh16JFJBOPZt92QyCXNMzgAzjYhcpLR-kGIM_hgzb1J8ZE6DhmJ7deaZpQwIQp5IZQTZmqRMXOZtDSYOiQaxCMPvfD0i8l8nfz1zNcD7M0gX71IQWTKrrsHNWUYQaw9k0LotY8' },
  { id: 5, title: 'Architrave Site', category: 'Web Design', bgColor: '#FFF3E0', description: 'Website portofolio untuk arsitek lokal dengan estetika minimalis.', link: 'https://example.com', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMsS62HU7Mr7icCk2_GSs1Aetp-6AZptFYyhL-MPtWbi8c8wMvt8w_UF7tET6B-4JWOxJuztuH30h2Cw4ZpZWD3zlPr_X02-Hmb8ijMMQ7xzwoAM0axq6kr3VKU4XDte7qNTF8C00LCUZxDsFPAxfhwsOZ4CDv-JWkXYMgP0OFGI-fQNOhCWJBf0w6GA_69PfSTnqerKdV_Zm2yTeYZYxJE-RparGZApbNZIgIVoCZMwzuGgQIuIO2HpnpQBAb4inWixDEq_ua4iE' },
  { id: 6, title: 'Zenith Meditate', category: 'App Design', bgColor: '#E1F5FE', description: 'UI meditasi bertema alam untuk aplikasi kesehatan mental.', link: '', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDE0cghOYpLrhqlpiW6Wd_lHInC3TikwqaVoqnm6wCJTOQSyIOqQynOAWXU_OrkO7d3OX44RUJPA80hqXYM9abx27mtb7XSDYp4a9VI8zOxf5PyGW_nodlQ3lAMnAJOLe3VxtcMC2beOh0ddbY53nsU01zm-ARhuwZZMGgSQGx8D8IPoi5nAy10tZ_dXNMD-4P-5QIMIzHB2mLgyvrM1T1QnBy1TDJPbyYZssy8iQOr_fHZehHQYzgUos0c27pMppezGZMUkjUcJv8' },
  { id: 7, title: 'Nova Watch UI', category: 'Product', bgColor: '#F9FBE7', description: 'Antarmuka jam tangan pintar dengan fokus pada keterbacaan dan keeleganan.', link: '', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASu7Yk1dky_ICwGl88cLyT_zXZBLA-loD3iE5NRRdk99iY8EprNkYXsc5OQDC7lGlYAyqQ051HzhR7_brQ2-vboxlRrZFJ1M6PXa9cJVPPyRiM1SdlQUaxZecVnoMUCQKzDLvFN5Odf6upTnGOw2Ll2v-i6EBeNAai0DiRYkGggsMJzsZhOqwWUQza5sQjwNHIMYExY7y3vlhhqNJQjLeukMO2LAE5pYJPFkidreV5wHQP5nPB_ffgZ3_k4hlr5NHhuOg9IS0qUTs' },
  { id: 8, title: 'Vantage Journal', category: 'Editorial', bgColor: '#FFFDE7', description: 'Tata letak editorial majalah digital yang terinspirasi dari desain cetak klasik.', link: '', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfCJqTaaQL5PURFjmsQM13x7a_gUe8BcPvjPIsnJP4tjGHXZ0xAc2rIAwh09nxVHSwJtAHjGNZgWtDlvZyqMffvyH0_DncIVQniISGsPEjKKCUfT0S1ArayYVzm2T77HlL37HSezV8iwUtPJctHnTlC1FQcgpoWhiCUzdVr8sK6BoJV8Zl-lu0jtXKsbd9FkkHPSRziTDXvd_E5xu19Jv8ySSi2v1o5kZTEDyGlalB2UgrmBMTdh4ghX7Ub92k_aWdKxLJ4ZNB_N8' },
];

const DEFAULT_HEADLINE = {
  title: 'Desain Minimalis Modern.',
  subtitle: 'Menciptakan pengalaman digital yang menyenangkan.',
  description: 'Berfokus pada pembuatan antarmuka berkelas yang menyeimbangkan keanggunan estetika dengan kejelasan fungsional. Spesialisasi dalam UI/UX, branding, dan grafis gerak.',
  imageUrl: '',
};

// ─── Main App ────────────────────────────────────────────────────────────────
function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const filterBarRef = useRef(null);

  // ── Persisted State (Now from Supabase) ─────────────────────────────────
  const [headline, setHeadline] = useState(DEFAULT_HEADLINE);
  const [projects, setProjects] = useState([]);
  const [customCategories, setCustomCategories] = useState([]);

  // ── UI State ─────────────────────────────────────────────────────────────
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [isFilterSticky, setIsFilterSticky] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('portoTheme') === 'dark');

  // Modals
  const [isHeadlineModalOpen, setIsHeadlineModalOpen] = useState(false);
  const [headlineFormData, setHeadlineFormData] = useState({ title: '', subtitle: '', description: '', imageUrl: '' });

  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectFormData, setProjectFormData] = useState({ title: '', category: '', description: '', imageUrl: '', videoUrl: '', bgColor: '#E0F2F1', link: '' });

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCategoryInput, setNewCategoryInput] = useState('');

  const [detailProject, setDetailProject] = useState(null);

  // ── Fetch from Supabase ─────────────────────────────────────────────────
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: headlineData } = await supabase.from('headline').select('*').eq('id', 1).single();
        if (headlineData) {
          setHeadline({
            title: headlineData.title,
            subtitle: headlineData.subtitle,
            description: headlineData.description,
            imageUrl: headlineData.image_url
          });
        }

        const { data: catData } = await supabase.from('categories').select('*');
        if (catData && catData.length > 0) setCustomCategories(catData.map(c => c.name));
        else setCustomCategories(DEFAULT_CATEGORIES);

        const { data: projData } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
        if (projData && projData.length > 0) {
          setProjects(projData.map(p => ({
            id: p.id,
            title: p.title,
            category: p.category,
            bgColor: p.bg_color,
            description: p.description,
            link: p.link,
            imageUrl: p.image_url,
            videoUrl: p.video_url
          })));
        } else {
          setProjects(DEFAULT_PROJECTS);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('portoTheme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // ── Derived Data ────────────────────────────────────────────────────────
  const allCategories = ['Semua', ...customCategories];
  const filteredProjects = selectedCategory === 'Semua'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  // ── Sticky Filter Bar ───────────────────────────────────────────────────
  // Only activate sticky when the filter bar has actually scrolled ABOVE
  // the top of the viewport (rect.bottom < 0). This prevents it from
  // appearing while the user is still on the hero section above.
  useEffect(() => {
    const handleScroll = () => {
      if (!filterBarRef.current) return;
      const rect = filterBarRef.current.getBoundingClientRect();
      setIsFilterSticky(rect.bottom < 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once on mount to set initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Entrance Animations ─────────────────────────────────────────────────
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-12');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    const items = document.querySelectorAll('.animate-on-scroll');
    items.forEach((item, i) => {
      item.classList.add('opacity-0', 'translate-y-12', 'transition-all', 'duration-[800ms]', 'ease-out');
      item.style.transitionDelay = `${(i % 4) * 100}ms`;
      observer.observe(item);
    });
    return () => items.forEach(item => observer.unobserve(item));
  }, [filteredProjects]);

  // ── Admin ───────────────────────────────────────────────────────────────
  const toggleAdmin = () => {
    if (isAdmin) { setIsAdmin(false); return; }
    const pw = prompt('Masukkan kata sandi Admin:');
    if (pw === 'hilman123456') setIsAdmin(true);
    else if (pw !== null) alert('Sandi salah!');
  };

  // ── File Upload Helper (Supabase Storage) ───────────────────────────────
  const handleFileUpload = async (e, callback) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
    
    const { error } = await supabase.storage
      .from('portfolio-assets')
      .upload(fileName, file);
      
    if (error) {
      alert('Gagal mengupload file ke Supabase. Pastikan bucket "portfolio-assets" sudah dibuat dan Public. Error: ' + error.message);
      return;
    }
    
    const { data: urlData } = supabase.storage
      .from('portfolio-assets')
      .getPublicUrl(fileName);
      
    callback(urlData.publicUrl);
  };

  // ── Headline Handlers ───────────────────────────────────────────────────
  const handleEditHeadline = () => { setHeadlineFormData(headline); setIsHeadlineModalOpen(true); };
  const handleSaveHeadline = async (e) => { 
    e.preventDefault(); 
    setHeadline(headlineFormData); 
    setIsHeadlineModalOpen(false); 
    await supabase.from('headline').upsert({
      id: 1,
      title: headlineFormData.title,
      subtitle: headlineFormData.subtitle,
      description: headlineFormData.description,
      image_url: headlineFormData.imageUrl
    });
  };

  // ── Project Handlers ────────────────────────────────────────────────────
  const handleAddProject = () => {
    setEditingProject(null);
    setProjectFormData({ title: '', category: customCategories[0] || '', description: '', imageUrl: '', videoUrl: '', bgColor: '#E0F2F1', link: '' });
    setIsProjectModalOpen(true);
  };
  const handleEditProject = (project) => { setEditingProject(project); setProjectFormData({ ...project }); setIsProjectModalOpen(true); };
  const handleSaveProject = async (e) => {
    e.preventDefault();
    const isEdit = !!editingProject;
    const projectId = isEdit ? editingProject.id : Date.now().toString();
    const newProject = { ...projectFormData, id: projectId };

    if (isEdit) {
      setProjects(prev => prev.map(p => p.id === projectId ? newProject : p));
    } else {
      setProjects(prev => [newProject, ...prev]);
    }
    setIsProjectModalOpen(false);

    await supabase.from('projects').upsert({
      id: projectId,
      title: newProject.title,
      category: newProject.category,
      bg_color: newProject.bgColor,
      description: newProject.description,
      link: newProject.link,
      image_url: newProject.imageUrl,
      video_url: newProject.videoUrl
    });
  };
  const handleDeleteProject = async (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus proyek ini?')) {
      setProjects(prev => prev.filter(p => p.id !== id));
      await supabase.from('projects').delete().eq('id', id);
    }
  };

  // ── Category Handlers ───────────────────────────────────────────────────
  const handleAddCategory = async () => {
    const trimmed = newCategoryInput.trim();
    if (trimmed && !customCategories.includes(trimmed)) {
      setCustomCategories(prev => [...prev, trimmed]);
      await supabase.from('categories').insert({ name: trimmed });
    }
    setNewCategoryInput('');
  };
  const handleDeleteCategory = async (cat) => {
    setCustomCategories(prev => prev.filter(c => c !== cat));
    await supabase.from('categories').delete().eq('name', cat);
  };

  // ── Filter Bar Component ────────────────────────────────────────────────
  const FilterBar = ({ sticky }) => (
    <div className={`flex flex-col md:flex-row md:flex-wrap items-start md:items-center gap-3 md:gap-2 animate-fade-in-up ${sticky ? 'py-3' : 'mb-10'}`}>
      
      {/* Mobile Category Dropdown */}
      <div className="w-full md:hidden relative">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full px-4 py-3 rounded-xl font-label-md text-label-md bg-surface border border-outline text-on-surface appearance-none shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          {allCategories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-on-surface-variant">
          <span className="material-symbols-outlined text-sm">expand_more</span>
        </div>
      </div>

      {/* Desktop Category Buttons */}
      <div className="hidden md:flex flex-wrap gap-2">
        {allCategories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-lg font-label-md text-label-md transition-all duration-200 border ${
              selectedCategory === cat
                ? 'bg-primary-container text-on-primary-container border-primary-container'
                : 'bg-surface border-outline hover:bg-surface-variant text-on-surface-variant'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Admin Actions */}
      {isAdmin && (
        <div className="flex gap-2 w-full md:w-auto md:ml-auto">
          <button
            onClick={handleAddProject}
            className="flex-1 md:flex-none justify-center px-4 py-2.5 md:py-1.5 rounded-lg font-label-md text-label-md bg-surface border border-outline hover:bg-surface-variant text-primary transition-all flex items-center gap-1 shadow-sm md:shadow-none"
          >
            <span className="material-symbols-outlined text-sm">add</span> Tambah Proyek
          </button>
          <button
            onClick={() => setIsCategoryModalOpen(true)}
            className="flex-1 md:flex-none justify-center px-4 py-2.5 md:py-1.5 rounded-lg font-label-md text-label-md bg-surface border border-outline hover:bg-surface-variant text-on-surface-variant transition-all flex items-center gap-1 shadow-sm md:shadow-none"
          >
            <span className="material-symbols-outlined text-sm">category</span> Kategori
          </button>
        </div>
      )}
    </div>
  );

  // ── Render ──────────────────────────────────────────────────────────────
  return (
    <div className="relative min-h-screen">
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto relative flex flex-col md:flex-row items-center gap-8 animate-fade-in-up">
          <div className="flex-1 space-y-4 md:space-y-6">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-on-surface tracking-tight">
              {headline.title}
            </h1>
            <h2 className="text-xl md:text-2xl lg:text-3xl text-on-surface-variant font-medium">
              {headline.subtitle}
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-on-surface-variant max-w-2xl leading-relaxed">
              {headline.description}
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={handleEditHeadline}
              className="absolute top-4 right-4 md:top-8 md:right-8 bg-surface text-on-surface px-4 py-2 rounded-full shadow-md border border-outline-variant hover:bg-surface-variant transition-colors z-10 flex items-center gap-2"
              title="Edit Header"
            >
              <span className="material-symbols-outlined text-sm">edit</span>
              <span className="text-label-md font-medium">Edit Header</span>
            </button>
          )}
        </section>

        {/* Portfolio Section */}
        <section className="pt-8 px-margin-mobile md:px-margin-desktop pb-xl max-w-[1440px] mx-auto">
          {/* Sentinel for sticky detection */}
          <div id="filter-sentinel" className="h-px" />

          {/* Sticky Filter Bar */}
          {isFilterSticky && (
            <div className="fixed top-0 left-0 right-0 z-40 bg-surface/90 backdrop-blur-md shadow-md px-margin-mobile md:px-margin-desktop border-b border-outline-variant/30">
              <div className="max-w-[1440px] mx-auto">
                <FilterBar sticky />
              </div>
            </div>
          )}

          {/* Inline Filter Bar (always rendered for layout) */}
          <div ref={filterBarRef} className="pt-6">
            <FilterBar sticky={false} />
          </div>

          {/* Masonry Grid */}
          <div className="masonry-grid">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="masonry-item animate-on-scroll group cursor-pointer relative"
                onClick={() => setDetailProject(project)}
              >
                <div
                  className="relative overflow-hidden rounded-xl md:rounded-[1.5rem] shadow-sm border border-outline-variant transition-all duration-300 hover:shadow-xl bg-surface flex flex-col h-full"
                >
                  <div className="relative" style={{ backgroundColor: project.bgColor || '#F8F9FA' }}>
                    <img
                      className="w-full h-auto block object-cover"
                      src={project.imageUrl}
                      alt={project.title}
                    />
                    {/* Video badge */}
                    {project.videoUrl && (
                      <div className="absolute top-4 right-4 bg-surface/90 text-on-surface rounded-full px-3 py-1.5 flex items-center gap-1.5 text-label-sm font-label-sm backdrop-blur-md shadow-sm">
                        <span className="material-symbols-outlined text-sm">play_circle</span>
                        Video
                      </div>
                    )}
                  </div>
                  <div className="p-5 bg-surface flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-headline-md text-[14px] md:text-[20px] leading-[20px] md:leading-[28px] font-semibold text-on-surface mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                      <span className="hidden md:block text-label-sm font-label-sm text-on-surface-variant font-medium tracking-wide">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Admin Actions */}
                {isAdmin && (
                  <div className="absolute top-4 left-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleEditProject(project); }}
                      className="bg-surface text-on-surface p-2 rounded-full shadow-md border border-outline-variant hover:bg-surface-variant"
                      title="Edit Proyek"
                    >
                      <span className="material-symbols-outlined text-sm">edit</span>
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDeleteProject(project.id); }}
                      className="bg-error-container text-on-error-container p-2 rounded-full shadow-md border border-error-container hover:bg-error transition-colors hover:text-white"
                      title="Hapus Proyek"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 text-on-surface-variant font-body-md">
              Tidak ada proyek di kategori ini.
            </div>
          )}
        </section>
      </main>

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
        {/* Dark Mode Toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 bg-surface-variant text-on-surface-variant flex items-center justify-center"
          title={isDarkMode ? 'Mode Terang' : 'Mode Gelap'}
        >
          <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
        </button>

        {/* Floating Admin Button */}
        <button
          onClick={toggleAdmin}
          className={`p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center ${
            isAdmin ? 'bg-error text-white' : 'bg-surface-variant text-on-surface-variant'
          }`}
          title={isAdmin ? 'Keluar Mode Admin' : 'Masuk Mode Admin'}
        >
          <span className="material-symbols-outlined">{isAdmin ? 'lock_open' : 'lock'}</span>
        </button>
      </div>

      {/* ── PROJECT DETAIL POPUP ─────────────────────────────────────────── */}
      {detailProject && (
        <div
          className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4"
          onClick={() => setDetailProject(null)}
        >
          <div
            className="bg-surface rounded-3xl w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            {/* Media: video player if video exists, otherwise image */}
            <div className="w-full rounded-t-3xl overflow-hidden bg-black">
              {detailProject.videoUrl ? (
                <video
                  src={detailProject.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-auto block max-h-[50vh] object-contain"
                  poster={detailProject.imageUrl || undefined}
                />
              ) : (
                <img src={detailProject.imageUrl} alt={detailProject.title} className="w-full h-auto block" />
              )}
            </div>
            {/* Project Info */}
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-block bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-label-sm font-label-sm">
                  {detailProject.category}
                </span>
                {detailProject.videoUrl && (
                  <span className="inline-flex items-center gap-1 bg-on-surface text-surface px-3 py-1 rounded-full text-label-sm">
                    <span className="material-symbols-outlined text-sm">play_circle</span> Video
                  </span>
                )}
              </div>
              <h2 className="text-headline-md font-bold text-on-surface mb-3">{detailProject.title}</h2>
              {detailProject.description && (
                <p className="text-body-md text-on-surface-variant mb-4">{detailProject.description}</p>
              )}
              <div className="flex items-center justify-between gap-3 mt-4">
                {detailProject.link ? (
                  <a
                    href={detailProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2 bg-primary text-on-primary rounded-full font-label-md hover:scale-105 transition-all"
                  >
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                    Lihat Website
                  </a>
                ) : (
                  <span className="text-label-sm text-on-surface-variant/50 italic">Tidak ada tautan</span>
                )}
                <button
                  onClick={() => setDetailProject(null)}
                  className="px-4 py-2 rounded-full bg-surface-variant text-on-surface-variant font-label-md hover:bg-surface-container-high transition-all"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── HEADLINE MODAL ────────────────────────────────────────────────── */}
      {isHeadlineModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-surface rounded-2xl p-6 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-headline-md font-bold mb-4">Edit Profil</h2>
            <form onSubmit={handleSaveHeadline} className="flex flex-col gap-4">
              <div>
                <label className="block text-label-sm mb-1">Judul Utama</label>
                <input type="text" className="w-full border border-outline-variant rounded-lg p-2" value={headlineFormData.title} onChange={e => setHeadlineFormData({ ...headlineFormData, title: e.target.value })} required />
              </div>
              <div>
                <label className="block text-label-sm mb-1">Sub-judul</label>
                <input type="text" className="w-full border border-outline-variant rounded-lg p-2" value={headlineFormData.subtitle} onChange={e => setHeadlineFormData({ ...headlineFormData, subtitle: e.target.value })} required />
              </div>
              <div>
                <label className="block text-label-sm mb-1">Deskripsi Utama</label>
                <textarea className="w-full border border-outline-variant rounded-lg p-2 h-24" value={headlineFormData.description} onChange={e => setHeadlineFormData({ ...headlineFormData, description: e.target.value })} required />
              </div>
              <div>
                <label className="block text-label-sm mb-1">Upload Foto Profil</label>
                <input type="file" accept="image/*" className="w-full border border-outline-variant rounded-lg p-2" onChange={e => handleFileUpload(e, url => setHeadlineFormData({ ...headlineFormData, imageUrl: url }))} />
                <p className="text-xs text-on-surface-variant mt-1">Biarkan kosong jika tidak ingin mengubah foto.</p>
              </div>
              <div className="flex justify-end gap-2 mt-2">
                <button type="button" onClick={() => setIsHeadlineModalOpen(false)} className="px-4 py-2 rounded-lg bg-surface-variant text-on-surface-variant">Batal</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-primary text-on-primary">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── PROJECT MODAL ─────────────────────────────────────────────────── */}
      {isProjectModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-surface rounded-2xl p-6 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-headline-md font-bold mb-4">{editingProject ? 'Edit Proyek' : 'Tambah Proyek'}</h2>
            <form onSubmit={handleSaveProject} className="flex flex-col gap-4">
              {/* Title */}
              <div>
                <label className="block text-label-sm mb-1">Nama Proyek</label>
                <input type="text" className="w-full border border-outline-variant rounded-lg p-2" value={projectFormData.title} onChange={e => setProjectFormData({ ...projectFormData, title: e.target.value })} required />
              </div>

              {/* Category Buttons */}
              <div>
                <label className="block text-label-sm mb-2">Kategori</label>
                <div className="flex flex-wrap gap-2">
                  {customCategories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setProjectFormData({ ...projectFormData, category: cat })}
                      className={`px-4 py-1.5 rounded-full text-label-sm transition-all duration-200 ${
                        projectFormData.category === cat
                          ? 'bg-primary text-on-primary shadow'
                          : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                {!projectFormData.category && <p className="text-xs text-error mt-1">Pilih kategori terlebih dahulu.</p>}
              </div>

              {/* Description */}
              <div>
                <label className="block text-label-sm mb-1">Deskripsi Proyek</label>
                <textarea className="w-full border border-outline-variant rounded-lg p-2 h-20" value={projectFormData.description} onChange={e => setProjectFormData({ ...projectFormData, description: e.target.value })} placeholder="Tuliskan deskripsi singkat proyek..." />
              </div>

              {/* Link */}
              <div>
                <label className="block text-label-sm mb-1">Link Website (opsional)</label>
                <input type="url" className="w-full border border-outline-variant rounded-lg p-2" value={projectFormData.link} onChange={e => setProjectFormData({ ...projectFormData, link: e.target.value })} placeholder="https://..." />
              </div>

              {/* Color Swatches */}
              <div>
                <label className="block text-label-sm mb-2">Warna Latar Belakang</label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {COLOR_SWATCHES.map(color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setProjectFormData({ ...projectFormData, bgColor: color })}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        projectFormData.bgColor === color ? 'border-primary scale-110 shadow-md' : 'border-transparent hover:border-outline'
                      }`}
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                  {/* Custom color input */}
                  <label className="w-8 h-8 rounded-full border-2 border-dashed border-outline-variant cursor-pointer flex items-center justify-center hover:border-primary transition-colors" title="Warna kustom">
                    <span className="material-symbols-outlined text-xs text-on-surface-variant">palette</span>
                    <input
                      type="color"
                      className="sr-only"
                      value={projectFormData.bgColor}
                      onChange={e => setProjectFormData({ ...projectFormData, bgColor: e.target.value })}
                    />
                  </label>
                </div>
                {/* Preview current color */}
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-5 h-5 rounded-full border border-outline-variant" style={{ backgroundColor: projectFormData.bgColor }}></div>
                  <span className="text-xs text-on-surface-variant">{projectFormData.bgColor}</span>
                </div>
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-label-sm mb-1">Upload Foto Thumbnail</label>
                <input type="file" accept="image/*" className="w-full border border-outline-variant rounded-lg p-2" onChange={e => handleFileUpload(e, url => setProjectFormData({ ...projectFormData, imageUrl: url }))} />
                {!projectFormData.imageUrl && <p className="text-xs text-error mt-1">Harap pilih foto thumbnail (diperlukan).</p>}
              </div>

              {/* Video Upload */}
              <div>
                <label className="block text-label-sm mb-1">Upload Video Proyek <span className="text-on-surface-variant font-normal">(opsional)</span></label>
                <input
                  type="file"
                  accept="video/*"
                  className="w-full border border-outline-variant rounded-lg p-2"
                  onChange={e => handleFileUpload(e, url => setProjectFormData({ ...projectFormData, videoUrl: url }))}
                />
                {projectFormData.videoUrl && (
                  <div className="mt-2 flex items-center gap-2 text-xs text-primary">
                    <span className="material-symbols-outlined text-sm">check_circle</span>
                    Video siap diunggah
                    <button type="button" onClick={() => setProjectFormData({ ...projectFormData, videoUrl: '' })} className="text-error ml-auto">
                      <span className="material-symbols-outlined text-sm">close</span>
                    </button>
                  </div>
                )}
                <p className="text-xs text-on-surface-variant mt-1">Format: MP4, WebM, MOV. Jika diisi, proyek akan tampil dengan icon video dan media player saat diklik.</p>
              </div>

              <div className="flex justify-end gap-2 mt-2">
                <button type="button" onClick={() => setIsProjectModalOpen(false)} className="px-4 py-2 rounded-lg bg-surface-variant text-on-surface-variant">Batal</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-primary text-on-primary disabled:opacity-50" disabled={!projectFormData.imageUrl || !projectFormData.category}>Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── CATEGORY MODAL ────────────────────────────────────────────────── */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-surface rounded-2xl p-6 w-full max-w-2xl shadow-2xl max-h-[80vh] overflow-y-auto">
            <h2 className="text-headline-md font-bold mb-4">Kelola Kategori</h2>

            {/* Existing Categories */}
            <div className="flex flex-col gap-2 mb-4">
              {customCategories.map(cat => (
                <div key={cat} className="flex items-center justify-between px-4 py-2 bg-surface-container rounded-lg">
                  <span className="text-label-md text-on-surface">{cat}</span>
                  <button
                    onClick={() => handleDeleteCategory(cat)}
                    className="text-error hover:bg-error-container rounded-full p-1 transition-colors"
                    title="Hapus Kategori"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              ))}
            </div>

            {/* Add New Category */}
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 border border-outline-variant rounded-lg p-2 text-label-md"
                value={newCategoryInput}
                onChange={e => setNewCategoryInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddCategory())}
                placeholder="Nama kategori baru..."
              />
              <button onClick={handleAddCategory} className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">add</span> Tambah
              </button>
            </div>

            <div className="flex justify-end mt-4">
              <button onClick={() => setIsCategoryModalOpen(false)} className="px-4 py-2 rounded-lg bg-surface-variant text-on-surface-variant">Selesai</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
